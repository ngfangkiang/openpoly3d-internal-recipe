// Asset: coral_sea_horse | Pack: underwater | OpenPoly3D V1.0 Recipe
// Upright S-curve vinyl-chibi seahorse with segmented bony armor rings, coronet,
// fluttering dorsal/pectoral fins, prehensile skinned spiral tail, and bioluminescent accents.

export const meta = {
    id: 'coral_sea_horse',
    name: 'Coral Sea Horse',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 0.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'bioluminescent_accent', 'prehensile_tail'],
    sceneTags: ['aquatic', 'seahorse', 'reef', 'underwater', 'creature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coral_sunburst', options: ['coral_sunburst', 'abyssal_jade', 'royal_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.30, step: 0.05 },
        finSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.10 },
        crestStyle: { type: 'select', group: 'structure', default: 'royal_coronet', options: ['royal_coronet', 'leafy_dragon', 'minimal_reef'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Coral Reef Seahorse',
            values: { colorway: 'coral_sunburst', accentColor: '', bodyHeight: 1.05, finSpan: 1.0, crestStyle: 'royal_coronet', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pygmy Reef Foal',
            values: { colorway: 'abyssal_jade', accentColor: '', bodyHeight: 0.85, finSpan: 0.75, crestStyle: 'minimal_reef', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Leafy Sea Dragon',
            values: { colorway: 'abyssal_jade', accentColor: '#FF9E2C', bodyHeight: 1.30, finSpan: 1.35, crestStyle: 'leafy_dragon', nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Bioluminescent Tide',
            values: { colorway: 'royal_amethyst', accentColor: '#00E5FF', bodyHeight: 1.10, finSpan: 1.15, crestStyle: 'royal_coronet', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Kelp Frond Glider',
            values: { colorway: 'coral_sunburst', accentColor: '#00E5FF', bodyHeight: 1.00, finSpan: 1.25, crestStyle: 'leafy_dragon', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['reef_anemone_cluster', 'nautilus_shell_lantern', 'manta_reef_glider', 'kelp_forest_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        makeLoftSurface, makeTaperedTube, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeFaceted, makeCreatureHeadLoft, buildStylizedEye,
        makeSkinnedTube, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coral_sunburst', 'abyssal_jade', 'royal_amethyst'], 'coral_sunburst');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.85, 1.30, 1.05);
    const finSpan = clamp(options.finSpan, 0.75, 1.35, 1.0);
    const crestStyle = pick(options.crestStyle, ['royal_coronet', 'leafy_dragon', 'minimal_reef'], 'royal_coronet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyHeight, finSpan, crestStyle, nightMode, scale: S });

    const PALETTES = {
        coral_sunburst: { body: '#E56B4E', belly: '#F9DFB8', armor: '#C94B38', fin: '#F2A94B', pearl: '#F5E6D3', glow: '#FF9E2C' },
        abyssal_jade: { body: '#2B8C7E', belly: '#B8E3D5', armor: '#1D625E', fin: '#52C4A8', pearl: '#E0F2EC', glow: '#00E5FF' },
        royal_amethyst: { body: '#6B4899', belly: '#D9C8F0', armor: '#472E6E', fin: '#B85CA6', pearl: '#F0E4FA', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.coral_sunburst;
    const glowHex = resolveHex(accentColor, pal.glow);

    const torsoH = 0.56 * bodyHeight * S;
    const L = strictLayout({
        S,
        bodyHeight,
        finSpan,
        torsoH,
        chestRx: 0.135 * S,
        chestRz: 0.165 * S,
        neckH: 0.21 * bodyHeight * S,
        neckFwd: 0.085 * S,
        rNeckBase: 0.068 * S,
        rNeckMid: 0.056 * S,
        rNeckTip: 0.062 * S,
        headLen: 0.26 * S,
        craniumW: 0.165 * S,
        craniumH: 0.165 * S,
        snoutW: 0.072 * S,
        snoutH: 0.068 * S,
        snoutTubeLen: 0.21 * S,
        rSnoutBase: 0.036 * S,
        rSnoutTip: 0.022 * S,
        dorsalSpan: 0.22 * finSpan * S,
        pecSpan: 0.12 * finSpan * S,
        tailLen: 0.68 * bodyHeight * S,
        rTailBase: 0.058 * S,
        rTailTip: 0.014 * S
    });

    const matBody = makeMat('mat_seahorse_body', 'organic_skin', {
        color: pal.body, roughness: 0.44, metalness: 0.04, microKind: 'scales'
    });
    const matBelly = makeMat('mat_seahorse_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.50, metalness: 0.02
    });
    const matArmor = makeMat('mat_seahorse_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.36, metalness: 0.08, microKind: 'horn_bone'
    });
    const matFin = makeMat('mat_seahorse_fin', 'cloth_accent', {
        color: pal.fin, roughness: 0.54, metalness: 0.02
    });
    const matMouth = makeMat('mat_seahorse_mouth', 'secondary_trim', {
        color: '#1A1320', roughness: 0.86, metalness: 0.0
    });
    const matPearl = makeMat('mat_seahorse_pearl', 'metal_hardware', {
        color: pal.pearl, roughness: 0.16, metalness: 0.42, hdrMetalness: 0.65
    });
    const matGlow = makeMat('mat_seahorse_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coral_sunburst;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_seahorse_body) matByName.mat_seahorse_body.color.set(p.body);
        if (matByName.mat_seahorse_belly) matByName.mat_seahorse_belly.color.set(p.belly);
        if (matByName.mat_seahorse_armor) matByName.mat_seahorse_armor.color.set(p.armor);
        if (matByName.mat_seahorse_fin) matByName.mat_seahorse_fin.color.set(p.fin);
        if (matByName.mat_seahorse_pearl) matByName.mat_seahorse_pearl.color.set(p.pearl);
        if (matByName.mat_seahorse_glow) {
            matByName.mat_seahorse_glow.color.set(g);
            setDayEmissive(matByName.mat_seahorse_glow, g, 0.35);
            setNightEmissive(matByName.mat_seahorse_glow, g, 1.55);
        }
    });

    const evalTorso = (u) => {
        const t = Math.max(0, Math.min(1, u));
        const y = (-0.42 + t * 0.94) * L.torsoH;
        const bellyCurve = Math.sin(t * Math.PI);
        const sCurve = Math.sin(t * Math.PI * 1.35 - 0.25);
        const z = (0.082 * bellyCurve * (1 - 0.35 * t) - 0.038 * t * t + 0.018 * sCurve) * S;
        const rx = L.chestRx * (0.42 + 0.64 * Math.sin(Math.pow(t, 0.78) * Math.PI) + 0.08 * t);
        const rz = L.chestRz * (0.40 + 0.72 * Math.sin(Math.pow(t, 0.72) * Math.PI) + 0.06 * t);
        return { y, z, rx, rz };
    };

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-22, 22] }
    }));

    const torsoPath = [];
    const torsoStations = [];
    const ringProfile = [];
    for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        const ridge = 1 + 0.055 * Math.cos(a * 6);
        ringProfile.push([Math.cos(a) * ridge, Math.sin(a) * ridge]);
    }
    const stationCount = 9;
    for (let i = 0; i < stationCount; i++) {
        const u = i / (stationCount - 1);
        const st = evalTorso(u);
        torsoPath.push([0, st.y, st.z]);
        torsoStations.push({ t: u, profile: ringProfile, scaleX: st.rx, scaleY: st.rz });
    }
    const torsoGeo = makeLoftSurface(torsoPath, torsoStations, {
        tubularSeg: 18, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const torsoMesh = markNamedPart(makeMesh('seahorse_torso', torsoGeo, matBody));
    bodyPivot.add(torsoMesh);
    torsoGeo.dispose();

    const ringUs = [0.16, 0.28, 0.40, 0.52, 0.64, 0.76, 0.87];
    for (let i = 0; i < ringUs.length; i++) {
        const st = evalTorso(ringUs[i]);
        const pts = [];
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            const flare = 1.02 + 0.05 * Math.max(0, Math.cos(a * 4));
            pts.push([Math.cos(a) * st.rx * flare, st.y, st.z + Math.sin(a) * st.rz * flare]);
        }
        const rRing = (0.0115 + 0.002 * Math.sin((i / (ringUs.length - 1)) * Math.PI)) * S;
        const rGeo = makeTaperedTube(pts, rRing, 16, 6, { closed: true });
        bodyPivot.add(makeMesh(`seahorse_bony_ring_${i + 1}`, rGeo, matArmor));
        rGeo.dispose();
    }

    const bellyUs = [0.22, 0.34, 0.46, 0.58, 0.70];
    for (let i = 0; i < bellyUs.length; i++) {
        const st = evalTorso(bellyUs[i]);
        const platePts = [];
        for (let k = -3; k <= 3; k++) {
            const a = Math.PI * 0.5 + (k / 3) * 0.78;
            platePts.push([Math.cos(a) * st.rx * 1.035, st.y, st.z + Math.sin(a) * st.rz * 1.045]);
        }
        const pGeo = makeTaperedTube(platePts, [0.008 * S, 0.015 * S, 0.019 * S, 0.021 * S, 0.019 * S, 0.015 * S, 0.008 * S], 10, 6, {
            profile: 'd_trim', normalHint: [0, 0, 1]
        });
        bodyPivot.add(makeMesh(`seahorse_belly_plate_${i + 1}`, pGeo, matBelly));
        pGeo.dispose();
    }

    const keelPts = [];
    const dorsalRidgePts = [];
    for (let i = 0; i < 8; i++) {
        const u = 0.14 + (i / 7) * 0.74;
        const st = evalTorso(u);
        keelPts.push([0, st.y, st.z + st.rz * 1.02]);
        dorsalRidgePts.push([0, st.y, st.z - st.rz * 0.98]);
    }
    const keelGeo = makeTaperedTube(keelPts, [0.009 * S, 0.016 * S, 0.020 * S, 0.018 * S, 0.015 * S, 0.012 * S, 0.009 * S, 0.007 * S], 12, 6, {
        profile: 'd_trim', normalHint: [0, 0, 1]
    });
    bodyPivot.add(makeMesh('seahorse_ventral_keel', keelGeo, matBelly));
    keelGeo.dispose();

    const dRidgeGeo = makeTaperedTube(dorsalRidgePts, [0.009 * S, 0.013 * S, 0.015 * S, 0.016 * S, 0.015 * S, 0.013 * S, 0.011 * S, 0.009 * S], 12, 6, {
        profile: 'd_trim', normalHint: [0, 0, -1]
    });
    bodyPivot.add(makeMesh('seahorse_dorsal_ridge', dRidgeGeo, matArmor));
    dRidgeGeo.dispose();

    const neckBaseSt = evalTorso(0.92);
    const neckPivot = markNamedPart(makeBonePivot('neck_pivot', bodyPivot, [0, neckBaseSt.y, neckBaseSt.z], {
        role: 'neck_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-30, 30], z: [-18, 18] }
    }));
    const neckPts = [
        [0, -0.042 * S, 0],
        [0, L.neckH * 0.28, -0.015 * S],
        [0, L.neckH * 0.65, L.neckFwd * 0.35],
        [0, L.neckH, L.neckFwd]
    ];
    const neckRadii = [L.rNeckBase * 1.08, L.rNeckBase * 0.94, L.rNeckMid, L.rNeckTip];
    const neckRig = makeSkinnedTube('seahorse_neck', neckPts, neckRadii, matBody, {
        boneCount: 2, bonePrefix: 'neck', parent: neckPivot, tubularSeg: 14, radialSeg: 10
    });
    for (const nb of neckRig.bones) {
        registerJoint(nb, { role: 'neck_flex', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-18, 18], y: [-24, 24] } });
    }

    const neckSpineCount = 4;
    for (let i = 0; i < neckSpineCount; i++) {
        const hostBone = i < 2 ? neckRig.bones[0] : neckRig.bones[1];
        const frac = (i % 2) * 0.48 + 0.15;
        const spineGeo = makeTaperedTube(
            [[0, 0, 0.01 * S], [0, 0.012 * S, -0.045 * S], [0, 0.004 * S, -0.072 * S]],
            [0.014 * S, 0.010 * S, 0.003 * S], 6, 5
        );
        const sp = makeMesh(`seahorse_neck_spine_${i + 1}`, spineGeo, matArmor);
        sp.position.set(0, frac * (L.neckH * 0.52), -L.rNeckMid * 0.72);
        hostBone.add(sp);
        spineGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRig.tipBone, neckRig.tipLocalPos, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-18, 18] }
    }));

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.052 * S,
        browRidge: 0.018 * S,
        tubularSeg: 14,
        radialSeg: 12
    };
    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('seahorse_head', headGeo, matBody));
    headPivot.add(headMesh);
    headGeo.dispose();

    const snoutPitch = 0.20;
    const snoutOrigin = [0, -0.032 * S, L.headLen * 0.44];
    const snoutGeo = makeLatheProfile([
        [0, 0],
        [L.rSnoutBase * 1.18, 0],
        [L.rSnoutBase, L.snoutTubeLen * 0.18],
        [L.rSnoutBase * 0.72, L.snoutTubeLen * 0.56],
        [L.rSnoutTip * 0.92, L.snoutTubeLen * 0.86],
        [L.rSnoutTip * 1.32, L.snoutTubeLen * 0.96],
        [L.rSnoutTip * 1.24, L.snoutTubeLen],
        [0, L.snoutTubeLen]
    ], 12);
    const snoutMesh = makeMesh('seahorse_snout_tube', snoutGeo, matBody);
    snoutMesh.position.set(snoutOrigin[0], snoutOrigin[1], snoutOrigin[2]);
    snoutMesh.rotation.x = Math.PI * 0.5 + snoutPitch;
    headPivot.add(snoutMesh);
    snoutGeo.dispose();

    const snoutRingGeo = makeLatheProfile([
        [0, 0],
        [L.rSnoutTip * 1.44, 0],
        [L.rSnoutTip * 1.50, 0.014 * S],
        [L.rSnoutTip * 1.36, 0.024 * S],
        [0, 0.024 * S]
    ], 12);
    const snoutLip = makeMesh('seahorse_snout_lip', snoutRingGeo, matArmor);
    const snoutTipY = snoutOrigin[1] - Math.sin(snoutPitch) * L.snoutTubeLen;
    const snoutTipZ = snoutOrigin[2] + Math.cos(snoutPitch) * L.snoutTubeLen;
    snoutLip.position.set(0, snoutOrigin[1] - Math.sin(snoutPitch) * (L.snoutTubeLen - 0.018 * S), snoutOrigin[2] + Math.cos(snoutPitch) * (L.snoutTubeLen - 0.018 * S));
    snoutLip.rotation.x = Math.PI * 0.5 + snoutPitch;
    headPivot.add(snoutLip);
    snoutRingGeo.dispose();

    const mouthPlugGeo = makeLatheProfile([
        [0, 0], [L.rSnoutTip * 0.88, 0], [L.rSnoutTip * 0.88, 0.008 * S], [0, 0.008 * S]
    ], 10);
    const mouthPlug = makeMesh('seahorse_snout_mouth', mouthPlugGeo, matMouth, false);
    mouthPlug.position.set(0, snoutTipY - Math.sin(snoutPitch) * 0.004 * S, snoutTipZ + Math.cos(snoutPitch) * 0.004 * S);
    mouthPlug.rotation.x = Math.PI * 0.5 + snoutPitch;
    headPivot.add(mouthPlug);
    mouthPlugGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyePos = [sgn * L.craniumW * 0.44, 0.022 * S, L.headLen * 0.34];
        const turretGeo = makeLatheProfile([
            [0, -0.018 * S],
            [0.040 * S, -0.016 * S],
            [0.044 * S, 0.004 * S],
            [0.036 * S, 0.018 * S],
            [0, 0.018 * S]
        ], 12);
        const turret = makeMesh(`seahorse_eye_turret_${side}`, turretGeo, matArmor);
        turret.position.set(eyePos[0], eyePos[1], eyePos[2]);
        turret.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        headPivot.add(turret);
        turretGeo.dispose();

        const eyeRes = buildStylizedEye(`seahorse_eye_${side}`, {
            radius: 0.030 * S,
            irisColor: glowHex,
            scleraColor: '#FFF6E5',
            pupilShape: 'round',
            highlightStyle: 'anime_dual',
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.armor,
            skinMat: matArmor
        });
        eyeRes.group.position.set(eyePos[0] + sgn * 0.014 * S, eyePos[1], eyePos[2] + 0.006 * S);
        eyeRes.group.rotation.y = sgn * 1.18;
        headPivot.add(eyeRes.group);

        const gillGeo = makeTaperedTube(
            [[0, 0.042 * S, 0.012 * S], [sgn * 0.012 * S, 0, -0.005 * S], [0, -0.044 * S, 0.014 * S]],
            [0.008 * S, 0.014 * S, 0.008 * S], 8, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
        );
        const gill = makeMesh(`seahorse_gill_cover_${side}`, gillGeo, matArmor);
        gill.position.set(sgn * L.craniumW * 0.44, -0.022 * S, L.headLen * 0.06);
        headPivot.add(gill);
        gillGeo.dispose();

        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, headPivot, [sgn * L.craniumW * 0.46, -0.018 * S, -0.005 * S], {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-38, 38], z: [-28, 28] }
        }));
        const finOffset = makeOffsetGroup(finPivot, `fin_${side}_offset`, { rot: [0, sgn * -0.42, sgn * 0.14] });
        const pecPts = [
            [-0.012 * S, 0.024 * S],
            [L.pecSpan * 0.55, 0.052 * S],
            [L.pecSpan, 0.022 * S],
            [L.pecSpan * 0.94, -0.028 * S],
            [L.pecSpan * 0.45, -0.046 * S],
            [-0.012 * S, -0.022 * S]
        ];
        const pecGeo = makeBeveledExtrude(pecPts, 0.007 * S, 0.0025 * S, { axis: 'z', bevelSegments: 2 });
        const pecMesh = makeMesh(`seahorse_pec_fin_${side}`, pecGeo, matFin);
        if (sgn < 0) pecMesh.rotation.y = Math.PI;
        finOffset.add(pecMesh);
        pecGeo.dispose();

        for (let r = 0; r < 4; r++) {
            const rf = (r / 3) - 0.5;
            const rayGeo = makeTaperedTube(
                [[0, rf * 0.026 * S, 0], [sgn * L.pecSpan * 0.52, rf * 0.062 * S, -0.004 * S], [sgn * L.pecSpan * 0.96, rf * 0.072 * S, -0.008 * S]],
                [0.005 * S, 0.004 * S, 0.002 * S], 6, 5
            );
            finOffset.add(makeMesh(`seahorse_pec_ray_${side}_${r + 1}`, rayGeo, matArmor));
            rayGeo.dispose();
        }
    }

    const crownPos = [0, L.craniumH * 0.45, L.headLen * 0.08];
    const crownBaseGeo = makeLatheProfile([
        [0, -0.018 * S],
        [0.046 * S, -0.016 * S],
        [0.052 * S, 0.012 * S],
        [0.042 * S, 0.028 * S],
        [0, 0.028 * S]
    ], 10);
    const crownBase = makeMesh('seahorse_coronet_base', crownBaseGeo, matArmor);
    crownBase.position.set(crownPos[0], crownPos[1], crownPos[2]);
    crownBase.rotation.x = -0.22;
    headPivot.add(crownBase);
    crownBaseGeo.dispose();

    const spikeCount = crestStyle === 'minimal_reef' ? 3 : 5;
    for (let i = 0; i < spikeCount; i++) {
        const ang = (i / spikeCount) * Math.PI * 2 + 0.3;
        const rSp = 0.032 * S;
        const spH = (crestStyle === 'royal_coronet' ? 0.068 : 0.048) * S;
        const spGeo = makeTaperedTube([
            [Math.cos(ang) * rSp * 0.7, -0.006 * S, Math.sin(ang) * rSp * 0.7],
            [Math.cos(ang) * rSp * 1.15, spH * 0.58, Math.sin(ang) * rSp * 1.15],
            [Math.cos(ang) * rSp * 1.38, spH, Math.sin(ang) * rSp * 1.38]
        ], [0.012 * S, 0.008 * S, 0.003 * S], 6, 5);
        const spMesh = makeMesh(`seahorse_coronet_spike_${i + 1}`, spGeo, matArmor);
        spMesh.position.set(crownPos[0], crownPos[1] + 0.012 * S, crownPos[2]);
        spMesh.rotation.x = -0.22;
        headPivot.add(spMesh);
        spGeo.dispose();
    }

    if (crestStyle === 'royal_coronet') {
        const orb = makeMesh('seahorse_coronet_pearl', makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 1)), matGlow, false);
        orb.position.set(crownPos[0], crownPos[1] + 0.046 * S, crownPos[2] - 0.008 * S);
        headPivot.add(orb);

        const dotUs = [0.34, 0.52, 0.70];
        for (let i = 0; i < dotUs.length; i++) {
            const st = evalTorso(dotUs[i]);
            for (const sgn of [-1, 1]) {
                const stud = makeMesh(`seahorse_flank_pearl_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)), matGlow, false);
                stud.position.set(sgn * st.rx * 0.99, st.y, st.z + 0.01 * S);
                bodyPivot.add(stud);
            }
        }
    }

    const dorsalSt = evalTorso(0.46);
    const dorsalPivot = markNamedPart(mountPivotAtLocal('dorsal_fin_pivot', bodyPivot, [0, dorsalSt.y, dorsalSt.z - dorsalSt.rz + 0.018 * S], {
        role: 'dorsal_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-32, 32], z: [-18, 18] }
    }));
    const dBaseGeo = makeRoundedBox(0.036 * S, 0.145 * S, 0.042 * S, 0.012 * S, 2);
    dorsalPivot.add(makeMesh('seahorse_dorsal_base', dBaseGeo, matArmor));
    dBaseGeo.dispose();

    const dFanPts = [
        [0.012 * S, 0.068 * S],
        [-L.dorsalSpan * 0.58, 0.125 * S],
        [-L.dorsalSpan, 0.088 * S],
        [-L.dorsalSpan * 1.04, -0.010 * S],
        [-L.dorsalSpan * 0.88, -0.092 * S],
        [-L.dorsalSpan * 0.42, -0.105 * S],
        [0.012 * S, -0.068 * S]
    ];
    const dFanGeo = makeBeveledExtrude(dFanPts, 0.010 * S, 0.003 * S, { axis: 'x', bevelSegments: 2 });
    const dFanMesh = makeMesh('seahorse_dorsal_fan', dFanGeo, matFin);
    dFanMesh.rotation.y = Math.PI;
    dorsalPivot.add(dFanMesh);
    dFanGeo.dispose();

    const rayCount = 6;
    for (let i = 0; i < rayCount; i++) {
        const rf = (i / (rayCount - 1)) - 0.5;
        const y0 = rf * 0.115 * S;
        const yEnd = rf * 0.195 * S + 0.012 * S;
        const zEnd = -L.dorsalSpan * (0.94 + 0.08 * Math.cos(rf * Math.PI));
        const rayGeo = makeTaperedTube(
            [[0, y0, 0.006 * S], [0, (y0 + yEnd) * 0.52, zEnd * 0.52], [0, yEnd, zEnd]],
            [0.0065 * S, 0.005 * S, 0.0028 * S], 8, 5
        );
        dorsalPivot.add(makeMesh(`seahorse_dorsal_ray_${i + 1}`, rayGeo, matArmor));
        rayGeo.dispose();

        const tipBead = makeMesh(`seahorse_dorsal_tip_${i + 1}`, makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)), matGlow, false);
        tipBead.position.set(0, yEnd, zEnd);
        dorsalPivot.add(tipBead);
    }

    const tailBaseSt = evalTorso(0.08);
    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, tailBaseSt.y, tailBaseSt.z], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 30], y: [-28, 28], z: [-18, 18] }
    }));

    const tailPts = [];
    const tailRadii = [];
    const spiralSteps = 12;
    const dropLen = L.tailLen * 0.36;
    const rSpiralStart = 0.135 * L.bodyHeight * S;
    for (let i = 0; i < spiralSteps; i++) {
        const u = i / (spiralSteps - 1);
        if (i === 0) {
            tailPts.push([0, 0.048 * S, 0]);
            tailRadii.push(L.rTailBase * 1.12);
        } else if (u <= 0.32) {
            const k = u / 0.32;
            tailPts.push([0, -dropLen * k, -0.028 * S * Math.sin(k * Math.PI)]);
            tailRadii.push(L.rTailBase * (1 - 0.25 * k));
        } else {
            const k = (u - 0.32) / 0.68;
            const theta = k * Math.PI * 1.72;
            const rCur = rSpiralStart * (1 - 0.58 * k);
            const cy = -dropLen - rSpiralStart * 0.42;
            const cz = rSpiralStart * 0.68;
            const y = cy + Math.sin(Math.PI * 0.5 + theta) * rCur;
            const z = cz - Math.cos(Math.PI * 0.5 + theta) * rCur - rSpiralStart * 0.68;
            tailPts.push([0, y, z]);
            tailRadii.push(L.rTailBase * 0.75 * (1 - k) + L.rTailTip * k);
        }
    }
    const tailRig = makeSkinnedTube('seahorse_tail', tailPts, tailRadii, matBody, {
        boneCount: 4, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 24, radialSeg: 8
    });
    for (const tb of tailRig.bones) {
        registerJoint(tb, { role: 'tail_curl', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-35, 35], y: [-25, 25] } });
    }

    for (let i = 0; i < tailRig.bones.length; i++) {
        const rBand = L.rTailBase * (0.85 - i * 0.16);
        const tRingGeo = makeLatheProfile([
            [0, -0.008 * S], [rBand * 1.12, -0.007 * S], [rBand * 1.18, 0], [rBand * 1.12, 0.007 * S], [0, 0.007 * S]
        ], 8);
        const tRing = makeMesh(`seahorse_tail_ring_${i + 1}`, tRingGeo, matArmor);
        tailRig.bones[i].add(tRing);
        tRingGeo.dispose();
    }
    const tailTipBead = makeMesh('seahorse_tail_tip_pearl', makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), matPearl);
    tailTipBead.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailRig.tipBone.add(tailTipBead);

    if (crestStyle === 'leafy_dragon') {
        const frondSpecs = [
            { parent: headPivot, pos: [0, L.craniumH * 0.42, -0.02 * S], rot: [0.35, 0, 0.12], len: 0.16 * S },
            { parent: neckRig.bones[0], pos: [0.03 * S, 0.04 * S, -L.rNeckMid * 0.85], rot: [0.22, 0.45, -0.25], len: 0.18 * S },
            { parent: neckRig.bones[1], pos: [-0.03 * S, 0.04 * S, -L.rNeckMid * 0.85], rot: [0.18, -0.45, 0.25], len: 0.17 * S },
            { parent: bodyPivot, pos: [dorsalSt.rx * 0.82, dorsalSt.y + 0.06 * S, dorsalSt.z - 0.04 * S], rot: [-0.25, 0.65, -0.35], len: 0.19 * S },
            { parent: bodyPivot, pos: [-dorsalSt.rx * 0.82, dorsalSt.y - 0.04 * S, dorsalSt.z - 0.05 * S], rot: [-0.15, -0.65, 0.35], len: 0.19 * S },
            { parent: tailRig.bones[1], pos: [0, 0, -0.02 * S], rot: [0.45, 0.2, 0], len: 0.15 * S }
        ];
        for (let i = 0; i < frondSpecs.length; i++) {
            const fs = frondSpecs[i];
            const fPts = [
                [0, 0],
                [0.022 * S, fs.len * 0.32],
                [0.042 * S, fs.len * 0.62],
                [0.018 * S, fs.len * 0.88],
                [0, fs.len],
                [-0.024 * S, fs.len * 0.78],
                [-0.036 * S, fs.len * 0.44],
                [-0.014 * S, fs.len * 0.16]
            ];
            const fGeo = makeBeveledExtrude(fPts, 0.007 * S, 0.002 * S, { axis: 'z', bevelSegments: 2 });
            const fMesh = makeMesh(`seahorse_leaf_frond_${i + 1}`, fGeo, matFin);
            fMesh.position.set(fs.pos[0], fs.pos[1], fs.pos[2]);
            fMesh.rotation.set(fs.rot[0] + (rand() - 0.5) * 0.08, fs.rot[1], fs.rot[2]);
            fs.parent.add(fMesh);
            fGeo.dispose();
        }
    }

    // Hero Asymmetry: Left flank miniature sea-star charm + Right cheek curling kelp-pearl tendril
    const starSt = evalTorso(0.36);
    const starPts = [];
    for (let k = 0; k < 10; k++) {
        const a = (k / 10) * Math.PI * 2;
        const rStar = (k % 2 === 0 ? 0.038 : 0.017) * S;
        starPts.push([Math.cos(a) * rStar, Math.sin(a) * rStar]);
    }
    const starGeo = makeBeveledExtrude(starPts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
    const starCharm = makeMesh('seahorse_flank_starfish_l', starGeo, matPearl);
    starCharm.position.set(starSt.rx * 0.96, starSt.y, starSt.z + 0.018 * S);
    starCharm.rotation.set(0.12, Math.PI * 0.44, 0.28);
    bodyPivot.add(starCharm);
    starGeo.dispose();

    const tendrilGeo = makeTaperedTube([
        [-L.craniumW * 0.42, -0.032 * S, L.headLen * 0.12],
        [-L.craniumW * 0.62, -0.056 * S, L.headLen * 0.04],
        [-L.craniumW * 0.54, -0.088 * S, -0.015 * S]
    ], [0.009 * S, 0.007 * S, 0.004 * S], 8, 5);
    headPivot.add(makeMesh('seahorse_cheek_tendril_r', tendrilGeo, matFin));
    tendrilGeo.dispose();

    const tendrilPearl = makeMesh('seahorse_cheek_pearl_r', makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)), matGlow, false);
    tendrilPearl.position.set(-L.craniumW * 0.54, -0.088 * S, -0.015 * S);
    headPivot.add(tendrilPearl);

    addSocket('head_top', headPivot, [crownPos[0], crownPos[1] + 0.068 * S, crownPos[2]], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, snoutTipY, snoutTipZ + 0.012 * S], [snoutPitch, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_seahorse_torso', type: 'capsule', axis: 'y', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(headMesh, { name: 'col_seahorse_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });
    addAutoCollider(tailRig.mesh, { name: 'col_seahorse_tail', type: 'capsule', axis: 'y', parentNode: tailPivot, layer: 'creature' });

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