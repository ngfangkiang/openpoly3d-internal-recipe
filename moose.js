// Asset: moose | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Northern Bull Moose — Quadruped Wild Creature (Vinyl-Chibi Studio Standard)
// Features: Withers hump, palmate antlers, throat dewlap, 3-bone digitigrade legs, optional trail gear
export const meta = {
    id: 'moose',
    name: 'Northern Bull Moose',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.18, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wild_creature', 'equippable_sockets'],
    sceneTags: ['moose', 'elk', 'wildlife', 'boreal', 'forest', 'quadruped', 'antlers'],
    region: ['north_america', 'nordic'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'boreal_brown', options: ['boreal_brown', 'frost_tundra', 'autumn_russet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.36, min: 1.22, max: 1.54, step: 0.04 },
        antlerScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.35, step: 0.05 },
        gearTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Boreal Bull Moose', values: { colorway: 'boreal_brown', accentColor: '', bodyLength: 1.36, antlerScale: 1.0, gearTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Yearling', values: { colorway: 'autumn_russet', accentColor: '', bodyLength: 1.22, antlerScale: 0.65, gearTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Expedition Monarch', values: { colorway: 'boreal_brown', accentColor: '#FF9E2C', bodyLength: 1.54, antlerScale: 1.35, gearTier: 2, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Spirit of the Taiga', values: { colorway: 'frost_tundra', accentColor: '#00E5FF', bodyLength: 1.40, antlerScale: 1.15, gearTier: 2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wild Tundra Bull', values: { colorway: 'frost_tundra', accentColor: '', bodyLength: 1.46, antlerScale: 1.25, gearTier: 0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['timber_wolf', 'pine_forest_tree', 'camping_lantern', 'ranger_backpack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof, blendSeamNormals,
        makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['boreal_brown', 'frost_tundra', 'autumn_russet'], 'boreal_brown');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.22, 1.54, 1.36);
    const antlerScale = clamp(options.antlerScale, 0.65, 1.35, 1.0);
    const gearTier = clampInt(options.gearTier, 0, 2, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, antlerScale, gearTier, nightMode, scale: S });

    const PALETTES = {
        boreal_brown: { coat: '#4E3728', under: '#8A6D51', mane: '#2A1D16', antler: '#DCCBA8', hoof: '#262428', leather: '#6B4024', brass: '#D4A24C', cloth: '#C93B4B', glow: '#FF9E2C' },
        frost_tundra: { coat: '#635B55', under: '#A8A095', mane: '#322E2C', antler: '#E8DFCF', hoof: '#222429', leather: '#4C3629', brass: '#C7B07A', cloth: '#2F6FD6', glow: '#00E5FF' },
        autumn_russet: { coat: '#6E3F24', under: '#B28458', mane: '#382115', antler: '#D4BE96', hoof: '#282321', leather: '#5C341C', brass: '#D9A648', cloth: '#3B8C5A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.boreal_brown;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.30 * S,
        chestRy: 0.35 * S,
        hipY: 0.86 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: -0.02 * S,
        neckH: 0.30 * S,
        neckFwd: 0.34 * S,
        headLen: 0.50 * S,
        headPitchRad: 0.56,
        antlerS: antlerScale * S,
        gearTier
    });

    const matCoat = makeMat('mat_moose_coat', 'organic_skin', { color: pal.coat, roughness: 0.64, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matUnder = makeMat('mat_moose_under', 'organic_skin', { color: pal.under, roughness: 0.70, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matMane = makeMat('mat_moose_mane', 'cloth_accent', { color: pal.mane, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold' });
    const matAntler = makeMat('mat_moose_antler', 'secondary_trim', { color: pal.antler, roughness: 0.50, metalness: 0.03, microKind: 'horn_bone' });
    const matHoof = makeMat('mat_moose_hoof', 'secondary_trim', { color: pal.hoof, roughness: 0.32, metalness: 0.06 });
    const matLeather = makeMat('mat_moose_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_moose_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matCloth = makeMat('mat_moose_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlass = makeMat('mat_moose_glass', 'glass_clear', { color: '#C8ECFA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide });
    const matGlow = makeMat('mat_moose_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matRangerBadge = makeCanvasDecal('mat_moose_badge', (ctx, w, h) => {
        ctx.fillStyle = '#2E5B3E';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.07;
        ctx.stroke();
        ctx.fillStyle = '#F7EBD2';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.20);
        ctx.lineTo(w * 0.72, h * 0.62);
        ctx.lineTo(w * 0.28, h * 0.62);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(w * 0.15)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NORTH', w * 0.5, h * 0.78, w * 0.68);
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.boreal_brown;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_moose_coat) matByName.mat_moose_coat.color.set(p.coat);
        if (matByName.mat_moose_under) matByName.mat_moose_under.color.set(p.under);
        if (matByName.mat_moose_mane) matByName.mat_moose_mane.color.set(p.mane);
        if (matByName.mat_moose_antler) matByName.mat_moose_antler.color.set(p.antler);
        if (matByName.mat_moose_hoof) matByName.mat_moose_hoof.color.set(p.hoof);
        if (matByName.mat_moose_leather) matByName.mat_moose_leather.color.set(p.leather);
        if (matByName.mat_moose_brass) matByName.mat_moose_brass.color.set(p.brass);
        if (matByName.mat_moose_cloth) matByName.mat_moose_cloth.color.set(p.cloth);
        if (matByName.mat_moose_glow) {
            matByName.mat_moose_glow.color.set(g);
            setDayEmissive(matByName.mat_moose_glow, g, 0.18);
            setNightEmissive(matByName.mat_moose_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-32, 32], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.84, 0.90, 0.05 * S, {
        dorsalRidge: 0.09, sternalKeel: 0.14, bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.04, flankTuck: 0.08, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('moose_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const withersGeo = makeSmoothBlob(0.22 * S, { wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 0.92, scaleY: 0.88, scaleZ: 1.48, seed: 11 });
    const withersMesh = markNamedPart(makeMesh('moose_withers_hump', withersGeo, matMane));
    withersMesh.position.set(0, sFront.topY - 0.045 * S, L.frontZ - 0.02 * S);
    bodyPivot.add(withersMesh);
    blendSeamNormals(withersMesh, null, torsoMesh, null, 0.11 * S);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.16 * S, { wSeg: 12, hSeg: 10, amp: 0.03, freq: 2.0, scaleX: 0.72, scaleY: 1.18, scaleZ: 1.05, seed: side === 'l' ? 21 : 22 });
        const scapMesh = makeMesh(`moose_scapula_${side}`, scapGeo, matCoat);
        scapMesh.position.set(sgn * (sFront.rx * 0.72), sFront.cy - 0.01 * S, L.frontZ);
        bodyPivot.add(scapMesh);
        blendSeamNormals(scapMesh, null, torsoMesh, null, 0.09 * S);

        const haunchGeo = makeSmoothBlob(0.17 * S, { wSeg: 12, hSeg: 10, amp: 0.03, freq: 2.0, scaleX: 0.76, scaleY: 1.14, scaleZ: 1.18, seed: side === 'l' ? 31 : 32 });
        const haunchMesh = makeMesh(`moose_haunch_${side}`, haunchGeo, matCoat);
        haunchMesh.position.set(sgn * (sRear.rx * 0.70), sRear.cy - 0.01 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(haunchMesh);
        blendSeamNormals(haunchMesh, null, torsoMesh, null, 0.09 * S);
    }

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.15, L.len * 0.56, 0.024 * S, 1.4, 0.25, { segX: 6, segY: 3, oval: 0.85 });
    const bellyMesh = makeMesh('moose_belly_patch', bellyGeo, matUnder);
    bellyMesh.position.set(0, sMid.botY + 0.012 * S, 0);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyMesh);

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: 0.22 * S,
        craniumH: 0.24 * S,
        snoutW: 0.135 * S,
        snoutH: 0.155 * S,
        snoutDrop: 0.055 * S,
        browRidge: 0.024 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'moose_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.19 * S, rMid: 0.158 * S, rTip: 0.122 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    for (const [idx, u] of [0.16, 0.44, 0.70].entries()) {
        const nInfo = neckRes.evalNeckAt(u, -0.012 * S);
        const tuftGeo = makeSmoothBlob((0.088 - idx * 0.012) * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.8, scaleX: 0.65, scaleY: 1.05, scaleZ: 1.35, seed: 40 + idx });
        const tuft = makeMesh(`moose_neck_mane_${idx}`, tuftGeo, matMane);
        tuft.position.set(...nInfo.localPos);
        nInfo.bone.add(tuft);
    }

    const dewInfo = neckRes.evalNeckSurfaceAt(0.64, Math.PI, -0.018 * S);
    const dewProfile = [
        [0, 0.04 * S], [0.044 * S, 0.02 * S], [0.052 * S, -0.04 * S],
        [0.046 * S, -0.11 * S], [0.032 * S, -0.17 * S], [0, -0.20 * S]
    ];
    const dewMesh = markNamedPart(makeMesh('moose_dewlap_bell', makeLatheProfile(dewProfile, 12, [0.78, 1.0, 1.15]), matMane));
    dewMesh.position.set(...dewInfo.localPos);
    dewMesh.rotation.x = dewInfo.rotX * 0.35;
    dewInfo.bone.add(dewMesh);

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 34], y: [-45, 45], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitchRad, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('moose_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matCoat, trim: matMane, nostril: matHoof }, {
        faceHost: headOffset, archetypeRole: 'equine_horse', pupilShape: 'horizontal', hasArticulatedJaw: false
    });

    const muzzlePt = evalCreatureHeadPoint(headSpec, 0.94, 0, -0.018 * S);
    const muzzleGeo = makeSmoothBlob(0.088 * S, { wSeg: 12, hSeg: 10, amp: 0.03, freq: 2.0, scaleX: 1.08, scaleY: 0.95, scaleZ: 1.18, seed: 55 });
    const muzzleBulb = markNamedPart(makeMesh('moose_muzzle_bulb', muzzleGeo, matUnder));
    muzzleBulb.position.set(0, muzzlePt[1] - 0.018 * S, muzzlePt[2] + 0.012 * S);
    headOffset.add(muzzleBulb);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.16, sgn * 60, -0.014 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: sgn > 0 ? [-15, 28] : [-28, 15] }
        }));
        const earOff = makeOffsetGroup(earPivot, `ear_${side}_offset`, { rot: [-L.headPitchRad * 0.72, sgn * 0.24, sgn * -0.46], pos: [0, 0, 0] });
        const earOuterPts = [[0, 0], [0.036 * S, 0.03 * S], [0.052 * S, 0.11 * S], [0.038 * S, 0.19 * S], [0, 0.23 * S]];
        const earOuter = makeMesh(`moose_ear_outer_${side}`, makeLatheProfile(earOuterPts, 10, [1.0, 1.0, 0.42]), matCoat);
        earOff.add(earOuter);
        const earInnerPts = [[0, 0.02 * S], [0.026 * S, 0.05 * S], [0.034 * S, 0.12 * S], [0.020 * S, 0.18 * S], [0, 0.20 * S]];
        const earInner = makeMesh(`moose_ear_inner_${side}`, makeLatheProfile(earInnerPts, 8, [0.85, 1.0, 0.28]), matUnder);
        earInner.position.set(0, 0, 0.012 * S);
        earOff.add(earInner);
    }

    const aS = L.antlerS;
    const palm2D = [
        [-0.05 * aS, -0.08 * aS],
        [0.09 * aS, -0.10 * aS],
        [0.24 * aS, -0.04 * aS],
        [0.27 * aS, 0.09 * aS],
        [0.18 * aS, 0.19 * aS],
        [0.03 * aS, 0.21 * aS],
        [-0.09 * aS, 0.13 * aS]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pedPt = evalCreatureHeadPoint(headSpec, 0.24, sgn * 32, -0.018 * S);
        const jitter = (rand() - 0.5) * 0.04;
        const beamPts = [
            pedPt,
            [pedPt[0] + sgn * 0.14 * aS, pedPt[1] + 0.07 * aS, pedPt[2] - 0.02 * aS],
            [pedPt[0] + sgn * 0.30 * aS, pedPt[1] + 0.18 * aS, pedPt[2] - 0.05 * aS],
            [pedPt[0] + sgn * 0.44 * aS, pedPt[1] + 0.33 * aS, pedPt[2] - 0.01 * aS]
        ];
        const beamMesh = markNamedPart(makeMesh(`moose_antler_beam_${side}`, makeTaperedTube(beamPts, [0.034 * aS, 0.030 * aS, 0.026 * aS, 0.018 * aS], 12, 8), matAntler));
        headOffset.add(beamMesh);

        const palmGeo = makeBeveledExtrude(palm2D, 0.026 * aS, 0.008 * aS, { axis: 'z', cornerRadius: 0.028 * aS, cornerSegments: 3, bevelSegments: 2, smoothBevel: true });
        const palmMesh = markNamedPart(makeMesh(`moose_antler_palm_${side}`, palmGeo, matAntler));
        palmMesh.position.set(pedPt[0] + sgn * 0.33 * aS, pedPt[1] + 0.23 * aS, pedPt[2] - 0.02 * aS);
        palmMesh.rotation.set(-0.42 + jitter, sgn * 0.52, sgn * -0.48);
        headOffset.add(palmMesh);

        const browStart = [pedPt[0] + sgn * 0.14 * aS, pedPt[1] + 0.07 * aS, pedPt[2] - 0.01 * aS];
        const browTip = [pedPt[0] + sgn * 0.22 * aS, pedPt[1] + 0.18 * aS, pedPt[2] + (side === 'r' ? 0.14 : 0.18) * aS];
        const browMid = [(browStart[0] + browTip[0]) * 0.5, (browStart[1] + browTip[1]) * 0.5 - 0.01 * aS, (browStart[2] + browTip[2]) * 0.5 + 0.02 * aS];
        headOffset.add(makeMesh(`moose_antler_brow_tine_${side}`, makeTaperedTube([browStart, browMid, browTip], [0.020 * aS, 0.014 * aS, 0.005 * aS], 8, 6), matAntler));

        const tineSpecs = [
            [0.02, 0.18, 0.09, 0.27, 0.14, 0.05],
            [0.14, 0.16, 0.12, 0.29, 0.16, 0.03],
            [0.22, 0.08, 0.15, 0.22, 0.12, -0.02],
            [0.20, -0.02, 0.14, 0.12, 0.08, -0.06]
        ];
        for (const [ti, ts] of tineSpecs.entries()) {
            const p0 = [pedPt[0] + sgn * (0.28 + ts[0] * 0.75) * aS, pedPt[1] + (0.20 + ts[1] * 0.72) * aS, pedPt[2] + ts[5] * aS];
            const p2 = [p0[0] + sgn * ts[2] * aS, p0[1] + ts[3] * aS, p0[2] + ts[4] * aS];
            const p1 = [(p0[0] + p2[0]) * 0.5 + sgn * 0.015 * aS, (p0[1] + p2[1]) * 0.5 + 0.02 * aS, (p0[2] + p2[2]) * 0.5 + 0.01 * aS];
            headOffset.add(makeMesh(`moose_antler_tine_${side}_${ti}`, makeTaperedTube([p0, p1, p2], [0.018 * aS, 0.012 * aS, 0.004 * aS], 7, 6), matAntler));
        }

        if (side === 'l' && L.gearTier >= 1) {
            const ribPts = [
                [pedPt[0] + 0.11 * aS, pedPt[1] + 0.06 * aS, pedPt[2] - 0.01 * aS],
                [pedPt[0] + 0.14 * aS, pedPt[1] - 0.04 * aS, pedPt[2] - 0.04 * aS],
                [pedPt[0] + 0.12 * aS, pedPt[1] - 0.16 * aS, pedPt[2] - 0.07 * aS]
            ];
            headOffset.add(makeMesh('moose_antler_ribbon_l', makeTaperedTube(ribPts, [0.016 * S, 0.018 * S, 0.014 * S], 10, 6, { profile: 'ribbon', aspect: 0.32 }), matCloth));
        }
    }

    const deg = Math.PI / 180;
    let frontLegLen = 0.78 * S;
    let rearLegLen = 0.78 * S;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -6 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.06 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true, upperLen: totalDrop * 0.42, lowerLen: totalDrop * 0.36, tarsusLen: totalDrop * 0.22,
                rTop: 0.105 * S, rJoint: 0.068 * S, rEnd: 0.052 * S, chubbyFlare: 0.18,
                profile: 'anatomical_leg', isLeg: true,
                origin: [sgn * (sLeg.rx * 0.70), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`, ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', { primary: matUnder, claw: matHoof }, { scale: S * 1.02 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matMane, {
        scale: S, style: 'terrestrial', name: 'moose_tail',
        points: [[0, 0, 0], [0, -0.07 * S, -0.09 * S], [0, -0.15 * S, -0.12 * S]],
        radii: [0.042 * S, 0.036 * S, 0.018 * S], boneCount: 2, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-22, 26], y: [-30, 30] } });
    }

    if (L.gearTier >= 1) {
        const colInfo = neckRes.evalNeckAt(0.32, 0);
        const rCol = colInfo.radius + 0.016 * S;
        const colPts = [];
        for (let i = 0; i <= 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            colPts.push([Math.sin(ang) * rCol * 0.96, Math.cos(ang) * rCol * 1.06, 0]);
        }
        const collarMesh = markNamedPart(makeMesh('moose_trail_collar', makeTaperedTube(colPts, 0.022 * S, 16, 8, { profile: 'strap', closed: true }), matLeather));
        collarMesh.position.set(...colInfo.localPos);
        colInfo.bone.add(collarMesh);

        const bellProfile = [
            [0, 0.04 * S], [0.016 * S, 0.036 * S], [0.026 * S, 0.005 * S],
            [0.038 * S, -0.038 * S], [0.042 * S, -0.052 * S], [0, -0.052 * S]
        ];
        const bellMesh = markNamedPart(makeMesh('moose_brass_bell', makeLatheProfile(bellProfile, 12), matBrass));
        bellMesh.position.set(colInfo.localPos[0], colInfo.localPos[1] - rCol * 1.15, colInfo.localPos[2] + 0.02 * S);
        colInfo.bone.add(bellMesh);

        const clapperMesh = makeMesh('moose_bell_gem', makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6 }), matGlow);
        clapperMesh.position.set(bellMesh.position.x, bellMesh.position.y - 0.052 * S, bellMesh.position.z);
        colInfo.bone.add(clapperMesh);
    }

    if (L.gearTier >= 2) {
        const padMesh = markNamedPart(makeMesh('moose_saddle_pad', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.24 * S, L.saddleZ + 0.22 * S, { thickness: 0.024 * S, clearance: 0.010 * S }), matLeather));
        bodyPivot.add(padMesh);

        buildSaddleBedroll('moose_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.16 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const satFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.08 * S, 1.18, 0.026 * S);
        const satGeo = makeRoundedBox(0.095 * S, 0.19 * S, 0.24 * S, 0.022 * S, 2, 2.3);
        const satMesh = markNamedPart(makeMesh('moose_satchel_l', satGeo, matLeather));
        satMesh.position.set(...satFrame.pos);
        satMesh.rotation.set(0, 0, -0.26);
        bodyPivot.add(satMesh);

        const buckleMesh = makeMesh('moose_satchel_clasp_l', makeRoundedBox(0.018 * S, 0.042 * S, 0.048 * S, 0.006 * S, 1, 2.4), matBrass);
        buckleMesh.position.set(0.048 * S, 0.02 * S, 0);
        satMesh.add(buckleMesh);

        mountSurfaceDecal('moose_satchel_badge', satMesh, matRangerBadge, [0.11 * S, 0.11 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, offsetUV: [0, -0.02 * S]
        });

        const lantFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.24 * S, 0.85, 0.036 * S);
        const lantCap = markNamedPart(makeMesh('moose_lantern_cap_l', makeLatheProfile([[0, 0.045 * S], [0.044 * S, 0.02 * S], [0.052 * S, 0], [0, 0]], 10), matBrass));
        lantCap.position.set(lantFrame.pos[0] + 0.02 * S, lantFrame.pos[1] - 0.02 * S, lantFrame.pos[2]);
        bodyPivot.add(lantCap);

        const lantGlass = makeMesh('moose_lantern_glass_l', makeLatheProfile([[0, 0], [0.040 * S, -0.005 * S], [0.042 * S, -0.085 * S], [0.034 * S, -0.095 * S], [0, -0.095 * S]], 10), matGlass);
        lantCap.add(lantGlass);

        const lantCore = makeMesh('moose_lantern_core_l', makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, scaleY: 1.3 }), matGlow);
        lantCore.position.set(0, -0.05 * S, 0);
        lantCap.add(lantCore);

        const lantBase = makeMesh('moose_lantern_base_l', makeLatheProfile([[0, -0.092 * S], [0.046 * S, -0.094 * S], [0.040 * S, -0.115 * S], [0, -0.115 * S]], 10), matBrass);
        lantCap.add(lantBase);
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.034 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('saddlebag_l', bodyPivot, [sMid.rx + 0.03 * S, sMid.cy + 0.02 * S, L.saddleZ - 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('saddlebag_r', bodyPivot, [-(sMid.rx + 0.03 * S), sMid.cy + 0.02 * S, L.saddleZ - 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('head_top', headOffset, [0, 0.16 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.06 * S, L.headLen * 0.86], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_moose_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_moose_head', type: 'box', parentNode: headOffset, layer: 'creature', pad: 0.04 * S });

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