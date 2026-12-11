// Asset: goat | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02b quadruped_mount) | Rig: quadruped_creature | Shading: hybrid
// Proportions: Wild alpine goat (~1.12m with horns), horizontal pupils, swept ridged horns, chin beard, optional alpine cowbell.

export const meta = {
    id: 'goat',
    name: 'Alpine Mountain Goat',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wild_fauna', 'equippable_sockets'],
    sceneTags: ['goat', 'alpine', 'mountain_goat', 'animal', 'wild', 'quadruped', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_cream', options: ['alpine_cream', 'toggenburg_brown', 'obsidian_ibex'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.88, min: 0.78, max: 1.00, step: 0.04 },
        hornScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.45, step: 0.1 },
        hasBellCollar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Alpine Goat',
            values: { colorway: 'alpine_cream', accentColor: '', bodyLength: 0.88, hornScale: 1.0, hasBellCollar: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mountain Kid',
            values: { colorway: 'alpine_cream', accentColor: '', bodyLength: 0.78, hornScale: 0.65, hasBellCollar: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Ibex',
            values: { colorway: 'obsidian_ibex', accentColor: '', bodyLength: 1.00, hornScale: 1.45, hasBellCollar: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Moonlit Ibex',
            values: { colorway: 'obsidian_ibex', accentColor: '#00E5FF', bodyLength: 0.90, hornScale: 1.15, hasBellCollar: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wild Chamois',
            values: { colorway: 'toggenburg_brown', accentColor: '#FF9E2C', bodyLength: 0.92, hornScale: 1.25, hasBellCollar: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['alpine_wooden_fence', 'hay_bale_stack', 'wooden_water_trough', 'mountain_pine_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedSaddlePad, makeCurvedPatch,
        makeSkinnedLimb, makeSculptedPawOrHoof, makeTaperedTube, makeBeveledExtrude,
        makeLatheProfile, makeRoundedBox, makeSmoothBlob,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_cream', 'toggenburg_brown', 'obsidian_ibex'], 'alpine_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.78, 1.00, 0.88);
    const hornScale = clamp(options.hornScale, 0.65, 1.45, 1.0);
    const hasBellCollar = options.hasBellCollar !== undefined ? Boolean(options.hasBellCollar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornScale, hasBellCollar, nightMode, scale: S });

    const PALETTES = {
        alpine_cream: {
            coat: '#EAE3D5', belly: '#FAF6EE', trim: '#5E4B3C',
            horn: '#4E443B', leather: '#7A3E2D', brass: '#D4A24C', glow: '#FF9E2C', iris: '#D8A244'
        },
        toggenburg_brown: {
            coat: '#8A6245', belly: '#E8DEC8', trim: '#3D2A1E',
            horn: '#3B342E', leather: '#3B6E4C', brass: '#D8A84E', glow: '#FF9E2C', iris: '#E0A838'
        },
        obsidian_ibex: {
            coat: '#3B404A', belly: '#7B828E', trim: '#22262E',
            horn: '#595047', leather: '#5A3A22', brass: '#C8A054', glow: '#00E5FF', iris: '#F0B642'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.19 * S,
        chestRy: 0.21 * S,
        hipY: 0.56 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        neckH: 0.27 * S,
        neckFwd: 0.17 * S,
        headLen: 0.30 * S,
        craniumW: 0.155 * S,
        craniumH: 0.165 * S,
        headPitch: 0.76,
        hornScale,
        hasBellCollar
    });

    const matCoat = makeMat('mat_goat_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.84, metalness: 0.01,
        microKind: 'hide_wrinkle', aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matBelly = makeMat('mat_goat_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.86, metalness: 0.01,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matTrim = makeMat('mat_goat_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matHorn = makeMat('mat_goat_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.48, metalness: 0.04, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_goat_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_goat_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGem = makeMat('mat_goat_charm_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_goat_coat) matByName.mat_goat_coat.color.set(p.coat);
        if (matByName.mat_goat_belly) matByName.mat_goat_belly.color.set(p.belly);
        if (matByName.mat_goat_trim) matByName.mat_goat_trim.color.set(p.trim);
        if (matByName.mat_goat_horn) matByName.mat_goat_horn.color.set(p.horn);
        if (matByName.mat_goat_leather) matByName.mat_goat_leather.color.set(p.leather);
        if (matByName.mat_goat_brass) matByName.mat_goat_brass.color.set(p.brass);
        if (matByName.mat_goat_charm_gem) {
            matByName.mat_goat_charm_gem.color.set(g);
            setDayEmissive(matByName.mat_goat_charm_gem, g, 0.15);
            setNightEmissive(matByName.mat_goat_charm_gem, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.90, 0.96, 0.025 * S, {
        dorsalRidge: 0.03, sternalKeel: 0.08, bellyFlat: 0.05
    });
    const torsoMesh = markNamedPart(makeMesh('goat_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.len * 0.56, 0.008 * S, 1 / (sMid.rx * 1.08), 0, {
        segX: 6, segY: 3, oval: 0.85
    });
    const bellyPatch = makeMesh('goat_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.003 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const dorsalGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.64, L.halfL * 0.68, {
        segZ: 10, segA: 10, spanAngleDeg: 54, thickness: 0.011 * S, clearance: -0.002 * S
    });
    bodyPivot.add(makeMesh('goat_dorsal_mantle', dorsalGeo, matTrim));
    dorsalGeo.dispose();

    const chestRuffGeo = makeSmoothBlob(0.105 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.06, scaleY: 1.12, scaleZ: 0.84 });
    const chestRuff = makeMesh('goat_chest_ruff', chestRuffGeo, matBelly);
    chestRuff.position.set(0, sFront.cy - sFront.ry * 0.14, L.halfL * 0.78);
    bodyPivot.add(chestRuff);
    chestRuffGeo.dispose();

    const shoulderGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 0.72, scaleY: 1.15, scaleZ: 1.18 });
    const haunchGeo = makeSmoothBlob(0.095 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 0.76, scaleY: 1.12, scaleZ: 1.24 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sh = makeMesh(`goat_shoulder_${side}`, shoulderGeo, matCoat);
        sh.position.set(sgn * (sFront.rx * 0.66), sFront.cy - 0.02 * S, L.frontZ - 0.02 * S);
        bodyPivot.add(sh);

        const ha = makeMesh(`goat_haunch_${side}`, haunchGeo, matCoat);
        ha.position.set(sgn * (sRear.rx * 0.66), sRear.cy - 0.015 * S, L.rearZ + 0.01 * S);
        bodyPivot.add(ha);
    }
    shoulderGeo.dispose();
    haunchGeo.dispose();

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.076 * S,
        snoutH: 0.082 * S,
        snoutDrop: 0.022 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        name: 'goat_neck',
        zNeck: L.halfL * 0.82,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.115 * S,
        rMid: 0.094 * S,
        rTip: 0.072 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    const maneGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.68, scaleY: 1.05, scaleZ: 1.45 });
    for (let i = 0; i < 3; i++) {
        const u = 0.24 + i * 0.24;
        const info = neckRes.evalNeckAt(u, 0.010 * S);
        const tuft = makeMesh(`goat_neck_mane_${i + 1}`, maneGeo, matTrim);
        tuft.position.set(...info.localPos);
        tuft.rotation.x = -0.35;
        info.bone.add(tuft);
    }
    maneGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('goat_head', headGeo, matCoat));
    headOffset.add(headMesh);
    headGeo.dispose();

    buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matCoat, trim: matTrim, horn: matHorn },
        { faceHost: headOffset, archetypeRole: 'equine_horse', pupilShape: 'horizontal', irisColor: pal.iris, hasArticulatedJaw: false }
    );

    const chinPt = evalCreatureHeadPoint(headSpec, 0.72, 180, -0.008 * S);
    const beardLen = 0.135 * S;
    const beardPts = [
        [chinPt[0], chinPt[1], chinPt[2]],
        [chinPt[0], chinPt[1] - 0.048 * S, chinPt[2] + 0.042 * S],
        [chinPt[0], chinPt[1] - beardLen * 0.72, chinPt[2] + beardLen * 0.66]
    ];
    const beardGeo = makeTaperedTube(beardPts, [0.028 * S, 0.022 * S, 0.007 * S], 10, 8);
    headOffset.add(markNamedPart(makeMesh('goat_beard_main', beardGeo, matTrim)));
    beardGeo.dispose();

    const beardTuftPts = [
        [chinPt[0], chinPt[1] + 0.006 * S, chinPt[2] - 0.018 * S],
        [chinPt[0], chinPt[1] - 0.036 * S, chinPt[2] + 0.018 * S],
        [chinPt[0], chinPt[1] - 0.088 * S, chinPt[2] + 0.056 * S]
    ];
    const beardTuftGeo = makeTaperedTube(beardTuftPts, [0.024 * S, 0.018 * S, 0.006 * S], 8, 7);
    headOffset.add(makeMesh('goat_beard_tuft', beardTuftGeo, matBelly));
    beardTuftGeo.dispose();

    const hornRingGeo = new THREE.TorusGeometry(0.021 * S * Math.sqrt(L.hornScale), 0.0045 * S, 6, 12);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hLenMul = side === 'r' ? 0.90 : 1.0;
        const hS = L.hornScale * hLenMul;
        const basePt = evalCreatureHeadPoint(headSpec, 0.22, sgn * 30, -0.015 * S);
        const hPts = [
            [basePt[0], basePt[1], basePt[2]],
            [basePt[0] + sgn * 0.032 * S * hS, basePt[1] + 0.068 * S * hS, basePt[2] - 0.072 * S * hS],
            [basePt[0] + sgn * 0.076 * S * hS, basePt[1] + 0.082 * S * hS, basePt[2] - 0.175 * S * hS],
            [basePt[0] + sgn * 0.102 * S * hS, basePt[1] + 0.032 * S * hS, basePt[2] - 0.245 * S * hS]
        ];
        const hRadii = [0.025 * S * Math.sqrt(hS), 0.020 * S * Math.sqrt(hS), 0.013 * S * Math.sqrt(hS), 0.005 * S];
        const hornGeo = makeTaperedTube(hPts, hRadii, 14, 9);
        headOffset.add(markNamedPart(makeMesh(`goat_horn_${side}`, hornGeo, matHorn)));
        hornGeo.dispose();

        for (let r = 0; r < 2; r++) {
            const t = 0.26 + r * 0.24;
            const px = hPts[0][0] + (hPts[2][0] - hPts[0][0]) * t;
            const py = hPts[0][1] + (hPts[2][1] - hPts[0][1]) * t;
            const pz = hPts[0][2] + (hPts[2][2] - hPts[0][2]) * t;
            const ring = makeMesh(`goat_horn_ring_${side}_${r + 1}`, hornRingGeo, matHorn);
            ring.position.set(px, py, pz);
            ring.rotation.set(0.65, sgn * 0.28, 0);
            ring.scale.setScalar(1 - r * 0.16);
            headOffset.add(ring);
        }
    }
    hornRingGeo.dispose();

    const earGeo = makeBeveledExtrude(
        [[-0.022 * S, 0], [0.022 * S, 0], [0.015 * S, 0.082 * S], [0, 0.105 * S], [-0.015 * S, 0.082 * S]],
        0.014 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S }
    );
    const earInnerGeo = makeBeveledExtrude(
        [[-0.013 * S, 0.010 * S], [0.013 * S, 0.010 * S], [0, 0.084 * S]],
        0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S }
    );
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.15, sgn * 72, -0.012 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: [-25, 25] }
        });
        const asymRoll = side === 'l' ? -1.12 : -1.32;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [-L.headPitch * 0.72, sgn * 0.22, sgn * asymRoll], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`goat_ear_${side}`, earGeo, matCoat);
        earMesh.position.set(0, -0.008 * S, 0);
        earOff.add(earMesh);

        const earInner = makeMesh(`goat_ear_inner_${side}`, earInnerGeo, matBelly);
        earInner.position.set(0, -0.004 * S, 0.006 * S);
        earOff.add(earInner);

        if (side === 'r') {
            const tagGeo = makeRoundedBox(0.018 * S, 0.024 * S, 0.008 * S, 0.003 * S, 1, 2.2);
            const earTag = makeMesh('goat_ear_tag_r', tagGeo, matBrass);
            earTag.position.set(0.012 * S, 0.056 * S, 0.004 * S);
            earTag.rotation.z = -0.25;
            earOff.add(earTag);
            tagGeo.dispose();
        }
    }
    earGeo.dispose();
    earInnerGeo.dispose();

    if (L.hasBellCollar) {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const ang = (i / 14) * Math.PI * 2;
            const info = neckRes.evalNeckSurfaceAt(0.24, ang, 0.008 * S);
            collarPts.push(info.inPivotPos);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 20, 8, { closed: true, profile: 'strap', aspect: 1.55 });
        neckRes.bones[0].add(markNamedPart(makeMesh('goat_collar_strap', collarGeo, matLeather)));
        collarGeo.dispose();

        const buckleInfo = neckRes.evalNeckSurfaceAt(0.24, Math.PI * 0.42, 0.016 * S);
        const buckleGeo = makeRoundedBox(0.014 * S, 0.036 * S, 0.032 * S, 0.004 * S, 1, 2.2);
        const buckle = makeMesh('goat_collar_buckle', buckleGeo, matBrass);
        buckle.position.set(...buckleInfo.inPivotPos);
        buckle.rotation.set(0.22, 0.18, -0.15);
        neckRes.bones[0].add(buckle);
        buckleGeo.dispose();

        const throatInfo = neckRes.evalNeckSurfaceAt(0.24, Math.PI, 0.018 * S);
        const bellPivot = makeBonePivot('cowbell_pivot', neckRes.bones[0], throatInfo.inPivotPos, {
            role: 'bell_swing', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-28, 28], z: [-28, 28] }
        });
        const bellLoopGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 10);
        const bellLoop = makeMesh('goat_cowbell_loop', bellLoopGeo, matBrass);
        bellLoop.position.set(0, -0.008 * S, 0);
        bellPivot.add(bellLoop);
        bellLoopGeo.dispose();

        const bellGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.028 * S, -0.010 * S],
            [0.036 * S, -0.068 * S], [0.042 * S, -0.080 * S],
            [0.035 * S, -0.080 * S], [0.026 * S, -0.020 * S], [0, -0.020 * S]
        ], 14, [1.18, 1.0, 0.82]);
        const bellMesh = markNamedPart(makeMesh('goat_cowbell_body', bellGeo, matBrass));
        bellMesh.position.set(0, -0.014 * S, 0);
        bellPivot.add(bellMesh);
        bellGeo.dispose();

        const clapperGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
        const clapper = makeMesh('goat_cowbell_clapper', clapperGeo, matHorn);
        clapper.position.set(0, -0.094 * S, 0);
        bellPivot.add(clapper);
        clapperGeo.dispose();

        const gemGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.012 * S, 0.005 * S, 1, 2.4);
        const gemMesh = makeMesh('goat_cowbell_gem', gemGeo, matGem, false);
        gemMesh.position.set(0, -0.056 * S, 0.031 * S);
        bellPivot.add(gemMesh);
        gemGeo.dispose();
    }

    const deg = Math.PI / 180;
    const legPairLens = { f: L.hipY - 0.05 * S, r: L.hipY - 0.05 * S };
    const fetlockGeo = makeSmoothBlob(0.030 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.05, scaleY: 0.85, scaleZ: 1.15 });
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -6 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.40 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.24;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.042 * S) / Math.max(0.6, cosSum);
        legPairLens[prefix] = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.40,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.24,
                rTop: 0.068 * S,
                rJoint: 0.046 * S,
                rEnd: 0.034 * S,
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
                primary: matTrim, claw: matHorn
            }, { scale: S * 0.66 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);

            const fetlock = makeMesh(`goat_fetlock_${prefix}${side}`, fetlockGeo, matTrim);
            fetlock.position.set(leg.footLocalPos[0], leg.footLocalPos[1] + 0.026 * S, leg.footLocalPos[2] - 0.008 * S);
            leg.ankleBone.add(fetlock);
        }
    }
    fetlockGeo.dispose();

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matTrim, {
        scale: S,
        style: 'terrestrial',
        name: 'goat_tail',
        points: [[0, 0, 0], [0, 0.055 * S, -0.072 * S], [0, 0.125 * S, -0.105 * S]],
        radii: [0.030 * S, 0.036 * S, 0.015 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 35], y: [-40, 40] }
        });
    }

    const seatPt = torsoSpec.evalSurfaceAt(0, 0, 0.024 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.105 * S, 0.045 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.042 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(bodyPivot, { name: 'col_goat_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headPivot, { name: 'col_goat_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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