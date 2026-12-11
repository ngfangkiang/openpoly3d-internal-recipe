// Asset: fluffy_sheep | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02a_pet_companion) | Rig: quadruped_creature | Vinyl Chibi Pasture Sheep
// Features: Cloud wool puffs, kawaii synced facial morphs, floppy ears, optional ram horns & pastoral brass bell

export const meta = {
    id: 'fluffy_sheep',
    name: 'Fluffy Pasture Sheep',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['sheep', 'lamb', 'ram', 'pet', 'farm', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_cream', options: ['meadow_cream', 'valais_blacknose', 'cotton_pastel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.27, min: 0.23, max: 0.31, step: 0.02 },
        fleeceStyle: { type: 'select', group: 'structure', default: 'fluffy_cloud', options: ['fluffy_cloud', 'sheared_trim', 'curled_ram'] },
        hasCollarBell: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fluffy Meadow Sheep', values: { colorway: 'meadow_cream', accentColor: '', bodyLength: 0.27, fleeceStyle: 'fluffy_cloud', hasCollarBell: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Spring Lamb', values: { colorway: 'meadow_cream', accentColor: '', bodyLength: 0.23, fleeceStyle: 'sheared_trim', hasCollarBell: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Highland Ram', values: { colorway: 'valais_blacknose', accentColor: '', bodyLength: 0.31, fleeceStyle: 'curled_ram', hasCollarBell: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Dreamer', values: { colorway: 'cotton_pastel', accentColor: '#00E5FF', bodyLength: 0.27, fleeceStyle: 'fluffy_cloud', hasCollarBell: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Sheared Barn Sheep', values: { colorway: 'valais_blacknose', accentColor: '#FF9E2C', bodyLength: 0.29, fleeceStyle: 'sheared_trim', hasCollarBell: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['shepherd_meadow_dog', 'wooden_pasture_fence', 'woven_wool_basket', 'cozy_hay_trough'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeLatheProfile, makeSmoothBlob, makeRoundedBox, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_cream', 'valais_blacknose', 'cotton_pastel'], 'meadow_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.31, 0.27);
    const fleeceStyle = pick(options.fleeceStyle, ['fluffy_cloud', 'sheared_trim', 'curled_ram'], 'fluffy_cloud');
    const hasCollarBell = options.hasCollarBell !== undefined ? Boolean(options.hasCollarBell) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, fleeceStyle, hasCollarBell, nightMode, scale: S });

    const PALETTES = {
        meadow_cream: { fleece: '#FFF6E5', belly: '#F2E5CE', face: '#F4C6A8', earInner: '#F5A3A3', hoof: '#4A4340', horn: '#C9B38C', collar: '#C93B4B', bell: '#D4A24C', glow: '#FF9E2C' },
        valais_blacknose: { fleece: '#EEF5FB', belly: '#DCE4EC', face: '#3D424B', earInner: '#686E7A', hoof: '#2B2F36', horn: '#B8A07A', collar: '#3B8C5A', bell: '#D4A24C', glow: '#FF9E2C' },
        cotton_pastel: { fleece: '#F6EBF8', belly: '#FFF6E5', face: '#F7D2BA', earInner: '#FF9EAA', hoof: '#5C5266', horn: '#E2C285', collar: '#2F6FD6', bell: '#E6B84C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.meadow_cream;
    const bellGlowHex = resolveHex(accentColor, pal.glow);

    const isFluffy = fleeceStyle === 'fluffy_cloud' || fleeceStyle === 'curled_ram';
    const hasHorns = fleeceStyle === 'curled_ram';

    const L = strictLayout({
        S,
        craniumH: 0.195 * S,
        headLen: 0.205 * S,
        craniumW: 0.222 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: (isFluffy ? 0.106 : 0.094) * S,
        chestRy: (isFluffy ? 0.100 : 0.090) * S,
        legLen: 0.102 * S,
        hipY: 0.152 * S,
        frontZ: bodyLength * 0.29 * S,
        rearZ: -bodyLength * 0.29 * S,
        rEye: 0.138 * 0.195 * S,
        rBell: 0.022 * S
    });

    const matFleece = makeMat('mat_sheep_fleece', 'primary_surface', { color: pal.fleece, roughness: 0.88, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matBelly = makeMat('mat_sheep_belly', 'secondary_trim', { color: pal.belly, roughness: 0.86, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matFace = makeMat('mat_sheep_face', 'organic_skin', { color: pal.face, roughness: 0.44, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matEarInner = makeMat('mat_sheep_ear_inner', 'organic_skin', { color: pal.earInner, roughness: 0.50, metalness: 0.0 });
    const matHoof = makeMat('mat_sheep_hoof', 'secondary_trim', { color: pal.hoof, roughness: 0.34, metalness: 0.06 });
    const matHorn = makeMat('mat_sheep_horn', 'organic_skin', { color: pal.horn, roughness: 0.62, metalness: 0.04, microKind: 'horn_bone' });
    const matEye = makeMat('mat_sheep_eye', 'glass_clear', { color: '#1A1D24', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_sheep_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matNose = makeMat('mat_sheep_nose', 'organic_skin', { color: '#3A3236', roughness: 0.38, metalness: 0.04 });
    const matBlush = makeMat('mat_sheep_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matCollar = makeMat('mat_sheep_collar', 'cloth_accent', { color: pal.collar, roughness: 0.72, metalness: 0.04, microKind: 'cloth_fold' });
    const matBell = makeMat('mat_sheep_bell', 'emissive_core', {
        color: pal.bell, roughness: 0.24, metalness: 0.54,
        emissive: bellGlowHex, emissiveIntensity: nightMode ? 1.30 : 0.12,
        dayEmissive: bellGlowHex, dayEmissiveIntensity: 0.12, nightEmissive: bellGlowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sheep_fleece) matByName.mat_sheep_fleece.color.set(p.fleece);
        if (matByName.mat_sheep_belly) matByName.mat_sheep_belly.color.set(p.belly);
        if (matByName.mat_sheep_face) matByName.mat_sheep_face.color.set(p.face);
        if (matByName.mat_sheep_ear_inner) matByName.mat_sheep_ear_inner.color.set(p.earInner);
        if (matByName.mat_sheep_hoof) matByName.mat_sheep_hoof.color.set(p.hoof);
        if (matByName.mat_sheep_horn) matByName.mat_sheep_horn.color.set(p.horn);
        if (matByName.mat_sheep_collar) matByName.mat_sheep_collar.color.set(p.collar);
        if (matByName.mat_sheep_bell) {
            matByName.mat_sheep_bell.color.set(p.bell);
            setDayEmissive(matByName.mat_sheep_bell, g, 0.12);
            setNightEmissive(matByName.mat_sheep_bell, g, 1.30);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-28, 28], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.97, 1.00, 0.014 * S, { dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08 });
    bodyPivot.add(markNamedPart(makeMesh('sheep_torso', torsoSpec.makeTorsoGeo(), matFleece)));

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.30, L.torsoLen * 0.60, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.85 });
    const bellyPatch = makeMesh('sheep_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.82);
    const ruffSpecs = [
        { name: 'sheep_ruff_c', pos: [0, sFront.cy - sFront.ry * 0.12, L.halfL * 0.84], r: 0.056 * S, sx: 1.18, sy: 0.92, sz: 0.86 },
        { name: 'sheep_ruff_l', pos: [0.056 * S, sFront.cy + 0.01 * S, L.halfL * 0.72], r: 0.048 * S, sx: 1.05, sy: 0.95, sz: 0.95 },
        { name: 'sheep_ruff_r', pos: [-0.056 * S, sFront.cy + 0.01 * S, L.halfL * 0.72], r: 0.048 * S, sx: 1.05, sy: 0.95, sz: 0.95 }
    ];
    for (const rf of ruffSpecs) {
        const g = makeSmoothBlob(rf.r, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.6, scaleX: rf.sx, scaleY: rf.sy, scaleZ: rf.sz, seed: Math.floor(rand() * 999) });
        const m = makeMesh(rf.name, g, matFleece);
        m.position.set(rf.pos[0], rf.pos[1], rf.pos[2]);
        m.rotation.set((rand() - 0.5) * 0.10, (rand() - 0.5) * 0.10, (rand() - 0.5) * 0.10);
        bodyPivot.add(m);
        g.dispose();
    }

    if (isFluffy) {
        const cloudPuffs = [
            { name: 'sheep_wool_dorsal_f', z: L.halfL * 0.34, ang: 0, r: 0.062 * S, sx: 1.24, sy: 0.82, sz: 1.12 },
            { name: 'sheep_wool_dorsal_m', z: -L.halfL * 0.06, ang: 0, r: 0.066 * S, sx: 1.28, sy: 0.84, sz: 1.18 },
            { name: 'sheep_wool_dorsal_r', z: -L.halfL * 0.52, ang: 0, r: 0.060 * S, sx: 1.22, sy: 0.86, sz: 1.08 },
            { name: 'sheep_wool_flank_fl', z: L.halfL * 0.32, ang: 1.18, r: 0.056 * S, sx: 0.92, sy: 1.02, sz: 1.15 },
            { name: 'sheep_wool_flank_fr', z: L.halfL * 0.32, ang: -1.18, r: 0.056 * S, sx: 0.92, sy: 1.02, sz: 1.15 },
            { name: 'sheep_wool_flank_ml', z: -L.halfL * 0.10, ang: 1.32, r: 0.060 * S, sx: 0.90, sy: 1.04, sz: 1.20 },
            { name: 'sheep_wool_flank_mr', z: -L.halfL * 0.10, ang: -1.32, r: 0.060 * S, sx: 0.90, sy: 1.04, sz: 1.20 },
            { name: 'sheep_wool_flank_rl', z: -L.halfL * 0.54, ang: 1.15, r: 0.055 * S, sx: 0.94, sy: 1.00, sz: 1.10 },
            { name: 'sheep_wool_flank_rr', z: -L.halfL * 0.54, ang: -1.15, r: 0.055 * S, sx: 0.94, sy: 1.00, sz: 1.10 },
            { name: 'sheep_wool_rump_l', z: -L.halfL * 0.82, ang: 0.58, r: 0.052 * S, sx: 1.04, sy: 0.96, sz: 0.92 },
            { name: 'sheep_wool_rump_r', z: -L.halfL * 0.82, ang: -0.58, r: 0.052 * S, sx: 1.04, sy: 0.96, sz: 0.92 },
            { name: 'sheep_wool_saddle_top', z: L.halfL * 0.10, ang: 0.48, r: 0.050 * S, sx: 1.12, sy: 0.78, sz: 1.06 }
        ];
        for (const pf of cloudPuffs) {
            const pSurf = torsoSpec.evalSurfaceAt(pf.z, pf.ang, -pf.r * 0.36);
            const g = makeSmoothBlob(pf.r, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.8, scaleX: pf.sx, scaleY: pf.sy, scaleZ: pf.sz, seed: Math.floor(rand() * 9999) });
            const m = makeMesh(pf.name, g, matFleece);
            m.position.set(pSurf[0], pSurf[1], pSurf[2]);
            m.rotation.set((rand() - 0.5) * 0.12, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.12);
            bodyPivot.add(m);
            g.dispose();
        }
    }

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.44, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.058 * S, 0.036 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-24, 24], y: [-42, 42], z: [-18, 18] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.10, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('sheep_head', headGeo, matFace));
    headPivot.add(headMesh);
    headGeo.dispose();

    const crownTufts = [
        { name: 'sheep_crown_tuft_c', pos: [0.008 * S, L.craniumH * 0.46, 0.016 * S], r: 0.056 * S, sx: 1.24, sy: 0.84, sz: 1.08, rotZ: 0.12 },
        { name: 'sheep_crown_tuft_l', pos: [0.048 * S, L.craniumH * 0.38, 0.008 * S], r: 0.044 * S, sx: 1.12, sy: 0.88, sz: 1.04, rotZ: 0.24 },
        { name: 'sheep_crown_tuft_r', pos: [-0.042 * S, L.craniumH * 0.40, 0.002 * S], r: 0.040 * S, sx: 1.08, sy: 0.85, sz: 1.02, rotZ: -0.14 }
    ];
    for (const ct of crownTufts) {
        const g = makeSmoothBlob(ct.r, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.7, scaleX: ct.sx, scaleY: ct.sy, scaleZ: ct.sz, seed: Math.floor(rand() * 999) });
        const m = makeMesh(ct.name, g, matFleece);
        m.position.set(ct.pos[0], ct.pos[1], ct.pos[2]);
        m.rotation.z = ct.rotZ;
        headPivot.add(m);
        g.dispose();
    }

    const eyeGeo = new THREE.SphereGeometry(L.rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(L.rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(L.rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`sheep_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`sheep_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-L.rEye * 0.24, L.rEye * 0.28, L.rEye * 0.42);
        const clB = makeMesh(`sheep_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(L.rEye * 0.24, -L.rEye * 0.22, L.rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -L.rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.30, scaleY: 0.80, scaleZ: 0.72 });
    const noseMesh = makeMesh('sheep_nose', noseGeo, matNose, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.16, scaleY: 0.86, scaleZ: 0.76 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`sheep_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`sheep_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 40, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    const earOuterGeo = makeBeveledExtrude([[-0.032 * S, 0], [0.032 * S, 0], [0.022 * S, 0.088 * S], [-0.022 * S, 0.088 * S]], 0.020 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.016 * S });
    const earInnerGeo = makeBeveledExtrude([[-0.018 * S, 0.012 * S], [0.018 * S, 0.012 * S], [0.012 * S, 0.072 * S], [-0.012 * S, 0.072 * S]], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.086 * S, 0.036 * S, 0.005 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-28, 28] }
        });
        const droopZ = side === 'l' ? -1.82 : -2.02;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.10, sgn * 0.14, sgn * droopZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`sheep_ear_${side}`, earOuterGeo, matFace);
        earMesh.position.set(0, -0.016 * S, 0);
        const innerMesh = makeMesh(`sheep_ear_inner_${side}`, earInnerGeo, matEarInner, false);
        innerMesh.position.set(0, -0.014 * S, 0.009 * S);
        earOff.add(earMesh, innerMesh);
    }
    earOuterGeo.dispose(); earInnerGeo.dispose();

    if (hasHorns) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.007 * S, 6, 12);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hornPts = [
                [sgn * 0.056 * S, 0.072 * S, 0.002 * S],
                [sgn * 0.108 * S, 0.098 * S, -0.032 * S],
                [sgn * 0.142 * S, 0.058 * S, -0.068 * S],
                [sgn * 0.144 * S, -0.004 * S, -0.044 * S],
                [sgn * 0.128 * S, -0.016 * S, 0.014 * S],
                [sgn * 0.114 * S, 0.018 * S, 0.034 * S]
            ];
            const hornGeo = makeTaperedTube(hornPts, [0.022 * S, 0.020 * S, 0.017 * S, 0.014 * S, 0.010 * S, 0.005 * S], 18, 8, { profile: 'round' });
            headPivot.add(makeMesh(`sheep_horn_${side}`, hornGeo, matHorn));
            hornGeo.dispose();

            const ring = makeMesh(`sheep_horn_ring_${side}`, ringGeo, matHorn);
            ring.position.set(sgn * 0.064 * S, 0.076 * S, -0.004 * S);
            ring.rotation.set(0.25, sgn * 0.85, 0);
            headPivot.add(ring);
        }
        ringGeo.dispose();
    }

    if (hasCollarBell) {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.088 * S, 0.036 * S - Math.cos(a) * 0.022 * S, L.halfL * 0.66 + Math.cos(a) * 0.076 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('sheep_collar', collarGeo, matCollar));
        collarGeo.dispose();

        const bellGeo = makeLatheProfile([
            [0, 0.014 * S],
            [0.011 * S, 0.014 * S],
            [0.016 * S, 0.004 * S],
            [L.rBell, -0.018 * S],
            [L.rBell * 0.82, -0.020 * S],
            [0, -0.016 * S]
        ], 12);
        const bell = makeMesh('sheep_collar_bell', bellGeo, matBell, false);
        bell.position.set(0.012 * S, -0.006 * S, L.halfL * 0.66 + 0.084 * S);
        bell.rotation.z = -0.08;
        bodyPivot.add(bell);
        bellGeo.dispose();

        const clapperGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
        const clapper = makeMesh('sheep_bell_clapper', clapperGeo, matHoof, false);
        clapper.position.set(0.011 * S, -0.024 * S, L.halfL * 0.66 + 0.084 * S);
        bodyPivot.add(clapper);
        clapperGeo.dispose();

        const bowLoopGeo = makeRoundedBox(0.026 * S, 0.016 * S, 0.012 * S, 0.006 * S, 2, 2.2);
        const bowL = makeMesh('sheep_bow_l', bowLoopGeo, matCollar);
        bowL.position.set(0.056 * S, 0.012 * S, L.halfL * 0.66 + 0.072 * S);
        bowL.rotation.set(0, 0.55, 0.28);
        const bowR = makeMesh('sheep_bow_r', bowLoopGeo, matCollar);
        bowR.position.set(0.032 * S, 0.018 * S, L.halfL * 0.66 + 0.082 * S);
        bowR.rotation.set(0, 0.55, -0.22);
        const knotGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
        const bowKnot = makeMesh('sheep_bow_knot', knotGeo, matCollar);
        bowKnot.position.set(0.044 * S, 0.015 * S, L.halfL * 0.66 + 0.078 * S);
        bodyPivot.add(bowL, bowR, bowKnot);
        bowLoopGeo.dispose(); knotGeo.dispose();
    }

    const hoofGeo = makeRoundedBox(0.048 * S, 0.032 * S, 0.056 * S, 0.013 * S, 2, 2.25);
    const cuffGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15 });
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.024 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matFace, {
                upperLen: pairLegLen * 0.54, lowerLen: pairLegLen * 0.46,
                rTop: 0.033 * S, rJoint: 0.027 * S, rEnd: 0.023 * S, chubbyFlare: 0.20, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.58), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const cuff = makeMesh(`sheep_ankle_${prefix}${side}`, cuffGeo, matFleece);
            cuff.position.set(0, -pairLegLen * 0.14, 0);
            leg.upperBone.add(cuff);

            const hoof = makeMesh(`sheep_hoof_${prefix}${side}`, hoofGeo, matHoof);
            hoof.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.006 * S);
            leg.lowerBone.add(hoof);
        }
    }
    hoofGeo.dispose(); cuffGeo.dispose();

    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);
    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.015 * S, -L.halfL * 0.82], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailRes = makeSkinnedTube('sheep_tail', [[0, 0, 0], [0, -0.010 * S, -0.040 * S], [0, -0.026 * S, -0.072 * S]], [0.026 * S, 0.038 * S, 0.022 * S], matFleece, { boneCount: 3, bonePrefix: 'tail', parent: tailPivot });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.52, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.035 * S, L.headLen * 0.52], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_sheep_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((legPairLens.f + legPairLens.r) * 0.5).toFixed(4)),
            frontLegLength: Number(legPairLens.f.toFixed(4)),
            rearLegLength: Number(legPairLens.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4))
        }
    });
}