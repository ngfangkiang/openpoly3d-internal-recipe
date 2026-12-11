// Asset: pufferfish | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2C aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)

export const meta = {
    id: 'pufferfish',
    name: 'Pufferfish',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'defensive_inflate', 'spiny_silhouette'],
    sceneTags: ['aquatic', 'pufferfish', 'fish', 'underwater', 'reef', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_reef', options: ['golden_reef', 'spotted_porcupine', 'abyssal_glow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        puffRatio: { type: 'number', group: 'proportion', default: 0.75, min: 0.35, max: 1.0, step: 0.05 },
        finSpan: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.42, step: 0.03 },
        spineStyle: { type: 'select', group: 'structure', default: 'spiky_full', options: ['smooth_tucked', 'spiky_full', 'crowned_spines'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Golden Reef Puffer',
            values: { colorway: 'golden_reef', accentColor: '', puffRatio: 0.75, finSpan: 0.32, spineStyle: 'spiky_full', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sleek Cruising Juvenile',
            values: { colorway: 'spotted_porcupine', accentColor: '', puffRatio: 0.35, finSpan: 0.24, spineStyle: 'smooth_tucked', nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Max-Inflated King Puffer',
            values: { colorway: 'golden_reef', accentColor: '', puffRatio: 1.0, finSpan: 0.42, spineStyle: 'crowned_spines', nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Abyssal Bioluminescent',
            values: { colorway: 'abyssal_glow', accentColor: '#00E5FF', puffRatio: 0.85, finSpan: 0.34, spineStyle: 'spiky_full', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crowned Porcupine Fish',
            values: { colorway: 'spotted_porcupine', accentColor: '#FF9E2C', puffRatio: 0.55, finSpan: 0.38, spineStyle: 'crowned_spines', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['clownfish_reef', 'coral_anemone_cluster', 'abyssal_anglerfish', 'sea_turtle_glider'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeLoftSurface, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildStylizedEye,
        buildCreatureFin, buildCreatureTail,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_reef', 'spotted_porcupine', 'abyssal_glow'], 'golden_reef');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const puffRatio = clamp(options.puffRatio, 0.35, 1.0, 0.75);
    const finSpan = clamp(options.finSpan, 0.24, 0.42, 0.32);
    const spineStyle = pick(options.spineStyle, ['smooth_tucked', 'spiky_full', 'crowned_spines'], 'spiky_full');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, puffRatio, finSpan, spineStyle, nightMode, scale: S });

    const PALETTES = {
        golden_reef: {
            body: '#E2A83B', belly: '#FFF6E5', spot: '#6E4726', fin: '#F4C868',
            spine: '#F2E4C6', lip: '#F2A78B', blush: '#FF8A80', iris: '#1E8E7E', glow: '#00E5FF', barnacle: '#A9B2BC', coral: '#E86A58'
        },
        spotted_porcupine: {
            body: '#B8986E', belly: '#FAF2E1', spot: '#4A3728', fin: '#D4B483',
            spine: '#EDE0C8', lip: '#E8A48A', blush: '#F49386', iris: '#2F6FD6', glow: '#FF9E2C', barnacle: '#9AA4B0', coral: '#D95D48'
        },
        abyssal_glow: {
            body: '#2A4D69', belly: '#8FB8CA', spot: '#162B3D', fin: '#3D7A99',
            spine: '#C2E2F0', lip: '#7FA8BD', blush: '#5AA6C8', iris: '#00E5FF', glow: '#00E5FF', barnacle: '#6D7A8A', coral: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_reef;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        puffRatio,
        len: (0.76 + 0.14 * puffRatio) * S,
        halfL: (0.38 + 0.07 * puffRatio) * S,
        chestRx: (0.19 + 0.17 * puffRatio) * S,
        chestRy: (0.20 + 0.16 * puffRatio) * S,
        waistScale: 0.86 + 0.10 * puffRatio,
        croupScale: 0.50 + 0.14 * puffRatio,
        headLen: (0.23 + 0.03 * puffRatio) * S,
        headW: (0.22 + 0.12 * puffRatio) * S,
        headH: (0.21 + 0.11 * puffRatio) * S,
        snoutW: (0.11 + 0.03 * puffRatio) * S,
        snoutH: (0.10 + 0.03 * puffRatio) * S,
        finSpan: finSpan * S,
        tailLen: (0.34 - 0.04 * puffRatio) * S,
        rEye: (0.048 + 0.008 * puffRatio) * S,
        spineLen: (0.055 + 0.048 * puffRatio) * S,
        rSpineBase: (0.013 + 0.005 * puffRatio) * S,
        rPearl: 0.015 * S,
        rBarnacle: 0.024 * S
    });

    const matBody = makeMat('mat_puffer_body', 'organic_skin', { color: pal.body, roughness: 0.42, metalness: 0.04, microKind: 'scales', aoMode: 'warm' });
    const matBelly = makeMat('mat_puffer_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoMode: 'warm' });
    const matSpot = makeMat('mat_puffer_spot', 'primary_surface', { color: pal.spot, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm' });
    const matFin = makeMat('mat_puffer_fin', 'secondary_trim', { color: pal.fin, roughness: 0.44, metalness: 0.04, microKind: 'cloth_fold' });
    const matSpine = makeMat('mat_puffer_spine', 'secondary_trim', { color: pal.spine, roughness: 0.30, metalness: 0.08, microKind: 'horn_bone' });
    const matLip = makeMat('mat_puffer_lip', 'cloth_accent', { color: pal.lip, roughness: 0.36, metalness: 0.02 });
    const matBlush = makeMat('mat_puffer_blush', 'cloth_accent', { color: pal.blush, roughness: 0.44, metalness: 0.02 });
    const matBeak = makeMat('mat_puffer_beak', 'stone_mineral', { color: '#FFF6E5', roughness: 0.24, metalness: 0.06 });
    const matOral = makeMat('mat_puffer_oral', 'organic_skin', { color: '#2B1C24', roughness: 0.72, metalness: 0.0 });
    const matBarnacle = makeMat('mat_puffer_barnacle', 'stone_mineral', { color: pal.barnacle, roughness: 0.86, metalness: 0.02, microKind: 'stone' });
    const matCoral = makeMat('mat_puffer_coral', 'cloth_accent', { color: pal.coral, roughness: 0.58, metalness: 0.02 });
    const matGlow = makeMat('mat_puffer_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matDorsalDecal = makeCanvasDecal('mat_puffer_dorsal_spots', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const spots = [
            [0.50, 0.24, 0.14, 0.09], [0.28, 0.36, 0.09, 0.08], [0.72, 0.36, 0.09, 0.08],
            [0.50, 0.52, 0.16, 0.10], [0.24, 0.62, 0.08, 0.07], [0.76, 0.62, 0.08, 0.07],
            [0.42, 0.78, 0.09, 0.07], [0.60, 0.78, 0.08, 0.06]
        ];
        ctx.fillStyle = pal.spot;
        for (const [cx, cy, rx, ry] of spots) {
            ctx.beginPath();
            ctx.ellipse(cx * w, cy * h, rx * w, ry * h, 0, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = pal.fin;
        for (const [cx, cy, rx, ry] of [[0.36, 0.44, 0.035, 0.035], [0.64, 0.44, 0.035, 0.035], [0.50, 0.66, 0.04, 0.03]]) {
            ctx.beginPath();
            ctx.ellipse(cx * w, cy * h, rx * w, ry * h, 0, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, roughness: 0.50, metalness: 0.02, transparent: true, alphaTest: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_reef;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_puffer_body) matByName.mat_puffer_body.color.set(p.body);
        if (matByName.mat_puffer_belly) matByName.mat_puffer_belly.color.set(p.belly);
        if (matByName.mat_puffer_spot) matByName.mat_puffer_spot.color.set(p.spot);
        if (matByName.mat_puffer_fin) matByName.mat_puffer_fin.color.set(p.fin);
        if (matByName.mat_puffer_spine) matByName.mat_puffer_spine.color.set(p.spine);
        if (matByName.mat_puffer_lip) matByName.mat_puffer_lip.color.set(p.lip);
        if (matByName.mat_puffer_blush) matByName.mat_puffer_blush.color.set(p.blush);
        if (matByName.mat_puffer_barnacle) matByName.mat_puffer_barnacle.color.set(p.barnacle);
        if (matByName.mat_puffer_coral) matByName.mat_puffer_coral.color.set(p.coral);
        if (matByName.mat_puffer_glow) {
            matByName.mat_puffer_glow.color.set(g);
            setDayEmissive(matByName.mat_puffer_glow, g, 0.25);
            setNightEmissive(matByName.mat_puffer_glow, g, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, L.waistScale, L.croupScale, 0.015 * S, {
        dorsalRidge: 0.04, sternalKeel: 0.08 + 0.06 * L.puffRatio, bellyFlat: 0.05
    });
    const torsoMesh = markNamedPart(makeMesh('puffer_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 18 }), matBody));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.48, L.len * 0.68, 0.012 * S, 1 / (sMid.rx * 0.96), 1 / (L.halfL * 1.35), { segX: 10, segY: 10, oval: 0.92 });
    const bellyMesh = markNamedPart(makeMesh('puffer_belly', bellyGeo, matBelly));
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.008 * S, 0.01 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    mountSurfaceDecal('puffer_dorsal_pattern', torsoMesh, matDorsalDecal, [sMid.rx * 1.35, L.len * 0.62], {
        face: '+y', surfaceOffset: 0.005 * S, conformToSurface: 'auto', conformSegX: 8, conformSegY: 8, parent: bodyPivot
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gillPt = torsoSpec.evalSurfaceAt(L.halfL * 0.36, sgn * (94 * Math.PI / 180), 0.004 * S);
        const gillGeo = makeTaperedTube(
            [[0, 0.068 * S, 0.016 * S], [sgn * 0.010 * S, 0, 0], [0, -0.068 * S, 0.016 * S]],
            [0.009 * S, 0.014 * S, 0.009 * S], 8, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
        );
        const gill = makeMesh(`puffer_gill_${tag}`, gillGeo, matSpot);
        gill.position.set(gillPt[0], gillPt[1], gillPt[2]);
        bodyPivot.add(gill);
        gillGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.025 * S, L.halfL - 0.055 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-24, 24], z: [-14, 14] }
    }));

    const headSpec = {
        headProfile: 'default', headLen: L.headLen, craniumW: L.headW, craniumH: L.headH,
        snoutW: L.snoutW, snoutH: L.snoutH, snoutDrop: 0.01 * S, cheekFullness: 0.28, browRidge: 0.04
    };
    const headMesh = markNamedPart(makeMesh('puffer_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const nostrilGeo = makeLatheProfile([[0, 0], [0.011 * S, 0.004 * S], [0.009 * S, 0.016 * S], [0, 0.020 * S]], 8);
    const cheekGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.15, scaleY: 0.68, scaleZ: 0.45, seed: 11 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyePos = evalCreatureHeadPoint(headSpec, 0.42, sgn * 54, 0.004 * S);
        const eyeRes = buildStylizedEye(`puffer_eye_${tag}`, {
            radius: L.rEye, irisColor: pal.iris, scleraColor: '#FFF6E5',
            pupilShape: 'round', highlightStyle: 'anime_dual', showLash: false, showEyelid: true, eyelidColor: pal.body, skinMat: matBody
        });
        eyeRes.group.position.set(eyePos[0], eyePos[1] + 0.012 * S, eyePos[2] + 0.008 * S);
        eyeRes.group.rotation.set(-0.08, sgn * 0.46, 0);
        headPivot.add(markNamedPart(eyeRes.group));

        const browGeo = makeTaperedTube(
            [[-sgn * 0.028 * S, 0.004 * S, -0.012 * S], [0, 0.016 * S, 0.006 * S], [sgn * 0.026 * S, 0.002 * S, -0.010 * S]],
            [0.008 * S, 0.012 * S, 0.007 * S], 8, 6
        );
        const brow = makeMesh(`puffer_brow_${tag}`, browGeo, matSpot);
        brow.position.set(eyePos[0] * 0.96, eyePos[1] + L.rEye * 0.92, eyePos[2] + 0.010 * S);
        brow.rotation.y = sgn * 0.42;
        headPivot.add(brow);
        browGeo.dispose();

        const nosPos = evalCreatureHeadPoint(headSpec, 0.68, sgn * 24, -0.004 * S);
        const nos = makeMesh(`puffer_nostril_${tag}`, nostrilGeo, matSpot);
        nos.position.set(nosPos[0], nosPos[1] + 0.012 * S, nosPos[2]);
        nos.rotation.set(0.45, 0, -sgn * 0.25);
        headPivot.add(nos);

        const chkPos = evalCreatureHeadPoint(headSpec, 0.56, sgn * 48, -0.004 * S);
        const chk = makeMesh(`puffer_cheek_${tag}`, cheekGeo, matBlush);
        chk.position.set(chkPos[0], chkPos[1] - 0.036 * S, chkPos[2] + 0.004 * S);
        chk.rotation.y = sgn * 0.52;
        headPivot.add(chk);
    }
    nostrilGeo.dispose();
    cheekGeo.dispose();

    const upperLipGeo = makeTaperedTube(
        [[-0.044 * S, -0.008 * S, -0.014 * S], [-0.022 * S, 0.010 * S, 0.006 * S], [0, 0.015 * S, 0.012 * S], [0.022 * S, 0.010 * S, 0.006 * S], [0.044 * S, -0.008 * S, -0.014 * S]],
        [0.009 * S, 0.014 * S, 0.016 * S, 0.014 * S, 0.009 * S], 10, 6
    );
    const upperLip = makeMesh('puffer_upper_lip', upperLipGeo, matLip);
    upperLip.position.set(0, -0.008 * S, L.headLen * 0.78);
    headPivot.add(upperLip);
    upperLipGeo.dispose();

    const upperBeakGeo = makeRoundedBox(0.046 * S, 0.018 * S, 0.024 * S, 0.006 * S, 2, 2.2);
    const upperBeak = makeMesh('puffer_upper_beak', upperBeakGeo, matBeak);
    upperBeak.position.set(0, -0.012 * S, L.headLen * 0.77);
    headPivot.add(upperBeak);
    upperBeakGeo.dispose();

    const oralGeo = makeRoundedBox(0.052 * S, 0.028 * S, 0.032 * S, 0.008 * S, 2, 2.0);
    const oralMesh = makeMesh('puffer_mouth_cavity', oralGeo, matOral);
    oralMesh.position.set(0, -0.022 * S, L.headLen * 0.70);
    headPivot.add(oralMesh);
    oralGeo.dispose();

    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', headPivot, [0, -0.028 * S, L.headLen * 0.56], {
        role: 'jaw_open', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    const lowerLipGeo = makeTaperedTube(
        [[-0.038 * S, 0.006 * S, 0.02 * S], [-0.020 * S, -0.008 * S, L.headLen * 0.20], [0, -0.012 * S, L.headLen * 0.24], [0.020 * S, -0.008 * S, L.headLen * 0.20], [0.038 * S, 0.006 * S, 0.02 * S]],
        [0.008 * S, 0.013 * S, 0.015 * S, 0.013 * S, 0.008 * S], 10, 6
    );
    jawPivot.add(makeMesh('puffer_lower_lip', lowerLipGeo, matLip));
    lowerLipGeo.dispose();

    const lowerBeakGeo = makeRoundedBox(0.038 * S, 0.014 * S, 0.022 * S, 0.005 * S, 2, 2.2);
    const lowerBeak = makeMesh('puffer_lower_beak', lowerBeakGeo, matBeak);
    lowerBeak.position.set(0, 0.002 * S, L.headLen * 0.19);
    jawPivot.add(lowerBeak);
    lowerBeakGeo.dispose();

    buildCreatureFin('puffer_dorsal_fin', torsoSpec, matFin, {
        scale: S, placement: 'dorsal', zStart: -L.halfL * 0.12, zEnd: -L.halfL * 0.62,
        finSpan: L.finSpan * 0.58, sweepBack: 0.09 * S, thickness: 0.014 * S, rayCount: 4, rayMat: matSpot, parent: bodyPivot
    });

    const analPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.42, Math.PI, -0.020 * S);
    const analGeo = makeLoftSurface(
        [[0, 0, 0], [0, -L.finSpan * 0.26, -0.045 * S], [0, -L.finSpan * 0.44, -0.085 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.014 * S, chord: 0.105 * S },
            { t: 0.55, profile: 'airfoil', thickness: 0.010 * S, chord: 0.092 * S },
            { t: 1, profile: 'airfoil', thickness: 0.005 * S, chord: 0.042 * S }
        ],
        { tubularSeg: 8, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const analFin = makeMesh('puffer_anal_fin', analGeo, matFin);
    analFin.position.set(analPt[0], analPt[1], analPt[2]);
    bodyPivot.add(analFin);
    analGeo.dispose();

    const finCollarGeo = makeLatheProfile([[0, 0], [0.036 * S, 0.008 * S], [0.026 * S, 0.028 * S], [0, 0.032 * S]], 8);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.22, sgn * (96 * Math.PI / 180), -0.024 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-35, 35], z: [-28, 28] }
        }));
        const collar = makeMesh(`puffer_fin_collar_${side}`, finCollarGeo, matBody);
        collar.rotation.z = -sgn * Math.PI * 0.5;
        finPivot.add(collar);
        buildCreatureFin(`puffer_pectoral_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.095 * S, zEnd: -0.095 * S,
            finSpan: L.finSpan, sweepBack: 0.09 * S, thickness: 0.014 * S, rayCount: 5, rayMat: matBody, parent: finPivot
        });
    }
    finCollarGeo.dispose();

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'puffer_tail',
        length: L.tailLen, rMid: 0.058 * S, rTip: 0.028 * S, boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] } });
    }
    buildCreatureFin('puffer_caudal_fluke', null, matFin, {
        scale: S, placement: 'caudal', zStart: 0.11 * S, zEnd: -0.11 * S,
        finSpan: L.finSpan * 0.86, sweepBack: 0.14 * S, thickness: 0.015 * S, embed: 0.028 * S, rayCount: 5, rayMat: matSpot, parent: tailRes.tipBone
    });

    const upVec = new THREE.Vector3(0, 1, 0);
    const nVec = new THREE.Vector3();
    const qAlign = new THREE.Quaternion();
    const qJitter = new THREE.Quaternion();
    const eJitter = new THREE.Euler();

    if (spineStyle === 'smooth_tucked') {
        const nubGeo = makeLatheProfile([[0, 0], [0.012 * S, 0.005 * S], [0.008 * S, 0.016 * S], [0, 0.022 * S]], 6);
        const nubSpecs = [
            [0.35, 22], [0.35, -22], [0.02, 34], [0.02, -34],
            [-0.28, 28], [-0.28, -28], [0.10, 150], [0.10, -150]
        ];
        for (const [idx, [zFrac, angDeg]] of nubSpecs.entries()) {
            const fr = torsoSpec.evalSurfaceFrameAt(L.halfL * zFrac, angDeg * Math.PI / 180, -0.008 * S);
            const nub = makeMesh(`puffer_nub_${idx + 1}`, nubGeo, matSpine);
            nub.position.set(fr.pos[0], fr.pos[1], fr.pos[2]);
            nVec.set(fr.normal[0], fr.normal[1], fr.normal[2]).normalize();
            qAlign.setFromUnitVectors(upVec, nVec);
            nub.quaternion.copy(qAlign);
            bodyPivot.add(nub);
        }
        nubGeo.dispose();
    } else {
        const spineGeo = makeLatheProfile([
            [0, 0], [L.rSpineBase, 0.008 * S], [L.rSpineBase * 0.62, L.spineLen * 0.45],
            [L.rSpineBase * 0.22, L.spineLen * 0.82], [0, L.spineLen]
        ], 6);
        const ringDefs = [
            { zFrac: 0.44, angles: [0, 42, -42, 138, -138, 180] },
            { zFrac: 0.16, angles: [24, -24, 62, -62, 132, -132, 162, -162] },
            { zFrac: -0.14, angles: [32, -32, 74, -74, 118, -118, 156, -156] },
            { zFrac: -0.44, angles: [40, -40, 86, -86, 134, -134] }
        ];
        let sIdx = 0;
        for (const ring of ringDefs) {
            for (const angDeg of ring.angles) {
                sIdx += 1;
                const fr = torsoSpec.evalSurfaceFrameAt(L.halfL * ring.zFrac, angDeg * Math.PI / 180, -0.014 * S);
                const sp = makeMesh(`puffer_spine_${sIdx}`, spineGeo, matSpine);
                sp.position.set(fr.pos[0], fr.pos[1], fr.pos[2]);
                nVec.set(fr.normal[0], fr.normal[1], fr.normal[2]).normalize();
                qAlign.setFromUnitVectors(upVec, nVec);
                eJitter.set((rand() - 0.5) * 0.08, 0, (rand() - 0.5) * 0.08);
                qJitter.setFromEuler(eJitter);
                sp.quaternion.copy(qAlign).multiply(qJitter);
                bodyPivot.add(sp);
            }
        }
        spineGeo.dispose();

        if (spineStyle === 'crowned_spines') {
            const crownGeo = makeLatheProfile([
                [0, 0], [L.rSpineBase * 1.45, 0.010 * S], [L.rSpineBase * 0.88, L.spineLen * 0.58],
                [L.rSpineBase * 0.30, L.spineLen * 1.15], [0, L.spineLen * 1.48]
            ], 6);
            for (const [idx, zFrac] of [0.54, 0.34, 0.14, -0.06, -0.26].entries()) {
                const fr = torsoSpec.evalSurfaceFrameAt(L.halfL * zFrac, 0, -0.016 * S);
                const cr = makeMesh(`puffer_crown_spine_${idx + 1}`, crownGeo, idx % 2 === 0 ? matSpine : matGlow);
                cr.position.set(fr.pos[0], fr.pos[1], fr.pos[2]);
                nVec.set(fr.normal[0], fr.normal[1], fr.normal[2]).normalize();
                qAlign.setFromUnitVectors(upVec, nVec);
                cr.quaternion.copy(qAlign);
                cr.rotateX(-0.22);
                bodyPivot.add(cr);
            }
            crownGeo.dispose();
        }
    }

    const pearlGeo = makeSmoothBlob(L.rPearl, { wSeg: 6, hSeg: 6, amp: 0.03, scaleX: 0.85, scaleY: 0.85, scaleZ: 1.15, seed: 7 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, zFrac] of [0.28, -0.02, -0.32].entries()) {
            const pt = torsoSpec.evalSurfaceAt(L.halfL * zFrac, sgn * (72 * Math.PI / 180), -0.005 * S);
            const pearl = makeMesh(`puffer_glow_dot_${tag}_${idx + 1}`, pearlGeo, matGlow, false);
            pearl.position.set(pt[0], pt[1], pt[2]);
            bodyPivot.add(pearl);
        }
    }
    pearlGeo.dispose();

    const hitchFr = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.22, 50 * Math.PI / 180, -0.012 * S);
    const hitchGroup = new THREE.Group();
    hitchGroup.name = 'puffer_reef_hitchhiker';
    hitchGroup.position.set(hitchFr.pos[0], hitchFr.pos[1], hitchFr.pos[2]);
    nVec.set(hitchFr.normal[0], hitchFr.normal[1], hitchFr.normal[2]).normalize();
    qAlign.setFromUnitVectors(upVec, nVec);
    hitchGroup.quaternion.copy(qAlign);
    const barnGeo = makeLatheProfile([[0, 0], [L.rBarnacle, 0.004 * S], [L.rBarnacle * 0.72, 0.022 * S], [L.rBarnacle * 0.45, 0.026 * S], [0, 0.018 * S]], 7);
    const barn1 = makeMesh('puffer_barnacle_main', barnGeo, matBarnacle);
    hitchGroup.add(barn1);
    const barn2 = makeMesh('puffer_barnacle_side', barnGeo, matBarnacle);
    barn2.position.set(0.024 * S, -0.004 * S, 0.014 * S);
    barn2.scale.setScalar(0.68);
    hitchGroup.add(barn2);
    barnGeo.dispose();
    const coralGeo = makeTaperedTube([[0, 0.006 * S, -0.014 * S], [0.006 * S, 0.032 * S, -0.022 * S], [-0.004 * S, 0.056 * S, -0.028 * S]], [0.009 * S, 0.007 * S, 0.004 * S], 6, 6);
    hitchGroup.add(makeMesh('puffer_coral_sprig', coralGeo, matCoral));
    coralGeo.dispose();
    bodyPivot.add(hitchGroup);

    addSocket('head_top', headPivot, [0, L.headH * 0.50, L.headLen * 0.14], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.012 * S, L.headLen * 0.24], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(bodyPivot, { name: 'col_puffer_body', type: 'sphere', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(tailRes.tailPivot, { name: 'col_puffer_tail', type: 'capsule', axis: 'z', parentNode: tailRes.tailPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: { tailLength: Number(L.tailLen.toFixed(4)) }
    });
}