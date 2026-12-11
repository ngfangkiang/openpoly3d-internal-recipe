// Asset: outback_red_kangaroo | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Upright marsupial macropod with 3-bone digitigrade hind legs, tripod tail, and peekaboo joey.
// Rig: quadruped_creature (hybrid_skinned) | Pivot: bottom-center | Front: +Z

export const meta = {
    id: 'outback_red_kangaroo',
    name: 'Outback Red Kangaroo',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wild_creature', 'articulated_tail', 'equippable_sockets'],
    sceneTags: ['kangaroo', 'marsupial', 'outback', 'wildlife', 'australia', 'animal_wild'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'outback_red', options: ['outback_red', 'eastern_grey', 'golden_wallaby'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.68, min: 0.58, max: 0.78, step: 0.04 },
        hasJoey: { type: 'boolean', group: 'structure', default: true },
        gearStyle: { type: 'select', group: 'structure', default: 'bandana', options: ['bandana', 'ranger_pack', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Outback Red Roo', values: { colorway: 'outback_red', accentColor: '', bodyLength: 0.68, hasJoey: true, gearStyle: 'bandana', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Wallaby', values: { colorway: 'golden_wallaby', accentColor: '', bodyLength: 0.58, hasJoey: false, gearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Big Red Boomer', values: { colorway: 'outback_red', accentColor: '', bodyLength: 0.78, hasJoey: false, gearStyle: 'ranger_pack', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Scout', values: { colorway: 'eastern_grey', accentColor: '#00E5FF', bodyLength: 0.68, hasJoey: true, gearStyle: 'ranger_pack', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Grey Bush Roo', values: { colorway: 'eastern_grey', accentColor: '#FF9E2C', bodyLength: 0.72, hasJoey: true, gearStyle: 'none', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['outback_koala', 'eucalyptus_gum_tree', 'red_earth_boulder', 'bush_ranger_camp_tent'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildCreatureNeck,
        makeSkinnedLimb, makeSkinnedTube, makeCurvedPatch, makeBeveledExtrude,
        makeTaperedTube, makeSmoothBlob, makeRoundedBox, makeLatheProfile,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['outback_red', 'eastern_grey', 'golden_wallaby'], 'outback_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.58, 0.78, 0.68);
    const hasJoey = options.hasJoey !== undefined ? Boolean(options.hasJoey) : true;
    const gearStyle = pick(options.gearStyle, ['bandana', 'ranger_pack', 'none'], 'bandana');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasJoey, gearStyle, nightMode, scale: S });

    const PALETTES = {
        outback_red: { coat: '#C4683B', belly: '#F4DFC1', dark: '#3E2A20', earInner: '#E8A58C', bandana: '#C93B4B', leather: '#5A3A22', brass: '#D4A24C', glow: '#FF9E2C', eye: '#3B2314' },
        eastern_grey: { coat: '#83878E', belly: '#EAE7E0', dark: '#2E323A', earInner: '#D6A49A', bandana: '#2F6FD6', leather: '#4C3629', brass: '#C8B27A', glow: '#00E5FF', eye: '#2A221C' },
        golden_wallaby: { coat: '#D2924C', belly: '#FFF2DC', dark: '#4A3424', earInner: '#F0B298', bandana: '#3B8C5A', leather: '#6B4423', brass: '#E0AF4B', glow: '#FF9E2C', eye: '#3D2616' }
    };
    const pal = PALETTES[colorway] || PALETTES.outback_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.145 * S,
        chestRy: 0.155 * S,
        hipY: 0.56 * S,
        torsoPitch: 0.62,
        headLen: 0.25 * S,
        craniumW: 0.145 * S,
        craniumH: 0.140 * S,
        neckH: 0.16 * S,
        neckFwd: 0.11 * S,
        footClearY: 0.038 * S,
        foreUpperLen: 0.135 * S,
        foreLowerLen: 0.125 * S
    });

    const matCoat = makeMat('mat_roo_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.56, metalness: 0.02,
        microKind: 'hide_wrinkle', aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matBelly = makeMat('mat_roo_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.58, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matDark = makeMat('mat_roo_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.66, metalness: 0.03, microKind: 'leather'
    });
    const matEarInner = makeMat('mat_roo_ear_inner', 'organic_skin', {
        color: pal.earInner, roughness: 0.52, metalness: 0.0
    });
    const matPouchInner = makeMat('mat_roo_pouch_inner', 'organic_skin', {
        color: '#6E4634', roughness: 0.82, metalness: 0.0
    });
    const matBandana = makeMat('mat_roo_bandana', 'cloth_accent', {
        color: pal.bandana, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_roo_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_roo_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_roo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matJoeyEye = makeMat('mat_roo_joey_eye', 'glass_clear', {
        color: '#191C22', roughness: 0.08, metalness: 0.10
    });
    const matCatch = makeMat('mat_roo_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.outback_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_roo_coat) matByName.mat_roo_coat.color.set(p.coat);
        if (matByName.mat_roo_belly) matByName.mat_roo_belly.color.set(p.belly);
        if (matByName.mat_roo_dark) matByName.mat_roo_dark.color.set(p.dark);
        if (matByName.mat_roo_ear_inner) matByName.mat_roo_ear_inner.color.set(p.earInner);
        if (matByName.mat_roo_bandana) matByName.mat_roo_bandana.color.set(p.bandana);
        if (matByName.mat_roo_leather) matByName.mat_roo_leather.color.set(p.leather);
        if (matByName.mat_roo_brass) matByName.mat_roo_brass.color.set(p.brass);
        if (matByName.mat_roo_glow) {
            matByName.mat_roo_glow.color.set(g);
            setDayEmissive(matByName.mat_roo_glow, g, 0.18);
            setNightEmissive(matByName.mat_roo_glow, g, 1.35);
        }
    });

    const cosP = Math.cos(L.torsoPitch);
    const sinP = Math.sin(L.torsoPitch);
    const toPivotFromBody = (x, y, z) => [x, y * cosP + z * sinP, -y * sinP + z * cosP];

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-15, 15] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_posture_offset', [-L.torsoPitch, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 1.04, 1.30, 0.024 * S, {
        dorsalRidge: 0.02, sternalKeel: 0.04, bellyFlat: 0.06
    });
    const torsoMesh = markNamedPart(makeMesh('roo_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyOffset.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.56);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.42);
    const sTail = torsoSpec.evalAtZ(-L.halfL * 0.80);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.48, L.len * 0.68, 0.010 * S, 1 / (sMid.rx * 1.02), 0, { segX: 6, segY: 4, oval: 0.84 });
    const bellyPatch = makeMesh('roo_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.004 * S, 0.02 * S);
    bodyOffset.add(bellyPatch);
    bellyGeo.dispose();

    const chestTuftGeo = makeSmoothBlob(0.062 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.25 });
    const chestTuft = makeMesh('roo_chest_tuft', chestTuftGeo, matBelly);
    chestTuft.position.set(0, sFront.botY + 0.024 * S, L.halfL * 0.58);
    bodyOffset.add(chestTuft);
    chestTuftGeo.dispose();

    const haunchGeo = makeSmoothBlob(0.135 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.72, scaleY: 1.06, scaleZ: 1.12 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const haunch = makeMesh(`roo_haunch_${side}`, haunchGeo, matCoat);
        haunch.position.set(sgn * (sRear.rx * 0.66), sRear.cy - 0.015 * S, -L.halfL * 0.44);
        bodyOffset.add(haunch);
    }
    haunchGeo.dispose();

    const pouchZ = -L.halfL * 0.10;
    const sPouch = torsoSpec.evalAtZ(pouchZ);
    const pouchOuterGeo = makeCurvedPatch(sPouch.rx * 1.12, 0.16 * S, 0.022 * S, 1 / (sPouch.rx * 0.96), 0, { segX: 6, segY: 4, oval: 0.78 });
    const pouchOuter = markNamedPart(makeMesh('roo_pouch_outer', pouchOuterGeo, matBelly));
    pouchOuter.rotation.x = Math.PI * 0.5;
    pouchOuter.position.set(0, sPouch.botY - 0.014 * S, pouchZ - 0.02 * S);
    bodyOffset.add(pouchOuter);
    pouchOuterGeo.dispose();

    const pouchRimPts = [];
    for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        const ang = (t - 0.5) * Math.PI * 0.72;
        pouchRimPts.push([
            Math.sin(ang) * sPouch.rx * 0.56,
            sPouch.botY - 0.016 * S + (1 - Math.cos(ang)) * 0.048 * S,
            pouchZ + 0.055 * S - Math.abs(t - 0.5) * 0.04 * S
        ]);
    }
    const pouchRimGeo = makeTaperedTube(pouchRimPts, 0.012 * S, 12, 6, { capEnds: true });
    bodyOffset.add(makeMesh('roo_pouch_rim', pouchRimGeo, matCoat));
    pouchRimGeo.dispose();

    const pouchInnerGeo = makeRoundedBox(sPouch.rx * 0.84, 0.036 * S, 0.085 * S, 0.014 * S, 1, 2.2);
    const pouchInner = makeMesh('roo_pouch_inner', pouchInnerGeo, matPouchInner);
    pouchInner.position.set(0, sPouch.botY - 0.002 * S, pouchZ + 0.015 * S);
    bodyOffset.add(pouchInner);
    pouchInnerGeo.dispose();

    if (hasJoey) {
        const joeyGroup = makeGroup('roo_joey_group');
        joeyGroup.position.set(0, sPouch.botY - 0.006 * S, pouchZ + 0.038 * S);
        joeyGroup.rotation.set(L.torsoPitch * 0.88, 0.08, 0.05);
        bodyOffset.add(joeyGroup);

        const jHeadGeo = makeSmoothBlob(0.046 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 0.94, scaleY: 0.96, scaleZ: 1.12 });
        joeyGroup.add(markNamedPart(makeMesh('roo_joey_head', jHeadGeo, matCoat)));
        jHeadGeo.dispose();

        const jMuzzleGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 0.92, scaleY: 0.78, scaleZ: 1.25 });
        const jMuzzle = makeMesh('roo_joey_muzzle', jMuzzleGeo, matBelly);
        jMuzzle.position.set(0, -0.010 * S, 0.042 * S);
        joeyGroup.add(jMuzzle);
        jMuzzleGeo.dispose();

        const jNoseGeo = makeSmoothBlob(0.010 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 1.2, scaleY: 0.85, scaleZ: 0.85 });
        const jNose = makeMesh('roo_joey_nose', jNoseGeo, matDark);
        jNose.position.set(0, -0.006 * S, 0.068 * S);
        joeyGroup.add(jNose);
        jNoseGeo.dispose();

        const rJoeyEye = 0.0105 * S;
        const jEyeGeo = new THREE.SphereGeometry(rJoeyEye, 10, 8);
        const jClGeo = new THREE.SphereGeometry(rJoeyEye * 0.30, 6, 6);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const jEye = makeMesh(`roo_joey_eye_${side}`, jEyeGeo, matJoeyEye, false);
            jEye.position.set(sgn * 0.025 * S, 0.008 * S, 0.036 * S);
            const jCl = makeMesh(`roo_joey_cl_${side}`, jClGeo, matCatch, false);
            jCl.position.set(-rJoeyEye * 0.25, rJoeyEye * 0.28, rJoeyEye * 0.75);
            jEye.add(jCl);
            joeyGroup.add(jEye);
        }
        jEyeGeo.dispose(); jClGeo.dispose();

        const jEarGeo = makeBeveledExtrude([[-0.013 * S, 0], [0.013 * S, 0], [0.009 * S, 0.046 * S], [0, 0.064 * S], [-0.009 * S, 0.046 * S]], 0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const jEar = makeMesh(`roo_joey_ear_${side}`, jEarGeo, matCoat);
            jEar.position.set(sgn * 0.022 * S, 0.030 * S, -0.006 * S);
            jEar.rotation.set(-0.14, sgn * 0.22, sgn * (side === 'l' ? -0.26 : 0.38));
            joeyGroup.add(jEar);
        }
        jEarGeo.dispose();

        const jPawGeo = makeRoundedBox(0.020 * S, 0.014 * S, 0.028 * S, 0.006 * S, 1, 2.2);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const jPaw = makeMesh(`roo_joey_paw_${side}`, jPawGeo, matDark);
            jPaw.position.set(sgn * 0.036 * S, -0.036 * S, 0.036 * S);
            jPaw.rotation.set(0.25, sgn * 0.15, 0);
            joeyGroup.add(jPaw);
        }
        jPawGeo.dispose();
    }

    const headSpec = {
        headProfile: 'canine_fox', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: 0.070 * S, snoutH: 0.066 * S, snoutDrop: 0.020 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyOffset, matCoat, {
        scale: S, name: 'roo_neck', zNeck: L.halfL * 0.78,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.088 * S, rMid: 0.072 * S, rTip: 0.062 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-48, 48], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.torsoPitch + 0.14, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('roo_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, primary: matCoat, trim: matDark, nostril: matDark, trimDark: matDark
    }, {
        faceHost: headOffset, archetypeRole: 'canine_fox',
        irisColor: pal.eye, pupilShape: 'round', hasArticulatedJaw: false
    });

    const cheekPatchGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 0.55, scaleY: 0.72, scaleZ: 1.25 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPt = evalCreatureHeadPoint(headSpec, 0.58, sgn * 105, -0.008 * S);
        const cheek = makeMesh(`roo_cheek_${side}`, cheekPatchGeo, matBelly);
        cheek.position.set(...cheekPt);
        headOffset.add(cheek);
    }
    cheekPatchGeo.dispose();

    const earOuterGeo = makeBeveledExtrude([
        [-0.022 * S, 0], [0.022 * S, 0], [0.032 * S, 0.068 * S],
        [0.022 * S, 0.132 * S], [0, 0.168 * S],
        [-0.022 * S, 0.132 * S], [-0.032 * S, 0.068 * S]
    ], 0.016 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.012 * S });
    const earInnerGeo = makeBeveledExtrude([
        [-0.012 * S, 0.014 * S], [0.012 * S, 0.014 * S], [0.018 * S, 0.068 * S],
        [0, 0.138 * S], [-0.018 * S, 0.068 * S]
    ], 0.007 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.007 * S });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.24, sgn * 48, -0.014 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-22, 22], z: [-28, 28] }
        }));
        const earTiltZ = side === 'l' ? -0.24 : 0.42;
        const earTiltX = side === 'l' ? -0.10 : -0.02;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [earTiltX, sgn * 0.28, earTiltZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`roo_ear_${side}`, earOuterGeo, matCoat);
        earOuter.position.set(0, -0.014 * S, 0);
        const earInner = makeMesh(`roo_ear_inner_${side}`, earInnerGeo, matEarInner);
        earInner.position.set(0, -0.012 * S, 0.007 * S);
        earOff.add(earOuter, earInner);
    }
    earOuterGeo.dispose(); earInnerGeo.dispose();

    const deg = Math.PI / 180;
    const rearOrigin = toPivotFromBody(0, sRear.cy - sRear.ry * 0.16, -L.halfL * 0.42);
    const restX = -24, lowerX = 48, ankleX = -24;
    const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
    const cosSum = Math.cos(a1) * 0.40 + Math.cos(a2) * 0.42 + Math.cos(a3) * 0.18;
    const rearTotalDrop = (L.hipY + rearOrigin[1] - L.footClearY) / Math.max(0.6, cosSum);

    const footMainGeo = makeRoundedBox(0.068 * S, L.footClearY, 0.22 * S, 0.014 * S, 2, 2.35);
    const bigToeGeo = makeRoundedBox(0.028 * S, 0.024 * S, 0.072 * S, 0.008 * S, 1, 2.2);
    const sideToeGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.048 * S, 0.006 * S, 1, 2.2);
    const clawBigGeo = makeLatheProfile([[0, 0], [0.011 * S, 0.002 * S], [0.008 * S, 0.022 * S], [0, 0.042 * S]], 8);
    const clawSmGeo = makeLatheProfile([[0, 0], [0.007 * S, 0.002 * S], [0.005 * S, 0.014 * S], [0, 0.026 * S]], 8);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_r${side}`, matCoat, {
            digitigrade: true,
            upperLen: rearTotalDrop * 0.40, lowerLen: rearTotalDrop * 0.42, tarsusLen: rearTotalDrop * 0.18,
            rTop: 0.095 * S, rJoint: 0.052 * S, rEnd: 0.036 * S, chubbyFlare: 0.18,
            profile: 'anatomical_leg', isLeg: true,
            origin: [sgn * (sRear.rx * 0.78), rearOrigin[1], rearOrigin[2]],
            restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
            upperBoneName: `leg_r${side}_pivot`, lowerBoneName: `shin_r${side}_pivot`, ankleBoneName: `ankle_r${side}_pivot`,
            parent: bodyPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

        const footGroup = makeGroup(`roo_hind_foot_${side}`);
        footGroup.position.set(...leg.footLocalPos);
        footGroup.rotation.set(...leg.footWorldFlatRot);
        leg.ankleBone.add(footGroup);

        const pad = makeMesh(`roo_foot_pad_${side}`, footMainGeo, matBelly);
        pad.position.set(0, -L.footClearY * 0.42, 0.065 * S);
        footGroup.add(pad);

        const bigToe = makeMesh(`roo_big_toe_${side}`, bigToeGeo, matBelly);
        bigToe.position.set(0, -L.footClearY * 0.56, 0.175 * S);
        footGroup.add(bigToe);

        const bigClaw = makeMesh(`roo_big_claw_${side}`, clawBigGeo, matDark);
        bigClaw.rotation.x = Math.PI * 0.5 + 0.12;
        bigClaw.position.set(0, -L.footClearY * 0.62, 0.205 * S);
        footGroup.add(bigClaw);

        for (const [tag, xOff] of [['in', -sgn * 0.025 * S], ['out', sgn * 0.025 * S]]) {
            const sToe = makeMesh(`roo_toe_${tag}_${side}`, sideToeGeo, matBelly);
            sToe.position.set(xOff, -L.footClearY * 0.60, 0.155 * S);
            footGroup.add(sToe);
            const sClaw = makeMesh(`roo_claw_${tag}_${side}`, clawSmGeo, matDark);
            sClaw.rotation.x = Math.PI * 0.5 + 0.15;
            sClaw.position.set(xOff, -L.footClearY * 0.65, 0.176 * S);
            footGroup.add(sClaw);
        }
    }
    footMainGeo.dispose(); bigToeGeo.dispose(); sideToeGeo.dispose(); clawBigGeo.dispose(); clawSmGeo.dispose();

    const frontOrigin = toPivotFromBody(0, sFront.cy - sFront.ry * 0.12, L.halfL * 0.56);
    const forePawGeo = makeRoundedBox(0.042 * S, 0.028 * S, 0.056 * S, 0.010 * S, 1, 2.25);
    const foreClawGeo = makeLatheProfile([[0, 0], [0.005 * S, 0.001 * S], [0.004 * S, 0.010 * S], [0, 0.018 * S]], 6);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`leg_f${side}`, matCoat, {
            upperLen: L.foreUpperLen, lowerLen: L.foreLowerLen,
            rTop: 0.044 * S, rJoint: 0.032 * S, rEnd: 0.024 * S, chubbyFlare: 0.14, isLeg: false,
            origin: [sgn * (sFront.rx * 0.78), frontOrigin[1], frontOrigin[2]],
            restAngleXDeg: 14, lowerBendXDeg: -72, restAngleZDeg: sgn * -8,
            upperBoneName: `leg_f${side}_pivot`, lowerBoneName: `shin_f${side}_pivot`,
            parent: bodyPivot
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const pawHolder = makeGroup(`roo_forepaw_holder_${side}`);
        pawHolder.position.set(...arm.endLocalPos);
        pawHolder.rotation.set(...arm.endRestRot);
        arm.lowerBone.add(pawHolder);

        const fPaw = makeMesh(`roo_forepaw_${side}`, forePawGeo, matDark);
        fPaw.position.set(0, -0.016 * S, 0.012 * S);
        fPaw.rotation.x = 0.35;
        pawHolder.add(fPaw);

        for (let ci = -1; ci <= 1; ci++) {
            const fc = makeMesh(`roo_foreclaw_${ci + 2}_${side}`, foreClawGeo, matDark);
            fc.rotation.x = Math.PI * 0.5 + 0.52;
            fc.position.set(ci * 0.011 * S, -0.026 * S, 0.036 * S);
            pawHolder.add(fc);
        }
    }
    forePawGeo.dispose(); foreClawGeo.dispose();

    const tailOrigin = toPivotFromBody(0, sTail.cy - sTail.ry * 0.10, -L.halfL * 0.80);
    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, tailOrigin, {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-20, 25], y: [-40, 40] }
    }));
    const tailDrop = Math.max(0.24 * S, L.hipY + tailOrigin[1] - 0.058 * S);
    const tailPts = [
        [0, 0.02 * S, 0.05 * S],
        [0, -tailDrop * 0.28, -0.14 * S],
        [0, -tailDrop * 0.72, -0.36 * S],
        [0, -tailDrop, -0.60 * S],
        [0, -tailDrop + 0.012 * S, -0.82 * S]
    ];
    const tailRadii = [0.088 * S, 0.080 * S, 0.060 * S, 0.042 * S, 0.024 * S];
    const tailRes = makeSkinnedTube('roo_tail', tailPts, tailRadii, matCoat, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, normalHint: [0, 1, 0]
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_balance', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-35, 35] } });
    }
    const tailTipGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.92, scaleY: 0.92, scaleZ: 1.55 });
    const tailTip = makeMesh('roo_tail_tip', tailTipGeo, matDark);
    tailTip.position.set(0, 0, -0.015 * S);
    tailRes.tipBone.add(tailTip);
    tailTipGeo.dispose();

    if (gearStyle !== 'none') {
        const bandPts = [];
        const sNeckBase = torsoSpec.evalAtZ(L.halfL * 0.72);
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            bandPts.push([
                Math.sin(a) * (sNeckBase.rx * 0.88),
                sNeckBase.cy + Math.cos(a) * (sNeckBase.ry * 0.88),
                L.halfL * 0.74 - Math.cos(a) * 0.025 * S
            ]);
        }
        const bandCollarGeo = makeTaperedTube(bandPts, 0.018 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyOffset.add(markNamedPart(makeMesh('roo_bandana_collar', bandCollarGeo, matBandana)));
        bandCollarGeo.dispose();

        const bibGeo = makeBeveledExtrude([
            [-0.082 * S, 0], [0.082 * S, 0], [0.014 * S, -0.115 * S], [-0.014 * S, -0.115 * S]
        ], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S });
        const bib = makeMesh('roo_bandana_bib', bibGeo, matBandana);
        bib.position.set(0, sNeckBase.botY - 0.006 * S, L.halfL * 0.74);
        bib.rotation.set(Math.PI * 0.5 - 0.18, 0, 0.08);
        bodyOffset.add(bib);
        bibGeo.dispose();

        const rKnot = 0.018 * S;
        const knotGeo = makeSmoothBlob(rKnot, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.15, scaleY: 0.9, scaleZ: 0.9 });
        const knot = makeMesh('roo_bandana_knot', knotGeo, matBandana);
        knot.position.set(0.056 * S, sNeckBase.botY - 0.010 * S, L.halfL * 0.72);
        bodyOffset.add(knot);
        knotGeo.dispose();

        const charmRingGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.012 * S, 0.007 * S, 1, 2.4);
        const charmRing = makeMesh('roo_charm_frame', charmRingGeo, matBrass);
        charmRing.position.set(0.032 * S, sNeckBase.botY - 0.028 * S, L.halfL * 0.67);
        charmRing.rotation.set(Math.PI * 0.5 - 0.16, 0, 0.14);
        bodyOffset.add(charmRing);
        charmRingGeo.dispose();

        const charmGemGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
        const charmGem = makeMesh('roo_charm_gem', charmGemGeo, matGlow, false);
        charmGem.position.set(0.032 * S, sNeckBase.botY - 0.034 * S, L.halfL * 0.67);
        bodyOffset.add(charmGem);
        charmGemGeo.dispose();
    }

    if (gearStyle === 'ranger_pack') {
        const satFrame = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.18, -Math.PI * 0.56, 0.018 * S);
        const satchelGroup = makeGroup('roo_ranger_satchel');
        satchelGroup.position.set(...satFrame.pos);
        satchelGroup.rotation.set(...satFrame.rotLongitudinal);
        bodyOffset.add(satchelGroup);

        const bagGeo = makeRoundedBox(0.068 * S, 0.135 * S, 0.155 * S, 0.016 * S, 2, 2.3);
        const bag = markNamedPart(makeMesh('roo_satchel_body', bagGeo, matLeather));
        bag.position.set(0, 0.020 * S, 0);
        satchelGroup.add(bag);
        bagGeo.dispose();

        const flapGeo = makeRoundedBox(0.074 * S, 0.052 * S, 0.162 * S, 0.012 * S, 1, 2.2);
        const flap = makeMesh('roo_satchel_flap', flapGeo, matDark);
        flap.position.set(0, 0.068 * S, 0);
        satchelGroup.add(flap);
        flapGeo.dispose();

        const buckleGeo = makeRoundedBox(0.020 * S, 0.026 * S, 0.028 * S, 0.005 * S, 1, 2.4);
        const buckle = makeMesh('roo_satchel_buckle', buckleGeo, matBrass);
        buckle.position.set(0, 0.044 * S, 0.078 * S);
        satchelGroup.add(buckle);
        buckleGeo.dispose();

        const lanternGeo = makeLatheProfile([[0, 0], [0.018 * S, 0.004 * S], [0.022 * S, 0.024 * S], [0.016 * S, 0.044 * S], [0, 0.048 * S]], 10);
        const lantern = makeMesh('roo_lantern_core', lanternGeo, matGlow, false);
        lantern.position.set(0, -0.020 * S, 0.088 * S);
        satchelGroup.add(lantern);
        lanternGeo.dispose();

        const strapPts = [];
        for (let i = 0; i <= 10; i++) {
            const t = i / 10;
            const ang = -Math.PI * 0.56 + t * Math.PI * 1.12;
            const zS = -L.halfL * 0.18 + Math.sin(t * Math.PI) * 0.14 * S;
            strapPts.push(torsoSpec.evalSurfaceAt(zS, ang, 0.008 * S));
        }
        const strapGeo = makeTaperedTube(strapPts, 0.013 * S, 16, 6, { profile: 'strap', capEnds: true });
        bodyOffset.add(makeMesh('roo_satchel_strap', strapGeo, matLeather));
        strapGeo.dispose();
    }

    addSocket('head_top', headOffset, [0, L.craniumH * 0.52, 0.02 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.028 * S, L.headLen * 0.86], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('pouch_slot', bodyOffset, [0, sPouch.botY - 0.015 * S, pouchZ + 0.045 * S], [L.torsoPitch, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_roo_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'y' });
    addAutoCollider(tailPivot, { name: 'col_roo_tail', type: 'capsule', parentNode: tailPivot, layer: 'creature', axis: 'z' });

    const frontLegLen = L.foreUpperLen + L.foreLowerLen;
    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(rearTotalDrop.toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearTotalDrop.toFixed(4)),
            hipHeight: Number((L.hipY + rearOrigin[1]).toFixed(4)),
            axleSpan: Number(Math.abs(frontOrigin[2] - rearOrigin[2]).toFixed(4)),
            hockHeight: Number((rearTotalDrop * 0.18 + L.footClearY).toFixed(4))
        }
    });
}