// Asset: clownfish | Pack: underwater | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Reef Clownfish (Amphiprion ocellaris) with 3-band saddle stripes, double dorsal fin, and skinned propulsion tail.

export const meta = {
    id: 'clownfish',
    name: 'Reef Clownfish',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 0.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'reef_companion'],
    sceneTags: ['aquatic', 'clownfish', 'fish', 'underwater', 'coral_reef', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ocellaris_orange', options: ['ocellaris_orange', 'midnight_black', 'sunburst_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.82, min: 0.68, max: 0.98, step: 0.06 },
        finSpan: { type: 'number', group: 'proportion', default: 0.30, min: 0.22, max: 0.40, step: 0.04 },
        hasCoralCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ocellaris Clownfish', values: { colorway: 'ocellaris_orange', accentColor: '', bodyLength: 0.82, finSpan: 0.30, hasCoralCrown: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Reef Fry', values: { colorway: 'ocellaris_orange', accentColor: '', bodyLength: 0.68, finSpan: 0.22, hasCoralCrown: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Elder Sunburst', values: { colorway: 'sunburst_gold', accentColor: '', bodyLength: 0.98, finSpan: 0.40, hasCoralCrown: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Bioluminescent Reef', values: { colorway: 'midnight_black', accentColor: '#00E5FF', bodyLength: 0.84, finSpan: 0.32, hasCoralCrown: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Anemone Dart', values: { colorway: 'sunburst_gold', accentColor: '#FF3B6B', bodyLength: 0.90, finSpan: 0.36, hasCoralCrown: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['sea_anemone_cluster', 'blue_tang_fish', 'coral_reef_arch', 'sea_turtle_companion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildStylizedEye, buildCreatureFin, buildCreatureTail,
        makeTaperedTube, makeCurvedPatch, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ocellaris_orange', 'midnight_black', 'sunburst_gold'], 'ocellaris_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.68, 0.98, 0.82);
    const finSpan = clamp(options.finSpan, 0.22, 0.40, 0.30);
    const hasCoralCrown = options.hasCoralCrown !== undefined ? Boolean(options.hasCoralCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, finSpan, hasCoralCrown, nightMode, scale: S });

    const PALETTES = {
        ocellaris_orange: { body: '#F26419', belly: '#FFAA64', stripe: '#FFF6E5', trim: '#1F242B', fin: '#FF7B29', coral: '#D95D7A', glow: '#00E5FF', iris: '#FF9E2C' },
        midnight_black: { body: '#262C36', belly: '#434C59', stripe: '#F4F8FC', trim: '#12161C', fin: '#3A4352', coral: '#6E5AA6', glow: '#00E5FF', iris: '#00E5FF' },
        sunburst_gold: { body: '#F2A922', belly: '#FFE08A', stripe: '#FFFDF7', trim: '#2E2318', fin: '#F7C244', coral: '#E86A58', glow: '#FF3B6B', iris: '#FF5E3A' }
    };
    const pal = PALETTES[colorway] || PALETTES.ocellaris_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.165 * S,
        chestRy: 0.225 * S,
        headLen: 0.31 * S,
        finSpan: finSpan * S,
        tailLen: 0.36 * S,
        rEye: 0.044 * S,
        rTrim: 0.0055 * S,
        rPearl: 0.016 * S
    });

    const matBody = makeMat('mat_clown_body', 'organic_skin', { color: pal.body, roughness: 0.38, metalness: 0.04, microKind: 'scales' });
    const matBelly = makeMat('mat_clown_belly', 'organic_skin', { color: pal.belly, roughness: 0.44, metalness: 0.02 });
    const matStripe = makeMat('mat_clown_stripe', 'primary_surface', { color: pal.stripe, roughness: 0.42, metalness: 0.02 });
    const matTrim = makeMat('mat_clown_trim', 'secondary_trim', { color: pal.trim, roughness: 0.56, metalness: 0.04 });
    const matFin = makeMat('mat_clown_fin', 'cloth_accent', { color: pal.fin, roughness: 0.48, metalness: 0.04 });
    const matCoral = makeMat('mat_clown_coral', 'stone_mineral', { color: pal.coral, roughness: 0.84, metalness: 0.02, microKind: 'stone' });
    const matOral = makeMat('mat_clown_oral', 'organic_skin', { color: '#7D2E3A', roughness: 0.62, metalness: 0.02 });
    const matBlush = makeMat('mat_clown_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.46, metalness: 0.02 });
    const matGlow = makeMat('mat_clown_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ocellaris_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_clown_body) matByName.mat_clown_body.color.set(p.body);
        if (matByName.mat_clown_belly) matByName.mat_clown_belly.color.set(p.belly);
        if (matByName.mat_clown_stripe) matByName.mat_clown_stripe.color.set(p.stripe);
        if (matByName.mat_clown_trim) matByName.mat_clown_trim.color.set(p.trim);
        if (matByName.mat_clown_fin) matByName.mat_clown_fin.color.set(p.fin);
        if (matByName.mat_clown_coral) matByName.mat_clown_coral.color.set(p.coral);
        if (matByName.mat_clown_glow) {
            matByName.mat_clown_glow.color.set(g);
            setDayEmissive(matByName.mat_clown_glow, g, 0.32);
            setNightEmissive(matByName.mat_clown_glow, g, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.84, 0.56, 0.018 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.10, bellyFlat: 0.04
    });
    const torsoMesh = markNamedPart(makeMesh('clownfish_torso', torsoSpec.makeTorsoGeo(), matBody));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.18, L.len * 0.52, 0.008 * S, 1 / (sMid.rx * 1.02), 0, { oval: 0.86 });
    const bellyMesh = makeMesh('clownfish_belly', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.003 * S, 0.01 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    const addTorsoBand = (prefix, zCenter, rBand, fwdBulge, aspectZ) => {
        const segs = 24;
        const ptsWhite = [];
        const ptsFront = [];
        const ptsBack = [];
        const zDelta = rBand * aspectZ + L.rTrim * 0.82;
        const zMin = -L.halfL * 0.86;
        const zMax = L.halfL * 0.86;
        for (let i = 0; i < segs; i++) {
            const ang = (i / segs) * Math.PI * 2;
            const zBase = zCenter + fwdBulge * Math.pow(Math.sin(ang), 2);
            const zW = clamp(zBase, zMin, zMax, zCenter);
            const zF = clamp(zBase + zDelta, zMin, zMax, zCenter);
            const zB = clamp(zBase - zDelta, zMin, zMax, zCenter);
            ptsWhite.push(torsoSpec.evalSurfaceAt(zW, ang, 0.004 * S));
            ptsFront.push(torsoSpec.evalSurfaceAt(zF, ang, 0.003 * S));
            ptsBack.push(torsoSpec.evalSurfaceAt(zB, ang, 0.003 * S));
        }
        const geoW = makeTaperedTube(ptsWhite, rBand, segs, 8, { closed: true, profile: 'ribbon', aspect: aspectZ, normalHint: [0, 0, 1] });
        bodyPivot.add(markNamedPart(makeMesh(`${prefix}_white`, geoW, matStripe)));
        geoW.dispose();

        const geoF = makeTaperedTube(ptsFront, L.rTrim, segs, 6, { closed: true, profile: 'round' });
        bodyPivot.add(makeMesh(`${prefix}_trim_f`, geoF, matTrim));
        geoF.dispose();

        const geoB = makeTaperedTube(ptsBack, L.rTrim, segs, 6, { closed: true, profile: 'round' });
        bodyPivot.add(makeMesh(`${prefix}_trim_b`, geoB, matTrim));
        geoB.dispose();
    };

    addTorsoBand('clownfish_band_head', L.halfL * 0.56, 0.010 * S, 0.012 * S, 2.1);
    addTorsoBand('clownfish_band_mid', 0.02 * S, 0.012 * S, 0.034 * S, 2.4);
    addTorsoBand('clownfish_band_tail', -L.halfL * 0.62, 0.009 * S, 0.0, 2.0);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gillPt = torsoSpec.evalSurfaceAt(L.halfL * 0.64, sgn * (96 * Math.PI / 180), 0.004 * S);
        const gillGeo = makeTaperedTube(
            [[0, 0.068 * S, 0.014 * S], [sgn * 0.010 * S, 0, -0.004 * S], [0, -0.068 * S, 0.014 * S]],
            [0.008 * S, 0.013 * S, 0.008 * S], 8, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
        );
        const gill = makeMesh(`clownfish_gill_${tag}`, gillGeo, matBody);
        gill.position.set(gillPt[0], gillPt[1], gillPt[2]);
        bodyPivot.add(gill);
        gillGeo.dispose();

        for (let d = 0; d < 2; d++) {
            const dotZ = (0.12 - d * 0.24) * S;
            const dotPt = torsoSpec.evalSurfaceAt(dotZ, sgn * (72 * Math.PI / 180), 0.002 * S);
            const dotMesh = makeMesh(`clownfish_bio_dot_${tag}_${d}`, new THREE.SphereGeometry(0.0085 * S, 8, 6), matGlow, false);
            dotMesh.position.set(dotPt[0], dotPt[1], dotPt[2]);
            bodyPivot.add(dotMesh);
        }
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.012 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));
    const headSpec = {
        stylizedPet: true,
        headProfile: 'default',
        headLen: L.headLen,
        craniumW: L.chestRx * 1.88,
        craniumH: L.chestRy * 1.64,
        snoutW: L.chestRx * 1.15,
        snoutH: L.chestRy * 0.94,
        snoutDrop: 0.015 * S,
        cheekFullness: 0.14,
        faceFlatten: 0.18
    };
    const headMesh = markNamedPart(makeMesh('clownfish_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeRes = buildStylizedEye(`clownfish_eye_${side}`, {
            radius: L.rEye,
            irisColor: pal.iris,
            scleraColor: '#FFFDF7',
            pupilShape: 'round',
            highlightStyle: 'anime_dual',
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.body,
            skinMat: matBody
        });
        const eyePt = evalCreatureHeadPoint(headSpec, 0.56, sgn * 64, -0.003 * S);
        eyeRes.group.position.set(eyePt[0], eyePt[1] + 0.016 * S, eyePt[2]);
        eyeRes.group.rotation.set(-0.06, sgn * 1.02, 0);
        headPivot.add(eyeRes.group);

        const blushPt = evalCreatureHeadPoint(headSpec, 0.62, sgn * 72, 0.001 * S);
        const blushGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.55, scaleY: 0.72, scaleZ: 1.1 });
        const blushMesh = makeMesh(`clownfish_blush_${side}`, blushGeo, matBlush, false);
        blushMesh.position.set(blushPt[0], blushPt[1] - 0.036 * S, blushPt[2] + 0.006 * S);
        headPivot.add(blushMesh);
        blushGeo.dispose();
    }

    const upperLipGeo = makeTaperedTube(
        [[-0.046 * S, -0.018 * S, L.headLen * 0.62], [0, -0.008 * S, L.headLen * 0.77], [0.046 * S, -0.018 * S, L.headLen * 0.62]],
        [0.010 * S, 0.016 * S, 0.010 * S], 10, 8, { profile: 'round' }
    );
    headPivot.add(makeMesh('clownfish_upper_lip', upperLipGeo, matBody));
    upperLipGeo.dispose();

    const oralMesh = makeMesh('clownfish_oral_cavity', new THREE.SphereGeometry(0.034 * S, 10, 8), matOral, false);
    oralMesh.scale.set(1.15, 0.75, 0.85);
    oralMesh.position.set(0, -0.030 * S, L.headLen * 0.62);
    headPivot.add(oralMesh);

    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', headPivot, [0, -0.036 * S, L.headLen * 0.44], {
        role: 'jaw_open', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    const lowerLipGeo = makeTaperedTube(
        [[-0.042 * S, 0.006 * S, L.headLen * 0.16], [0, -0.008 * S, L.headLen * 0.30], [0.042 * S, 0.006 * S, L.headLen * 0.16]],
        [0.010 * S, 0.015 * S, 0.010 * S], 10, 8, { profile: 'round' }
    );
    jawPivot.add(makeMesh('clownfish_lower_lip', lowerLipGeo, matBelly));
    lowerLipGeo.dispose();

    if (hasCoralCrown) {
        const cupPt = evalCreatureHeadPoint(headSpec, 0.28, 22, -0.012 * S);
        const cupGeo = makeLatheProfile(
            [[0, 0], [0.028 * S, 0.004 * S], [0.042 * S, 0.024 * S], [0.034 * S, 0.036 * S], [0, 0.032 * S]], 12
        );
        const cupMesh = markNamedPart(makeMesh('clownfish_anemone_cup', cupGeo, matCoral));
        cupMesh.position.set(cupPt[0], cupPt[1], cupPt[2]);
        cupMesh.rotation.set(-0.18, 0.15, -0.22);
        headPivot.add(cupMesh);
        cupGeo.dispose();

        const tentacleDirs = [
            [-0.018, 0.088, -0.012],
            [0.022, 0.098, 0.010],
            [0.004, 0.076, 0.036],
            [0.032, 0.072, -0.026]
        ];
        for (const [idx, [tx, ty, tz]] of tentacleDirs.entries()) {
            const tGeo = makeTaperedTube(
                [[0, 0.018 * S, 0], [tx * 0.55 * S, ty * 0.58 * S, tz * 0.55 * S], [tx * S, ty * S, tz * S]],
                [0.011 * S, 0.009 * S, 0.006 * S], 8, 6, { profile: 'round' }
            );
            cupMesh.add(makeMesh(`clownfish_anemone_polyp_${idx}`, tGeo, matCoral));
            tGeo.dispose();

            const tipMesh = makeMesh(`clownfish_anemone_tip_${idx}`, new THREE.SphereGeometry(0.011 * S, 8, 6), matGlow, false);
            tipMesh.position.set(tx * S, ty * S, tz * S);
            cupMesh.add(tipMesh);
        }

        const flankPearlPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.18, -(58 * Math.PI / 180), 0.004 * S);
        const flankPearl = makeMesh('clownfish_flank_pearl', new THREE.SphereGeometry(L.rPearl, 10, 8), matGlow, false);
        flankPearl.position.set(flankPearlPt[0], flankPearlPt[1], flankPearlPt[2]);
        bodyPivot.add(flankPearl);
    } else {
        const browPt = evalCreatureHeadPoint(headSpec, 0.34, 28, -0.004 * S);
        const browSpot = makeMesh('clownfish_brow_freckle', new THREE.SphereGeometry(0.015 * S, 8, 6), matStripe, false);
        browSpot.scale.set(1.2, 0.7, 1.0);
        browSpot.position.set(browPt[0], browPt[1], browPt[2]);
        headPivot.add(browSpot);
    }

    buildCreatureFin('clownfish_dorsal_front', torsoSpec, matFin, {
        scale: S, placement: 'dorsal', zStart: L.halfL * 0.34, zEnd: -L.halfL * 0.04,
        finSpan: L.finSpan * 0.72, sweepBack: 0.07 * S, rayCount: 5, rayMat: matTrim, parent: bodyPivot
    });
    buildCreatureFin('clownfish_dorsal_rear', torsoSpec, matFin, {
        scale: S, placement: 'dorsal', zStart: -L.halfL * 0.12, zEnd: -L.halfL * 0.62,
        finSpan: L.finSpan * 0.54, sweepBack: 0.09 * S, rayCount: 4, rayMat: matTrim, parent: bodyPivot
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.34, sgn * (108 * Math.PI / 180), -0.016 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-32, 32], z: [-28, 28] }
        }));
        const sideSpan = side === 'l' ? L.finSpan * 0.96 : L.finSpan * 0.88;
        buildCreatureFin(`clownfish_pectoral_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.072 * S, zEnd: -0.072 * S,
            finSpan: sideSpan, sweepBack: 0.09 * S, rayCount: 4, rayMat: matTrim, parent: finPivot
        });
        const rimGeo = makeTaperedTube(
            [[sgn * sideSpan * 0.55, 0.008 * S, 0.045 * S], [sgn * sideSpan * 0.96, 0, -0.035 * S], [sgn * sideSpan * 0.52, -0.008 * S, -0.095 * S]],
            [0.0045 * S, 0.0065 * S, 0.0045 * S], 10, 6, { profile: 'round' }
        );
        finPivot.add(makeMesh(`clownfish_pectoral_rim_${side}`, rimGeo, matTrim));
        rimGeo.dispose();

        const pelvPt = torsoSpec.evalSurfaceAt(L.halfL * 0.12, sgn * (148 * Math.PI / 180), -0.016 * S);
        const pelvPts = [[0, 0], [0.055 * S, -0.015 * S], [0.035 * S, -0.088 * S], [-0.038 * S, -0.075 * S], [-0.045 * S, -0.012 * S]];
        const pelvGeo = makeBeveledExtrude(pelvPts, 0.012 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.014 * S });
        const pelvMesh = makeMesh(`clownfish_pelvic_${side}`, pelvGeo, matFin);
        pelvMesh.position.set(pelvPt[0], pelvPt[1], pelvPt[2]);
        pelvMesh.rotation.set(0.28, sgn * 0.22, sgn * 0.42);
        bodyPivot.add(pelvMesh);
        pelvGeo.dispose();
    }

    const analPt = torsoSpec.evalAtZ(-L.halfL * 0.36);
    const analPts = [[0.068 * S, 0.018 * S], [0.045 * S, -0.064 * S], [-0.048 * S, -0.072 * S], [-0.078 * S, -0.020 * S], [-0.062 * S, 0.018 * S]];
    const analGeo = makeBeveledExtrude(analPts, 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.016 * S });
    const analMesh = makeMesh('clownfish_anal_fin', analGeo, matFin);
    analMesh.position.set(0, analPt.botY + 0.008 * S, -L.halfL * 0.36);
    bodyPivot.add(analMesh);
    analGeo.dispose();

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'clownfish_tail',
        length: L.tailLen, rMid: 0.058 * S, rTip: 0.028 * S, boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] } });
    }
    buildCreatureFin('clownfish_caudal_fluke', null, matFin, {
        scale: S, placement: 'caudal', zStart: 0.085 * S, zEnd: -0.085 * S,
        finSpan: L.finSpan * 0.88, sweepBack: 0.16 * S, embed: 0.022 * S,
        rayCount: 5, rayMat: matTrim, parent: tailRes.tipBone
    });
    const caudalRimGeo = makeTaperedTube(
        [[0, L.finSpan * 0.42, -0.14 * S], [0, 0, -0.19 * S], [0, -L.finSpan * 0.42, -0.14 * S]],
        [0.005 * S, 0.007 * S, 0.005 * S], 10, 6, { profile: 'round' }
    );
    tailRes.tipBone.add(makeMesh('clownfish_caudal_rim', caudalRimGeo, matTrim));
    caudalRimGeo.dispose();

    addSocket('head_top', headPivot, [0, L.chestRy * 0.82, L.headLen * 0.22], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, L.headLen * 0.32], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_clownfish_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });
    addCollider({ name: 'col_clownfish_head', type: 'sphere', parentNode: headPivot, center: [0, 0, L.headLen * 0.35], radius: L.chestRy * 0.72, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: { tailLength: Number(L.tailLen.toFixed(4)) }
    });
}