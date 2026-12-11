// Asset: dolphin | Pack: underwater | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'dolphin',
    name: 'Bottlenose Dolphin',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'sonar_echolocation'],
    sceneTags: ['aquatic', 'dolphin', 'cetacean', 'marine', 'underwater', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ocean_bottlenose', options: ['ocean_bottlenose', 'pink_river', 'orca_tuxedo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.38, min: 1.18, max: 1.62, step: 0.11 },
        finSpan: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.56, step: 0.06 },
        gearStyle: { type: 'select', group: 'structure', default: 'reef_bandana', options: ['reef_bandana', 'sonar_harness', 'wild_natural'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Reef Bottlenose', values: { colorway: 'ocean_bottlenose', accentColor: '', bodyLength: 1.38, finSpan: 0.42, gearStyle: 'reef_bandana', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'River Calf', values: { colorway: 'pink_river', accentColor: '', bodyLength: 1.18, finSpan: 0.32, gearStyle: 'wild_natural', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deep Sonar Orca', values: { colorway: 'orca_tuxedo', accentColor: '', bodyLength: 1.62, finSpan: 0.56, gearStyle: 'sonar_harness', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Sonar Patrol', values: { colorway: 'ocean_bottlenose', accentColor: '#00E5FF', bodyLength: 1.40, finSpan: 0.44, gearStyle: 'sonar_harness', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Coral Lagoon Guide', values: { colorway: 'pink_river', accentColor: '#FF9E2C', bodyLength: 1.50, finSpan: 0.48, gearStyle: 'reef_bandana', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['sea_turtle', 'manta_ray', 'coral_reef_arch', 'clownfish_buddy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeFaceted,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeConformedSaddlePad,
        buildStylizedEye, buildCreatureFin, buildCreatureTail,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ocean_bottlenose', 'pink_river', 'orca_tuxedo'], 'ocean_bottlenose');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.18, 1.62, 1.38);
    const finSpan = clamp(options.finSpan, 0.32, 0.56, 0.42);
    const gearStyle = pick(options.gearStyle, ['reef_bandana', 'sonar_harness', 'wild_natural'], 'reef_bandana');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, finSpan, gearStyle, nightMode, scale: S });

    const PALETTES = {
        ocean_bottlenose: { body: '#4D7EA8', belly: '#E6F1F8', fin: '#365F85', cloth: '#E05A47', glow: '#00E5FF', iris: '#1E4E79' },
        pink_river: { body: '#E89EB0', belly: '#FFF2EE', fin: '#CC788E', cloth: '#2E8B7D', glow: '#FF9E2C', iris: '#6E3552' },
        orca_tuxedo: { body: '#27303C', belly: '#F4F7FA', fin: '#1B222B', cloth: '#D98A2B', glow: '#00E5FF', iris: '#2B5E8A' }
    };
    const pal = PALETTES[colorway] || PALETTES.ocean_bottlenose;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.22 * S,
        chestRy: 0.24 * S,
        headLen: 0.48 * S,
        finSpan: finSpan * S,
        tailLen: 0.66 * S,
        flukeSpan: finSpan * 0.78 * S,
        rEye: 0.036 * S
    });

    const matBody = makeMat('mat_dolphin_body', 'organic_skin', { color: pal.body, roughness: 0.34, metalness: 0.04, aoMode: 'warm' });
    const matBelly = makeMat('mat_dolphin_belly', 'organic_skin', { color: pal.belly, roughness: 0.44, metalness: 0.02, aoMode: 'warm' });
    const matFin = makeMat('mat_dolphin_fin', 'secondary_trim', { color: pal.fin, roughness: 0.38, metalness: 0.05 });
    const matDark = makeMat('mat_dolphin_dark', 'secondary_trim', { color: '#1A2430', roughness: 0.72, metalness: 0.02 });
    const matBlush = makeMat('mat_dolphin_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.02 });
    const matCloth = makeMat('mat_dolphin_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_dolphin_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86 });
    const matLeather = makeMat('mat_dolphin_strap', 'secondary_trim', { color: '#5A3A22', roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matGlow = makeMat('mat_dolphin_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ocean_bottlenose;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dolphin_body) matByName.mat_dolphin_body.color.set(p.body);
        if (matByName.mat_dolphin_belly) matByName.mat_dolphin_belly.color.set(p.belly);
        if (matByName.mat_dolphin_fin) matByName.mat_dolphin_fin.color.set(p.fin);
        if (matByName.mat_dolphin_cloth) matByName.mat_dolphin_cloth.color.set(p.cloth);
        if (matByName.mat_dolphin_glow) {
            matByName.mat_dolphin_glow.color.set(g);
            setDayEmissive(matByName.mat_dolphin_glow, g, 0.35);
            setNightEmissive(matByName.mat_dolphin_glow, g, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-30, 30], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.78, 0.56, 0.032 * S, {
        dorsalRidge: 0.06, sternalKeel: 0.08, bellyFlat: 0.14
    });
    const torsoMesh = markNamedPart(makeMesh('dolphin_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matBody));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.len * 0.64, 0.010 * S, 1 / (sMid.rx * 1.06), 0, { oval: 0.88, segX: 12, segY: 12 });
    const bellyMesh = makeMesh('dolphin_belly_patch', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.03 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const flankPts = [
            torsoSpec.evalSurfaceAt(L.halfL * 0.62, sgn * (96 * Math.PI / 180), 0.003 * S),
            torsoSpec.evalSurfaceAt(L.halfL * 0.22, sgn * (104 * Math.PI / 180), 0.003 * S),
            torsoSpec.evalSurfaceAt(-L.halfL * 0.18, sgn * (94 * Math.PI / 180), 0.003 * S),
            torsoSpec.evalSurfaceAt(-L.halfL * 0.56, sgn * (86 * Math.PI / 180), 0.002 * S)
        ];
        const stripeGeo = makeTaperedTube(flankPts, [0.016 * S, 0.026 * S, 0.022 * S, 0.010 * S], 12, 6, {
            profile: 'd_trim', normalHint: [sgn, 0, 0]
        });
        bodyPivot.add(makeMesh(`dolphin_flank_stripe_${tag}`, stripeGeo, matBelly));
        stripeGeo.dispose();
    }

    const dorsalKeelPts = [
        torsoSpec.evalSurfaceAt(-L.halfL * 0.18, 0, -0.004 * S),
        torsoSpec.evalSurfaceAt(-L.halfL * 0.44, 0, -0.003 * S),
        torsoSpec.evalSurfaceAt(-L.halfL * 0.72, 0, -0.004 * S)
    ];
    const dorsalKeelGeo = makeTaperedTube(dorsalKeelPts, [0.020 * S, 0.016 * S, 0.011 * S], 10, 6, {
        profile: 'd_trim', normalHint: [0, 1, 0]
    });
    bodyPivot.add(makeMesh('dolphin_dorsal_keel', dorsalKeelGeo, matFin));
    dorsalKeelGeo.dispose();

    const ventralKeelPts = [
        torsoSpec.evalSurfaceAt(-L.halfL * 0.28, Math.PI, -0.004 * S),
        torsoSpec.evalSurfaceAt(-L.halfL * 0.52, Math.PI, -0.003 * S),
        torsoSpec.evalSurfaceAt(-L.halfL * 0.74, Math.PI, -0.004 * S)
    ];
    const ventralKeelGeo = makeTaperedTube(ventralKeelPts, [0.016 * S, 0.014 * S, 0.010 * S], 8, 6, {
        profile: 'd_trim', normalHint: [0, -1, 0]
    });
    bodyPivot.add(makeMesh('dolphin_ventral_keel', ventralKeelGeo, matBelly));
    ventralKeelGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.022 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-28, 28], z: [-15, 15] }
    }));

    const headSpec = {
        headProfile: 'default',
        headLen: L.headLen,
        craniumW: 0.30 * S,
        craniumH: 0.27 * S,
        snoutW: 0.13 * S,
        snoutH: 0.095 * S,
        snoutDrop: -0.015 * S,
        browRidge: 0.02,
        cheekFullness: 0.24,
        tubularSeg: 14,
        radialSeg: 14
    };
    const headMesh = markNamedPart(makeMesh('dolphin_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const melonGeo = makeSmoothBlob(0.125 * S, { wSeg: 12, hSeg: 10, amp: 0.02, scaleX: 1.06, scaleY: 0.96, scaleZ: 1.18, seed: 11 });
    const melonMesh = makeMesh('dolphin_melon_dome', melonGeo, matBody);
    melonMesh.position.set(0, 0.055 * S, 0.09 * S);
    headPivot.add(melonMesh);
    melonGeo.dispose();

    const rostrumGeo = makeLoftSurface(
        [[0, -0.010 * S, 0.18 * S], [0, -0.018 * S, 0.31 * S], [0, -0.016 * S, 0.43 * S]],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.072 * S, scaleY: 0.046 * S },
            { t: 0.55, profile: 'd_trim', scaleX: 0.056 * S, scaleY: 0.036 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.028 * S, scaleY: 0.020 * S }
        ],
        { tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    );
    headPivot.add(makeMesh('dolphin_rostrum_upper', rostrumGeo, matBody));
    rostrumGeo.dispose();

    const blowRingGeo = makeTaperedTube(
        [[-0.024 * S, 0.146 * S, 0.03 * S], [0, 0.152 * S, 0.05 * S], [0.024 * S, 0.146 * S, 0.03 * S]],
        [0.007 * S, 0.010 * S, 0.007 * S], 8, 6
    );
    headPivot.add(makeMesh('dolphin_blowhole_rim', blowRingGeo, matFin));
    blowRingGeo.dispose();

    const blowRecessGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.4, scaleY: 0.35, scaleZ: 0.85, seed: 3 });
    const blowRecess = makeMesh('dolphin_blowhole_recess', blowRecessGeo, matDark);
    blowRecess.position.set(0, 0.144 * S, 0.038 * S);
    headPivot.add(blowRecess);
    blowRecessGeo.dispose();

    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', headPivot, [0, -0.048 * S, 0.08 * S], {
        role: 'jaw_open', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    const jawGeo = makeLoftSurface(
        [[0, -0.008 * S, 0.0], [0, -0.010 * S, 0.16 * S], [0, -0.002 * S, 0.32 * S]],
        [
            { t: 0.0, profile: 'circle', scaleX: 0.072 * S, scaleY: 0.040 * S },
            { t: 0.55, profile: 'circle', scaleX: 0.048 * S, scaleY: 0.028 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.024 * S, scaleY: 0.016 * S }
        ],
        { tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    );
    jawPivot.add(markNamedPart(makeMesh('dolphin_lower_jaw', jawGeo, matBelly)));
    jawGeo.dispose();

    const oralGeo = makeRoundedBox(0.086 * S, 0.026 * S, 0.22 * S, 0.010 * S, 2);
    const oralMesh = makeMesh('dolphin_oral_cavity', oralGeo, matDark);
    oralMesh.position.set(0, 0.006 * S, 0.14 * S);
    jawPivot.add(oralMesh);
    oralGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeRes = buildStylizedEye(`dolphin_eye_${tag}`, {
            radius: L.rEye,
            irisColor: pal.iris,
            scleraColor: '#F5FAFF',
            pupilShape: 'round',
            highlightStyle: 'anime_dual',
            depthScale: 0.65,
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.body,
            skinMat: matBody
        });
        eyeRes.group.position.set(sgn * 0.126 * S, 0.012 * S, 0.145 * S);
        eyeRes.group.rotation.y = sgn * 1.18;
        headPivot.add(eyeRes.group);

        const blushGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 0.45, scaleY: 0.72, scaleZ: 1.25, seed: 7 });
        const blushMesh = makeMesh(`dolphin_blush_${tag}`, blushGeo, matBlush);
        blushMesh.position.set(sgn * 0.128 * S, -0.026 * S, 0.14 * S);
        headPivot.add(blushMesh);
        blushGeo.dispose();

        const smileGeo = makeTaperedTube(
            [[sgn * 0.028 * S, -0.028 * S, 0.40 * S], [sgn * 0.062 * S, -0.036 * S, 0.28 * S], [sgn * 0.098 * S, -0.020 * S, 0.17 * S]],
            [0.004 * S, 0.006 * S, 0.005 * S], 8, 6
        );
        headPivot.add(makeMesh(`dolphin_smile_${tag}`, smileGeo, matDark));
        smileGeo.dispose();
    }

    buildCreatureFin('dolphin_dorsal_fin', torsoSpec, matFin, {
        scale: S, placement: 'dorsal', zStart: 0.16 * S, zEnd: -0.22 * S,
        finSpan: L.finSpan * 0.74, sweepBack: 0.24 * S, thickness: 0.032 * S,
        rayCount: 0, parent: bodyPivot
    });
    const dorsalCollarPt = torsoSpec.evalSurfaceAt(-0.02 * S, 0, -0.010 * S);
    const dorsalCollarGeo = makeSmoothBlob(0.06 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 0.72, scaleY: 0.55, scaleZ: 2.35, seed: 19 });
    const dorsalCollar = makeMesh('dolphin_dorsal_collar', dorsalCollarGeo, matFin);
    dorsalCollar.position.set(dorsalCollarPt[0], dorsalCollarPt[1], dorsalCollarPt[2]);
    bodyPivot.add(dorsalCollar);
    dorsalCollarGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.36, sgn * (112 * Math.PI / 180), -0.022 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-28, 28], z: [-32, 24] }
        }));
        buildCreatureFin(`dolphin_pectoral_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.13 * S, zEnd: -0.11 * S,
            finSpan: L.finSpan, sweepBack: 0.22 * S, thickness: 0.026 * S,
            rayCount: 0, parent: finPivot
        });
        const fCollarGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.85, scaleY: 0.65, scaleZ: 1.55, seed: 23 });
        const fCollar = makeMesh(`dolphin_pectoral_collar_${side}`, fCollarGeo, matBody);
        fCollar.position.set(sgn * 0.02 * S, 0, 0);
        finPivot.add(fCollar);
        fCollarGeo.dispose();
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'dolphin_tail',
        length: L.tailLen, rMid: 0.088 * S, rTip: 0.038 * S, boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-35, 35], y: [-18, 18] } });
    }

    const flukeRoot = tailRes.caudalAnchorLocal || [0, 0, 0];
    const flukeHubGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.45, seed: 29 });
    const flukeHub = makeMesh('dolphin_fluke_hub', flukeHubGeo, matFin);
    flukeHub.position.set(flukeRoot[0], flukeRoot[1], flukeRoot[2] + 0.015 * S);
    tailRes.tipBone.add(flukeHub);
    flukeHubGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const flukePts = [
            [flukeRoot[0] + sgn * 0.012 * S, flukeRoot[1], flukeRoot[2] + 0.028 * S],
            [flukeRoot[0] + sgn * L.flukeSpan * 0.42, flukeRoot[1] - 0.008 * S, flukeRoot[2] - 0.065 * S],
            [flukeRoot[0] + sgn * L.flukeSpan * 0.80, flukeRoot[1] - 0.014 * S, flukeRoot[2] - 0.165 * S],
            [flukeRoot[0] + sgn * L.flukeSpan, flukeRoot[1] - 0.016 * S, flukeRoot[2] - 0.235 * S]
        ];
        const flukeGeo = makeLoftSurface(
            flukePts,
            [
                { t: 0.0, profile: 'airfoil', thickness: 0.032 * S, chord: 0.165 * S },
                { t: 0.4, profile: 'airfoil', thickness: 0.024 * S, chord: 0.140 * S },
                { t: 0.78, profile: 'airfoil', thickness: 0.015 * S, chord: 0.090 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.008 * S, chord: 0.032 * S }
            ],
            { tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        tailRes.tipBone.add(markNamedPart(makeMesh(`dolphin_fluke_${side}`, flukeGeo, matFin)));
        flukeGeo.dispose();
    }

    if (gearStyle === 'reef_bandana') {
        const zBand = L.halfL * 0.66;
        const ringPts = [];
        for (let i = 0; i <= 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            ringPts.push(torsoSpec.evalSurfaceAt(zBand, ang, 0.010 * S));
        }
        const collarGeo = makeTaperedTube(ringPts, 0.020 * S, 16, 8, { closed: true });
        bodyPivot.add(markNamedPart(makeMesh('dolphin_bandana_collar', collarGeo, matCloth)));
        collarGeo.dispose();

        const frontDropPt = torsoSpec.evalSurfaceAt(zBand - 0.06 * S, Math.PI, 0.012 * S);
        const bibGeo = makeCurvedPatch(0.18 * S, 0.17 * S, 0.012 * S, 3.2 / S, 0.6 / S, { oval: 0.45, segX: 8, segY: 8 });
        const bibMesh = makeMesh('dolphin_bandana_bib', bibGeo, matCloth);
        bibMesh.rotation.x = Math.PI * 0.46;
        bibMesh.position.set(0, frontDropPt[1] - 0.006 * S, frontDropPt[2]);
        bodyPivot.add(bibMesh);
        bibGeo.dispose();

        const knotPt = torsoSpec.evalSurfaceAt(zBand, 68 * Math.PI / 180, 0.018 * S);
        const knotGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 0.9, scaleY: 0.85, scaleZ: 1.15, seed: 31 });
        const knotMesh = makeMesh('dolphin_bandana_knot', knotGeo, matCloth);
        knotMesh.position.set(knotPt[0], knotPt[1], knotPt[2]);
        bodyPivot.add(knotMesh);
        knotGeo.dispose();

        for (let k = 0; k < 2; k++) {
            const tailGeo = makeTaperedTube(
                [[knotPt[0], knotPt[1], knotPt[2]], [knotPt[0] + 0.04 * S, knotPt[1] + (k === 0 ? 0.03 : -0.02) * S, knotPt[2] - 0.08 * S], [knotPt[0] + 0.06 * S, knotPt[1] + (k === 0 ? 0.05 : -0.04) * S, knotPt[2] - 0.16 * S]],
                [0.016 * S, 0.020 * S, 0.008 * S], 8, 6, { profile: 'ribbon', aspect: 0.45, normalHint: [1, 0, 0] }
            );
            bodyPivot.add(makeMesh(`dolphin_bandana_tail_${k + 1}`, tailGeo, matCloth));
            tailGeo.dispose();
        }

        const shellPt = torsoSpec.evalSurfaceAt(zBand, 118 * Math.PI / 180, 0.020 * S);
        const shellGeo = makeLatheProfile(
            [[0, -0.012 * S], [0.024 * S, -0.008 * S], [0.030 * S, 0.004 * S], [0.018 * S, 0.016 * S], [0, 0.022 * S]],
            10
        );
        const shellCharm = makeMesh('dolphin_shell_charm', shellGeo, matBrass);
        shellCharm.position.set(shellPt[0], shellPt[1], shellPt[2]);
        shellCharm.rotation.z = -0.7;
        bodyPivot.add(shellCharm);
        shellGeo.dispose();

        const pearlMesh = makeMesh('dolphin_shell_pearl', makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), matGlow, false);
        pearlMesh.position.set(shellPt[0] + 0.012 * S, shellPt[1] - 0.006 * S, shellPt[2] + 0.012 * S);
        bodyPivot.add(pearlMesh);
    } else if (gearStyle === 'sonar_harness') {
        const padGeo = makeConformedSaddlePad(torsoSpec, -0.14 * S, 0.34 * S, {
            segZ: 12, segA: 14, spanAngleDeg: 142, thickness: 0.016 * S, clearance: 0.006 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('dolphin_sonar_saddle', padGeo, matCloth)));
        padGeo.dispose();

        for (const [idx, zStrap] of [0.28 * S, -0.06 * S].entries()) {
            const strapPts = [];
            for (let i = 0; i <= 18; i++) {
                const ang = (i / 18) * Math.PI * 2;
                strapPts.push(torsoSpec.evalSurfaceAt(zStrap, ang, 0.012 * S));
            }
            const strapGeo = makeTaperedTube(strapPts, 0.014 * S, 18, 6, { closed: true });
            bodyPivot.add(makeMesh(`dolphin_harness_strap_${idx + 1}`, strapGeo, matLeather));
            strapGeo.dispose();
        }

        const beaconPt = torsoSpec.evalSurfaceAt(0.24 * S, 0, 0.020 * S);
        const beaconBaseGeo = makeLatheProfile(
            [[0, 0], [0.056 * S, 0], [0.052 * S, 0.028 * S], [0.040 * S, 0.036 * S], [0, 0.036 * S]], 12
        );
        const beaconBase = makeMesh('dolphin_sonar_beacon_base', beaconBaseGeo, matBrass);
        beaconBase.position.set(beaconPt[0], beaconPt[1] - 0.008 * S, beaconPt[2]);
        bodyPivot.add(beaconBase);
        beaconBaseGeo.dispose();

        const beaconDomeGeo = makeSmoothBlob(0.034 * S, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0, seed: 41 });
        const beaconDome = makeMesh('dolphin_sonar_beacon_dome', beaconDomeGeo, matGlow, false);
        beaconDome.position.set(beaconPt[0], beaconPt[1] + 0.032 * S, beaconPt[2]);
        bodyPivot.add(beaconDome);
        beaconDomeGeo.dispose();

        const podPt = torsoSpec.evalSurfaceAt(0.14 * S, -76 * Math.PI / 180, 0.026 * S);
        const podGeo = makeLatheProfile(
            [[0, -0.095 * S], [0.030 * S, -0.082 * S], [0.036 * S, 0], [0.030 * S, 0.082 * S], [0, 0.098 * S]], 12
        );
        const hydroPod = makeMesh('dolphin_hydrophone_pod_r', podGeo, matBrass);
        hydroPod.rotation.x = Math.PI * 0.5;
        hydroPod.position.set(podPt[0], podPt[1], podPt[2]);
        bodyPivot.add(hydroPod);
        podGeo.dispose();

        const podTip = makeMesh('dolphin_hydrophone_tip_r', makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), matGlow, false);
        podTip.position.set(podPt[0], podPt[1], podPt[2] + 0.095 * S);
        bodyPivot.add(podTip);

        const dialPt = torsoSpec.evalSurfaceAt(0.14 * S, 76 * Math.PI / 180, 0.022 * S);
        const dialCaseGeo = makeRoundedBox(0.032 * S, 0.096 * S, 0.096 * S, 0.010 * S, 2);
        const dialCase = makeMesh('dolphin_sonar_gauge_l', dialCaseGeo, matBrass);
        dialCase.position.set(dialPt[0], dialPt[1], dialPt[2]);
        bodyPivot.add(dialCase);
        dialCaseGeo.dispose();

        const dialDecalMat = makeCanvasDecal('mat_dolphin_sonar_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D2233';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#00E5FF';
            ctx2d.lineWidth = 6;
            for (const rFrac of [0.38, 0.25, 0.12]) {
                ctx2d.beginPath();
                ctx2d.arc(w * 0.5, h * 0.5, w * rFrac, 0, Math.PI * 2);
                ctx2d.stroke();
            }
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.78, h * 0.26);
            ctx2d.stroke();
            ctx2d.fillStyle = '#FFE082';
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('SONAR', w * 0.5, h * 0.84, w * 0.68);
        }, {
            size: 256, clipCircle: true, roughness: 0.18, metalness: 0.08,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('dolphin_sonar_dial_face', dialCase, dialDecalMat, [0.072 * S, 0.072 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        for (const sgn of [-1, 1]) {
            const bPt = torsoSpec.evalSurfaceAt(-0.06 * S, sgn * (64 * Math.PI / 180), 0.022 * S);
            const buckleGeo = makeRoundedBox(0.018 * S, 0.044 * S, 0.048 * S, 0.005 * S, 2);
            const buckle = makeMesh(`dolphin_harness_buckle_${sgn > 0 ? 'l' : 'r'}`, buckleGeo, matBrass);
            buckle.position.set(bPt[0], bPt[1], bPt[2]);
            bodyPivot.add(buckle);
            buckleGeo.dispose();
        }
    } else {
        const starPt = torsoSpec.evalSurfaceAt(L.halfL * 0.28, 62 * Math.PI / 180, 0.006 * S);
        const starCenterGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.55, scaleY: 1.0, scaleZ: 1.0, seed: 53 });
        const starCenter = makeMesh('dolphin_starfish_body', starCenterGeo, matCloth);
        starCenter.position.set(starPt[0], starPt[1], starPt[2]);
        bodyPivot.add(starCenter);
        starCenterGeo.dispose();

        for (let i = 0; i < 5; i++) {
            const a = (i / 5) * Math.PI * 2 + 0.25;
            const armGeo = makeTaperedTube(
                [[0, 0, 0], [0.004 * S, Math.sin(a) * 0.032 * S, Math.cos(a) * 0.032 * S], [-0.006 * S, Math.sin(a) * 0.056 * S, Math.cos(a) * 0.056 * S]],
                [0.015 * S, 0.011 * S, 0.004 * S], 6, 6
            );
            const armMesh = makeMesh(`dolphin_starfish_arm_${i + 1}`, armGeo, matCloth);
            armMesh.position.set(starPt[0], starPt[1], starPt[2]);
            bodyPivot.add(armMesh);
            armGeo.dispose();
        }

        for (let i = 0; i < 3; i++) {
            const bPt = torsoSpec.evalSurfaceAt(L.halfL * (0.10 - i * 0.24), -72 * Math.PI / 180, 0.004 * S);
            const spotGeo = makeSmoothBlob((0.018 - i * 0.003) * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 0.38, scaleY: 0.85, scaleZ: 1.15, seed: 61 + i });
            const spot = makeMesh(`dolphin_biolum_spot_${i + 1}`, spotGeo, matGlow, false);
            spot.position.set(bPt[0], bPt[1], bPt[2]);
            bodyPivot.add(spot);
            spotGeo.dispose();
        }
    }

    addSocket('head_top', headPivot, [0, 0.16 * S, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.008 * S, 0.31 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('familiar_perch', bodyPivot, [0, L.chestRy + 0.04 * S, 0.24 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_dolphin_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });
    addAutoCollider(headPivot, { name: 'col_dolphin_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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