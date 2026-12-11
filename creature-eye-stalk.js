// Asset: creature_eye_stalk | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2C aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)
// Features: bulbous central orb, stylized main eye, hinged fanged jaw, articulated eye stalks & skinned tail

export const meta = {
    id: 'creature_eye_stalk',
    name: 'Abyssal Eye Stalk',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hovering_creature', 'bioluminescent_gaze', 'articulated_eyestalks'],
    sceneTags: ['creature', 'eyestalk', 'abyssal', 'monster', 'underwater', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_plum', options: ['abyssal_plum', 'trench_teal', 'crimson_tyrant'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stalkLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        eyeScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        stalkCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasArmoredPlates: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Tyrant',
            values: { colorway: 'abyssal_plum', accentColor: '', stalkLength: 1.0, eyeScale: 1.0, stalkCount: 6, hasArmoredPlates: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Juvenile Gazer',
            values: { colorway: 'trench_teal', accentColor: '', stalkLength: 0.75, eyeScale: 0.85, stalkCount: 4, hasArmoredPlates: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Eye Sovereign',
            values: { colorway: 'crimson_tyrant', accentColor: '', stalkLength: 1.30, eyeScale: 1.18, stalkCount: 8, hasArmoredPlates: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Bioluminescent Gaze',
            values: { colorway: 'abyssal_plum', accentColor: '#00E5FF', stalkLength: 1.05, eyeScale: 1.08, stalkCount: 6, hasArmoredPlates: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Soft-Shell Seeker',
            values: { colorway: 'trench_teal', accentColor: '#FF9E2C', stalkLength: 1.20, eyeScale: 0.90, stalkCount: 8, hasArmoredPlates: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['abyssal_angler_sentinel', 'deep_sea_mimic_chest', 'bioluminescent_kelp_pillar', 'arcane_gaze_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal,
        makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeFaceted,
        buildStylizedEye, buildCreatureFin, makeSkinnedTube,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_plum', 'trench_teal', 'crimson_tyrant'], 'abyssal_plum');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stalkLength = clamp(options.stalkLength, 0.75, 1.30, 1.0);
    const eyeScale = clamp(options.eyeScale, 0.85, 1.20, 1.0);
    const stalkCount = clampInt(options.stalkCount, 4, 8, 6);
    const hasArmoredPlates = options.hasArmoredPlates !== undefined ? Boolean(options.hasArmoredPlates) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, stalkLength, eyeScale, stalkCount, hasArmoredPlates, nightMode, scale: S });

    const PALETTES = {
        abyssal_plum: { body: '#523468', belly: '#8C6BA1', plate: '#2E1E40', gum: '#6E223A', horn: '#E6D5B8', metal: '#D4A24C', glow: '#00E5FF' },
        trench_teal: { body: '#1F5666', belly: '#69A3B0', plate: '#143340', gum: '#5C2338', horn: '#DFD9C5', metal: '#B8C4D0', glow: '#38F9B7' },
        crimson_tyrant: { body: '#8C2D3E', belly: '#C97B7D', plate: '#471822', gum: '#4A1220', horn: '#F0DEC0', metal: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_plum;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBody: 0.34 * S,
        rMainEye: 0.145 * eyeScale * S,
        rMiniEye: 0.046 * eyeScale * S,
        rStalkBase: 0.044 * S,
        rFang: 0.017 * S,
        stalkLen: stalkLength * S,
        stalkCount,
        hasArmoredPlates: hasArmoredPlates ? 1 : 0,
        finSpan: 0.32 * S,
        tailLen: 0.68 * S
    });

    const matBody = makeMat('mat_eyestalk_body', 'organic_skin', {
        color: pal.body, roughness: 0.44, metalness: 0.04, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_eyestalk_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.52, metalness: 0.02, aoMode: 'warm'
    });
    const matPlate = makeMat('mat_eyestalk_plate', 'secondary_trim', {
        color: pal.plate, roughness: 0.68, metalness: 0.06, microKind: 'scales'
    });
    const matGum = makeMat('mat_eyestalk_gum', 'organic_skin', {
        color: pal.gum, roughness: 0.34, metalness: 0.04
    });
    const matHorn = makeMat('mat_eyestalk_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.74, metalness: 0.02, microKind: 'horn_bone'
    });
    const matHardware = makeMat('mat_eyestalk_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_eyestalk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_plum;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_eyestalk_body) matByName.mat_eyestalk_body.color.set(p.body);
        if (matByName.mat_eyestalk_belly) matByName.mat_eyestalk_belly.color.set(p.belly);
        if (matByName.mat_eyestalk_plate) matByName.mat_eyestalk_plate.color.set(p.plate);
        if (matByName.mat_eyestalk_gum) matByName.mat_eyestalk_gum.color.set(p.gum);
        if (matByName.mat_eyestalk_horn) matByName.mat_eyestalk_horn.color.set(p.horn);
        if (matByName.mat_eyestalk_metal) matByName.mat_eyestalk_metal.color.set(p.metal);
        if (matByName.mat_eyestalk_glow) {
            matByName.mat_eyestalk_glow.color.set(g);
            setDayEmissive(matByName.mat_eyestalk_glow, g, 0.42);
            setNightEmissive(matByName.mat_eyestalk_glow, g, 1.65);
        }
    });

    // 1. Primary Central Body Hierarchy
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-20, 20] },
        idleMotion: { bobAmpMeters: 0.04 * S, bobHz: 0.7 }
    }));

    const coreGeo = makeSmoothBlob(L.rBody, {
        wSeg: 20, hSeg: 14, amp: 0.045, freq: 2.2,
        scaleX: 1.08, scaleY: 0.96, scaleZ: 1.02, seed: 17
    });
    bodyPivot.add(markNamedPart(makeMesh('eyestalk_core_body', coreGeo, matBody)));
    coreGeo.dispose();

    const bellyGeo = makeSmoothBlob(L.rBody * 0.72, {
        wSeg: 14, hSeg: 10, amp: 0.03, freq: 2.0,
        scaleX: 1.02, scaleY: 0.62, scaleZ: 0.92, seed: 31
    });
    const bellyMesh = makeMesh('eyestalk_ventral_belly', bellyGeo, matBelly);
    bellyMesh.position.set(0, -L.rBody * 0.42, -L.rBody * 0.04);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    // 2. Hero Central Eye & Sculpted Orbital Rim (+Z Front)
    const eyeY = L.rBody * 0.16;
    const eyeZ = L.rBody * 0.78;
    const mainEye = buildStylizedEye('central_hero_eye', {
        radius: L.rMainEye, irisColor: glowHex, scleraColor: '#F3F7FB',
        pupilShape: 'slit', highlightStyle: 'anime_dual', depthScale: 0.88,
        showLash: false, showEyelid: false
    });
    mainEye.group.position.set(0, eyeY, eyeZ);
    bodyPivot.add(mainEye.group);

    const rimPts = [];
    const rRim = L.rMainEye * 1.06;
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        rimPts.push([Math.cos(a) * rRim, eyeY + Math.sin(a) * rRim * 0.94, eyeZ + 0.015 * S - Math.abs(Math.cos(a)) * 0.025 * S]);
    }
    const rimGeo = makeTaperedTube(rimPts, 0.028 * S, 16, 8, { closed: true, profile: 'round' });
    bodyPivot.add(markNamedPart(makeMesh('eyestalk_socket_rim', rimGeo, matBelly)));
    rimGeo.dispose();

    const upperLidGeo = makeCurvedPatch(L.rMainEye * 2.18, L.rMainEye * 0.78, 0.026 * S, 1 / (L.rMainEye * 1.15), 1 / (L.rMainEye * 1.6), { segX: 10, segY: 5, oval: 0.85 });
    const upperLid = markNamedPart(makeMesh('eyestalk_upper_eyelid', upperLidGeo, matBody));
    upperLid.position.set(0, eyeY + L.rMainEye * 0.68, eyeZ + L.rMainEye * 0.42);
    upperLid.rotation.x = -0.32;
    bodyPivot.add(upperLid);
    upperLidGeo.dispose();

    const lowerLidGeo = makeCurvedPatch(L.rMainEye * 1.96, L.rMainEye * 0.56, 0.022 * S, 1 / (L.rMainEye * 1.15), 1 / (L.rMainEye * 1.8), { segX: 10, segY: 4, oval: 0.82 });
    const lowerLid = makeMesh('eyestalk_lower_eyelid', lowerLidGeo, matBelly);
    lowerLid.position.set(0, eyeY - L.rMainEye * 0.68, eyeZ + L.rMainEye * 0.36);
    lowerLid.rotation.x = 0.28;
    bodyPivot.add(lowerLid);
    lowerLidGeo.dispose();

    const browGeo = makeTaperedTube([
        [-L.rMainEye * 1.25, eyeY + L.rMainEye * 0.85, eyeZ - 0.04 * S],
        [-L.rMainEye * 0.45, eyeY + L.rMainEye * 1.12, eyeZ + 0.06 * S],
        [0, eyeY + L.rMainEye * 0.94, eyeZ + 0.09 * S],
        [L.rMainEye * 0.45, eyeY + L.rMainEye * 1.12, eyeZ + 0.06 * S],
        [L.rMainEye * 1.25, eyeY + L.rMainEye * 0.85, eyeZ - 0.04 * S]
    ], [0.022 * S, 0.036 * S, 0.030 * S, 0.036 * S, 0.022 * S], 12, 7);
    bodyPivot.add(makeMesh('eyestalk_brow_ridge', browGeo, matPlate));
    browGeo.dispose();

    // 3. Articulated Fanged Maw (jaw_pivot)
    const upperGumGeo = makeTaperedTube([
        [-0.14 * S, -L.rBody * 0.30, L.rBody * 0.68],
        [-0.08 * S, -L.rBody * 0.27, L.rBody * 0.88],
        [0, -L.rBody * 0.25, L.rBody * 0.94],
        [0.08 * S, -L.rBody * 0.27, L.rBody * 0.88],
        [0.14 * S, -L.rBody * 0.30, L.rBody * 0.68]
    ], [0.022 * S, 0.030 * S, 0.032 * S, 0.030 * S, 0.022 * S], 10, 7);
    bodyPivot.add(makeMesh('eyestalk_upper_gum', upperGumGeo, matGum));
    upperGumGeo.dispose();

    const fangGeo = makeLatheProfile([
        [0, 0], [L.rFang, 0.004 * S], [L.rFang * 0.72, 0.034 * S], [L.rFang * 0.26, 0.064 * S], [0, 0.074 * S]
    ], 8);
    const upperFangOffsets = [
        [-0.095, -0.30, 0.82, 0.18, 0.14],
        [-0.042, -0.28, 0.91, 0.08, 0.06],
        [0.042, -0.28, 0.91, -0.08, 0.06],
        [0.095, -0.30, 0.82, -0.18, 0.14]
    ];
    upperFangOffsets.forEach(([fx, fy, fz, rz, rx], idx) => {
        const fMesh = makeMesh(`eyestalk_upper_fang_${idx + 1}`, fangGeo, matHorn);
        fMesh.position.set(fx * S, fy * L.rBody, fz * L.rBody);
        fMesh.rotation.set(Math.PI + rx, 0, rz);
        bodyPivot.add(fMesh);
    });

    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', bodyPivot, [0, -L.rBody * 0.48, L.rBody * 0.42], {
        role: 'jaw_open', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 36] }
    }));

    const lowerJawGeo = makeSmoothBlob(0.155 * S, {
        wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.4,
        scaleX: 1.18, scaleY: 0.56, scaleZ: 1.24, seed: 43
    });
    const lowerJaw = markNamedPart(makeMesh('eyestalk_lower_jaw', lowerJawGeo, matBody));
    lowerJaw.position.set(0, -0.04 * S, 0.11 * S);
    jawPivot.add(lowerJaw);
    lowerJawGeo.dispose();

    const lowerGumGeo = makeTaperedTube([
        [-0.12 * S, 0.005 * S, 0.08 * S],
        [-0.06 * S, 0.012 * S, 0.20 * S],
        [0, 0.016 * S, 0.24 * S],
        [0.06 * S, 0.012 * S, 0.20 * S],
        [0.12 * S, 0.005 * S, 0.08 * S]
    ], [0.018 * S, 0.025 * S, 0.026 * S, 0.025 * S, 0.018 * S], 10, 6);
    jawPivot.add(makeMesh('eyestalk_lower_gum', lowerGumGeo, matGum));
    lowerGumGeo.dispose();

    const tongueGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, scaleX: 1.05, scaleY: 0.42, scaleZ: 1.45, seed: 59 });
    const tongue = makeMesh('eyestalk_tongue', tongueGeo, matGum);
    tongue.position.set(0, 0.015 * S, 0.13 * S);
    jawPivot.add(tongue);
    tongueGeo.dispose();

    const lowerFangOffsets = [
        [-0.068, 0.005, 0.185, -0.14, -0.10],
        [0.068, 0.005, 0.185, 0.14, -0.10]
    ];
    lowerFangOffsets.forEach(([fx, fy, fz, rz, rx], idx) => {
        const lfMesh = makeMesh(`eyestalk_lower_fang_${idx + 1}`, fangGeo, matHorn);
        lfMesh.position.set(fx * S, fy * S, fz * S);
        lfMesh.rotation.set(rx, 0, rz);
        jawPivot.add(lfMesh);
    });
    fangGeo.dispose();

    // 4. Dorsal Carapace, Back-3/4 Polish & Hero Asymmetry
    const spineGeo = makeTaperedTube([
        [0, L.rBody * 0.86, 0.05 * S],
        [0, L.rBody * 0.72, -L.rBody * 0.62],
        [0, L.rBody * 0.18, -L.rBody * 0.94],
        [0, -L.rBody * 0.42, -L.rBody * 0.72]
    ], [0.042 * S, 0.056 * S, 0.050 * S, 0.036 * S], 10, 7, { profile: 'd_trim', normalHint: [0, 1, -1] });
    bodyPivot.add(makeMesh('eyestalk_dorsal_spine', spineGeo, matPlate));
    spineGeo.dispose();

    const porePts = [
        [0, L.rBody * 0.72, -L.rBody * 0.66],
        [0, L.rBody * 0.22, -L.rBody * 0.98],
        [0, -L.rBody * 0.24, -L.rBody * 0.88]
    ];
    const poreGeo = makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0));
    porePts.forEach((pt, i) => {
        const pore = makeMesh(`eyestalk_dorsal_pore_${i + 1}`, poreGeo, matGlow, false);
        pore.position.set(pt[0], pt[1], pt[2]);
        bodyPivot.add(pore);
    });
    poreGeo.dispose();

    if (hasArmoredPlates) {
        const plateDefs = [
            { y: L.rBody * 0.56, z: -L.rBody * 0.74, w: 0.34 * S, h: 0.16 * S, rx: -0.68 },
            { y: L.rBody * 0.16, z: -L.rBody * 0.96, w: 0.40 * S, h: 0.18 * S, rx: -0.14 },
            { y: -L.rBody * 0.26, z: -L.rBody * 0.84, w: 0.32 * S, h: 0.15 * S, rx: 0.42 }
        ];
        plateDefs.forEach((pd, i) => {
            const pGeo = makeCurvedPatch(pd.w, pd.h, 0.024 * S, 1 / (L.rBody * 0.95), 0.4, { segX: 8, segY: 4, oval: 0.75 });
            const plate = makeMesh(`eyestalk_back_plate_${i + 1}`, pGeo, matPlate);
            plate.position.set(0, pd.y, pd.z);
            plate.rotation.set(pd.rx, Math.PI, 0);
            bodyPivot.add(plate);
            pGeo.dispose();
        });

        // Asymmetric Hero Accent: Brass Ocular Half-Monocle on Left (+X) + Chitin Horn Spur on Right (-X)
        const monoclePts = [];
        for (let i = 0; i <= 10; i++) {
            const a = -0.35 * Math.PI + (i / 10) * Math.PI * 0.78;
            monoclePts.push([Math.cos(a) * (rRim + 0.022 * S), eyeY + Math.sin(a) * (rRim + 0.018 * S), eyeZ + 0.026 * S]);
        }
        const monocleGeo = makeTaperedTube(monoclePts, 0.016 * S, 10, 6);
        bodyPivot.add(markNamedPart(makeMesh('eyestalk_brass_monocle', monocleGeo, matHardware)));
        monocleGeo.dispose();

        const rivetGeo = makeLatheProfile([[0, 0], [0.014 * S, 0.002 * S], [0.012 * S, 0.010 * S], [0, 0.014 * S]], 6);
        for (const a of [-0.25 * Math.PI, 0.05 * Math.PI, 0.35 * Math.PI]) {
            const rv = makeMesh(`eyestalk_monocle_rivet_${Math.round(a * 10)}`, rivetGeo, matHardware);
            rv.position.set(Math.cos(a) * (rRim + 0.022 * S), eyeY + Math.sin(a) * (rRim + 0.018 * S), eyeZ + 0.036 * S);
            rv.rotation.x = Math.PI * 0.5;
            bodyPivot.add(rv);
        }
        rivetGeo.dispose();

        const spurGeo = makeTaperedTube([
            [-L.rBody * 0.52, L.rBody * 0.56, L.rBody * 0.36],
            [-L.rBody * 0.84, L.rBody * 0.74, L.rBody * 0.44],
            [-L.rBody * 0.96, L.rBody * 0.98, L.rBody * 0.34]
        ], [0.044 * S, 0.028 * S, 0.007 * S], 8, 6);
        bodyPivot.add(makeMesh('eyestalk_asymmetric_horn', spurGeo, matHorn));
        spurGeo.dispose();
    }

    // 5. Lateral Stabilizer Fins (fin_l_pivot / fin_r_pivot)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, [sgn * L.rBody * 0.92, -L.rBody * 0.14, -L.rBody * 0.08], {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-28, 28], z: [-24, 24] }
        }));
        buildCreatureFin(`eyestalk_fin_${side}`, null, matPlate, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.11 * S, zEnd: -0.11 * S,
            finSpan: L.finSpan, sweepBack: 0.16 * S, embed: 0.03 * S, rayMat: matGlow, parent: finPivot
        });
    }

    // 6. Crown of Eye Stalks (2 Articulated Hero Stalks + 2..6 Crown Stalks)
    const STALK_SLOTS = [
        { pivotSide: 'l', azDeg: 58, elDeg: 44, reach: 0.44, lift: 0.34, aim: [0.34, 0.14, 0.93] },
        { pivotSide: 'r', azDeg: -56, elDeg: 48, reach: 0.42, lift: 0.38, aim: [-0.32, 0.18, 0.93] },
        { pivotSide: null, azDeg: 102, elDeg: 54, reach: 0.46, lift: 0.30, aim: [0.68, 0.20, 0.70] },
        { pivotSide: null, azDeg: -104, elDeg: 50, reach: 0.45, lift: 0.26, aim: [-0.66, 0.16, 0.73] },
        { pivotSide: null, azDeg: 28, elDeg: 68, reach: 0.28, lift: 0.48, aim: [0.18, 0.34, 0.92] },
        { pivotSide: null, azDeg: -30, elDeg: 64, reach: 0.30, lift: 0.44, aim: [-0.20, 0.28, 0.94] },
        { pivotSide: null, azDeg: 146, elDeg: 46, reach: 0.42, lift: 0.32, aim: [0.46, 0.22, -0.86] },
        { pivotSide: null, azDeg: -144, elDeg: 50, reach: 0.40, lift: 0.36, aim: [-0.42, 0.25, -0.87] }
    ];

    const collarGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rStalkBase * 1.45, -0.015 * S], [L.rStalkBase * 1.32, 0.016 * S], [L.rStalkBase * 0.96, 0.034 * S], [0, 0.036 * S]
    ], 10);
    const podCupGeo = makeSmoothBlob(L.rMiniEye * 1.36, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.2, scaleX: 1.05, scaleY: 1.02, scaleZ: 1.18, seed: 71 });
    const miniNodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
    const upVec = new THREE.Vector3(0, 1, 0);

    for (let i = 0; i < L.stalkCount; i++) {
        const slot = STALK_SLOTS[i];
        const az = slot.azDeg * Math.PI / 180;
        const el = slot.elDeg * Math.PI / 180;
        const nx = Math.sin(az) * Math.cos(el);
        const ny = Math.sin(el);
        const nz = Math.cos(az) * Math.cos(el);

        const rootWorld = [nx * L.rBody * 0.94, ny * L.rBody * 0.88, nz * L.rBody * 0.92];
        const reach = slot.reach * L.stalkLen;
        const lift = slot.lift * L.stalkLen;
        const jitter = (rand() - 0.5) * 0.04 * S;

        let hostNode = bodyPivot;
        let originShift = [0, 0, 0];
        if (slot.pivotSide) {
            hostNode = markNamedPart(mountPivotAtLocal(`stalk_${slot.pivotSide}_pivot`, bodyPivot, rootWorld, {
                role: 'eyestalk_sway', order: 'YXZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-26, 26], y: [-30, 30], z: [-24, 24] }
            }));
            originShift = rootWorld;
        }

        const toLocal = (wx, wy, wz) => [wx - originShift[0], wy - originShift[1], wz - originShift[2]];
        const p0 = toLocal(rootWorld[0] - nx * 0.055 * S, rootWorld[1] - ny * 0.055 * S, rootWorld[2] - nz * 0.055 * S);
        const p1 = toLocal(rootWorld[0] + nx * reach * 0.42, rootWorld[1] + lift * 0.56, rootWorld[2] + nz * reach * 0.42);
        const p2 = toLocal(rootWorld[0] + nx * reach * 0.88 + jitter, rootWorld[1] + lift * 1.06, rootWorld[2] + nz * reach * 0.82);
        const p3 = toLocal(rootWorld[0] + nx * reach + jitter, rootWorld[1] + lift * 0.94, rootWorld[2] + nz * reach * 0.96 + slot.aim[2] * 0.04 * S);

        const collar = makeMesh(`eyestalk_collar_${i + 1}`, collarGeo, matBelly);
        const cPos = toLocal(rootWorld[0], rootWorld[1], rootWorld[2]);
        collar.position.set(cPos[0], cPos[1], cPos[2]);
        collar.quaternion.setFromUnitVectors(upVec, new THREE.Vector3(nx, ny, nz).normalize());
        hostNode.add(collar);

        const stemGeo = makeTaperedTube([p0, p1, p2, p3], [L.rStalkBase * 1.05, L.rStalkBase * 0.72, L.rStalkBase * 0.54, L.rStalkBase * 0.68], 10, 7);
        hostNode.add(markNamedPart(makeMesh(`eyestalk_stem_${i + 1}`, stemGeo, matBody)));
        stemGeo.dispose();

        const podGroup = makeGroup(`eyestalk_pod_${i + 1}`);
        podGroup.position.set(p3[0], p3[1], p3[2]);
        podGroup.lookAt(p3[0] + slot.aim[0], p3[1] + slot.aim[1], p3[2] + slot.aim[2]);

        const podCup = makeMesh(`eyestalk_pod_cup_${i + 1}`, podCupGeo, matBody);
        podCup.position.set(0, 0, -L.rMiniEye * 0.24);
        podGroup.add(podCup);

        const miniEye = buildStylizedEye(`stalk_eye_${i + 1}`, {
            radius: L.rMiniEye, irisColor: glowHex, scleraColor: '#F3F7FB',
            pupilShape: 'round', highlightStyle: 'single', depthScale: 0.9,
            showLash: false, showEyelid: false
        });
        miniEye.group.position.set(0, 0, L.rMiniEye * 0.42);
        podGroup.add(miniEye.group);

        const podNode = makeMesh(`eyestalk_pod_node_${i + 1}`, miniNodeGeo, matGlow, false);
        podNode.position.set(0, L.rMiniEye * 1.24, -L.rMiniEye * 0.16);
        podGroup.add(podNode);

        hostNode.add(podGroup);
    }
    collarGeo.dispose();
    podCupGeo.dispose();
    miniNodeGeo.dispose();

    // 7. Skinned Propulsion Tail (tail_pivot -> tail_1..3_bone)
    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, -L.rBody * 0.46, -L.rBody * 0.48], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 25], y: [-35, 35] }
    }));
    const tailRig = makeSkinnedTube('eyestalk_propulsion_tail', [
        [0, 0.05 * S, 0.10 * S],
        [0, -0.06 * S, -L.tailLen * 0.28],
        [0, -0.14 * S, -L.tailLen * 0.66],
        [0, -0.06 * S, -L.tailLen]
    ], [0.095 * S, 0.068 * S, 0.044 * S, 0.024 * S], matBody, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 14, radialSeg: 8
    });
    for (const b of tailRig.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-24, 24], y: [-34, 34] } });
    }
    buildCreatureFin('eyestalk_caudal_fluke', null, matPlate, {
        scale: S, placement: 'caudal', zStart: 0.09 * S, zEnd: -0.09 * S,
        finSpan: L.finSpan * 0.85, sweepBack: 0.18 * S, embed: 0.025 * S, rayMat: matGlow, parent: tailRig.tipBone
    });

    // 8. Standard Sockets & Analytical Colliders
    addSocket('head_top', bodyPivot, [0, L.rBody * 0.98, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.02 * S, 0.24 * S], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(bodyPivot, { name: 'col_eyestalk_body', type: 'sphere', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(tailPivot, { name: 'col_eyestalk_tail', type: 'capsule', axis: 'z', parentNode: tailPivot, layer: 'creature' });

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