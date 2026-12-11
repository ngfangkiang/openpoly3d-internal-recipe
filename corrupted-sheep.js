// Asset: corrupted_sheep | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Chibi vinyl corrupted sheep with dark fleece, ram horns, glowing blight crystals, and unified quadruped rig.

export const meta = {
    id: 'corrupted_sheep',
    name: 'Corrupted Sheep',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'sheep', 'corrupted', 'dark_fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'void_blight', options: ['void_blight', 'abyssal_frost', 'ashen_ember'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.24, max: 0.32, step: 0.02 },
        hornStyle: { type: 'select', group: 'structure', default: 'curled_ram', options: ['curled_ram', 'cracked_stub', 'twin_crown'] },
        hasBlightCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Void Blight Sheep',
            values: { colorway: 'void_blight', accentColor: '', bodyLength: 0.28, hornStyle: 'curled_ram', hasBlightCrystals: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Cursed Lamb',
            values: { colorway: 'void_blight', accentColor: '', bodyLength: 0.24, hornStyle: 'cracked_stub', hasBlightCrystals: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Blight Ram',
            values: { colorway: 'ashen_ember', accentColor: '', bodyLength: 0.32, hornStyle: 'twin_crown', hasBlightCrystals: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Abyssal Night Ram',
            values: { colorway: 'abyssal_frost', accentColor: '#00E5FF', bodyLength: 0.30, hornStyle: 'twin_crown', hasBlightCrystals: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Stub-Horned Blight',
            values: { colorway: 'void_blight', accentColor: '#FF9E2C', bodyLength: 0.26, hornStyle: 'cracked_stub', hasBlightCrystals: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['cursed_shepherd_staff', 'blighted_pasture_fence', 'void_crystal_trough', 'corrupted_barn_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch, makeConformedSaddlePad,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeSmoothBlob, makeRoundedBox, makeCanvasDecal, mountSurfaceDecal,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['void_blight', 'abyssal_frost', 'ashen_ember'], 'void_blight');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.24, 0.32, 0.28);
    const hornStyle = pick(options.hornStyle, ['curled_ram', 'cracked_stub', 'twin_crown'], 'curled_ram');
    const hasBlightCrystals = options.hasBlightCrystals !== undefined ? Boolean(options.hasBlightCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornStyle, hasBlightCrystals, nightMode, scale: S });

    const PALETTES = {
        void_blight: {
            fleece: '#363244', fleeceLight: '#4E4761', skin: '#C9C0B6', horn: '#282530',
            collar: '#7E2A3F', metal: '#C49442', blush: '#B4729C', glow: '#FF3B6B', crystal: '#8E2852'
        },
        abyssal_frost: {
            fleece: '#2C3D4D', fleeceLight: '#435C73', skin: '#CFDCE6', horn: '#222B36',
            collar: '#2F5586', metal: '#B8C4D0', blush: '#7FA8C9', glow: '#00E5FF', crystal: '#246C8C'
        },
        ashen_ember: {
            fleece: '#3B302D', fleeceLight: '#574640', skin: '#D4C3B0', horn: '#261E1C',
            collar: '#7A3422', metal: '#D4A24C', blush: '#C97B63', glow: '#FF9E2C', crystal: '#9A4820'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.void_blight;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.215 * S,
        craniumW: 0.228 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.114 * S,
        chestRy: 0.106 * S,
        legLen: 0.112 * S,
        hipY: 0.155 * S,
        frontZ: bodyLength * 0.29 * S,
        rearZ: -bodyLength * 0.29 * S,
        rEye: 0.028 * S,
        rMedallion: 0.024 * S
    });

    const matFleece = makeMat('mat_sheep_fleece', 'cloth_accent', {
        color: pal.fleece, roughness: 0.89, metalness: 0.02, microKind: 'cloth_fold',
        aoShadowTint: 'plum_vinyl', airbrushGradient: 0.09
    });
    const matFleeceLight = makeMat('mat_sheep_fleece_light', 'cloth_accent', {
        color: pal.fleeceLight, roughness: 0.87, metalness: 0.02, microKind: 'cloth_fold',
        aoShadowTint: 'plum_vinyl', airbrushGradient: 0.07
    });
    const matSkin = makeMat('mat_sheep_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.46, metalness: 0.02,
        aoShadowTint: 'plum_vinyl', airbrushGradient: 0.08
    });
    const matHorn = makeMat('mat_sheep_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.68, metalness: 0.06, microKind: 'horn_bone'
    });
    const matCollar = makeMat('mat_sheep_collar', 'cloth_accent', {
        color: pal.collar, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matMetal = makeMat('mat_sheep_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.84
    });
    const matEye = makeMat('mat_sheep_eye', 'glass_clear', {
        color: '#17151E', roughness: 0.08, metalness: 0.12
    });
    const matBlush = makeMat('mat_sheep_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.50, metalness: 0.0
    });
    const matGlow = makeMat('mat_sheep_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCrystal = makeMat('mat_sheep_crystal', 'emissive_core', {
        color: pal.crystal, roughness: 0.14, metalness: 0.22,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const matCatchlight = makeMat('mat_sheep_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });

    const matRuneDecal = makeCanvasDecal('mat_sheep_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#241D2B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.20);
        ctx.lineTo(w * 0.5, h * 0.80);
        ctx.moveTo(w * 0.26, h * 0.42);
        ctx.lineTo(w * 0.5, h * 0.66);
        ctx.lineTo(w * 0.74, h * 0.42);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.void_blight;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sheep_fleece) matByName.mat_sheep_fleece.color.set(p.fleece);
        if (matByName.mat_sheep_fleece_light) matByName.mat_sheep_fleece_light.color.set(p.fleeceLight);
        if (matByName.mat_sheep_skin) matByName.mat_sheep_skin.color.set(p.skin);
        if (matByName.mat_sheep_horn) matByName.mat_sheep_horn.color.set(p.horn);
        if (matByName.mat_sheep_collar) matByName.mat_sheep_collar.color.set(p.collar);
        if (matByName.mat_sheep_metal) matByName.mat_sheep_metal.color.set(p.metal);
        if (matByName.mat_sheep_blush) matByName.mat_sheep_blush.color.set(p.blush);
        if (matByName.mat_sheep_glow) {
            matByName.mat_sheep_glow.color.set(g);
            setDayEmissive(matByName.mat_sheep_glow, g, 0.75);
            setNightEmissive(matByName.mat_sheep_glow, g, 1.55);
        }
        if (matByName.mat_sheep_crystal) {
            matByName.mat_sheep_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_sheep_crystal, g, 0.28);
            setNightEmissive(matByName.mat_sheep_crystal, g, 1.25);
        }
        if (matByName.mat_sheep_rune_decal) {
            setDayEmissive(matByName.mat_sheep_rune_decal, g, 0.35);
            setNightEmissive(matByName.mat_sheep_rune_decal, g, 1.15);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 1.0, 0.015 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    const torsoMesh = markNamedPart(makeMesh('sheep_torso', torsoGeo, matFleece));
    bodyPivot.add(torsoMesh);
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.82);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.84);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.62, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.85 });
    const bellyPatch = makeMesh('sheep_belly_patch', bellyGeo, matFleeceLight);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const dorsalVeinGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.62, L.halfL * 0.52, {
        segZ: 12, segA: 10, spanAngleDeg: 44, thickness: 0.0025 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('sheep_blight_vein', dorsalVeinGeo, matFleeceLight));
    dorsalVeinGeo.dispose();

    const puffSpecs = [
        [0, 0.056, 0.068, 0.072, 1.15, 0.92, 1.05, true],
        [0.074, 0.036, 0.036, 0.064, 0.95, 0.98, 1.12, false],
        [-0.074, 0.038, 0.032, 0.064, 0.95, 0.98, 1.12, false],
        [0.076, 0.022, -0.054, 0.066, 0.98, 0.96, 1.10, true],
        [-0.076, 0.024, -0.058, 0.066, 0.98, 0.96, 1.10, false],
        [0, 0.066, -0.038, 0.072, 1.18, 0.88, 1.12, false],
        [0, 0.028, -0.105, 0.068, 1.15, 0.96, 0.92, true],
        [0, -0.014, 0.102, 0.066, 1.12, 0.95, 0.88, true]
    ];
    for (let i = 0; i < puffSpecs.length; i++) {
        const [px, py, pz, rPuff, sx, sy, sz, isLight] = puffSpecs[i];
        const pGeo = makeSmoothBlob(rPuff * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 100 + i * 17 });
        const puff = makeMesh(`sheep_wool_puff_${i + 1}`, pGeo, isLight ? matFleeceLight : matFleece);
        puff.position.set(px * S, py * S, pz * S);
        puff.rotation.set((rand() - 0.5) * 0.12, (rand() - 0.5) * 0.16, (rand() - 0.5) * 0.12);
        bodyPivot.add(puff);
        pGeo.dispose();
    }

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.44, L.halfL * 0.70], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.056 * S, 0.034 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.09, snoutProtrude: 0.12, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('sheep_head', headGeo, matSkin));
    headPivot.add(headMesh);
    headGeo.dispose();

    const crownSpecs = [
        [0, 0.082, 0.010, 0.054, 1.24, 0.78, 1.05, false],
        [0.036, 0.074, -0.012, 0.044, 1.0, 0.82, 1.0, true],
        [-0.038, 0.072, -0.016, 0.044, 1.0, 0.82, 1.0, false],
        [0, 0.052, -0.058, 0.052, 1.18, 0.90, 0.95, true]
    ];
    for (let i = 0; i < crownSpecs.length; i++) {
        const [cx, cy, cz, rC, sx, sy, sz, isLight] = crownSpecs[i];
        const cGeo = makeSmoothBlob(rC * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.3, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 310 + i * 19 });
        const crownPuff = makeMesh(`sheep_crown_wool_${i + 1}`, cGeo, isLight ? matFleeceLight : matFleece);
        crownPuff.position.set(cx * S, cy * S, cz * S);
        headPivot.add(crownPuff);
        cGeo.dispose();
    }

    const eyeGeo = new THREE.SphereGeometry(L.rEye, 12, 10);
    eyeGeo.scale(0.96, 1.04, 0.52);
    const pupilGeo = makeRoundedBox(L.rEye * 1.08, L.rEye * 0.34, L.rEye * 0.24, L.rEye * 0.08, 2, 2.2);
    const clGeo = new THREE.SphereGeometry(L.rEye * 0.20, 8, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`sheep_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const pupil = makeMesh(`sheep_pupil_${side}`, pupilGeo, matGlow, false);
        pupil.position.set(0, 0, L.rEye * 0.44);
        const cl = makeMesh(`sheep_eye_cl_${side}`, clGeo, matCatchlight, false);
        cl.position.set(-L.rEye * 0.24, L.rEye * 0.28, L.rEye * 0.46);
        eyeM.add(pupil, cl);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 29, elevationDeg: -2, normalOffset: -L.rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); pupilGeo.dispose(); clGeo.dispose();

    const noseGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.32, scaleY: 0.80, scaleZ: 0.76 });
    const noseMesh = makeMesh('sheep_nose', noseGeo, matHorn, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.15, scaleY: 0.86, scaleZ: 0.76 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`sheep_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matSkin);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.32, scaleY: 0.70, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`sheep_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, 0.056 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    });
    const chinGeo = makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.05 });
    const chinMesh = makeMesh('sheep_lower_jaw', chinGeo, matSkin);
    chinMesh.position.set(0, -0.006 * S, 0.022 * S);
    jawPivot.add(chinMesh);
    chinGeo.dispose();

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

    const earGeo = makeBeveledExtrude(
        [[-0.024 * S, 0], [0.024 * S, 0], [0.032 * S, -0.055 * S], [0, -0.095 * S], [-0.032 * S, -0.055 * S]],
        0.018 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.014 * S }
    );
    const earTagGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.007 * S, 0.003 * S, 2, 2.2);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.098 * S, 0.024 * S, -0.004 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-28, 28] }
        });
        const tiltZ = side === 'l' ? 0.56 : -0.34;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.10, sgn * 0.14, tiltZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`sheep_ear_${side}`, earGeo, matSkin);
        earMesh.position.set(0, 0.012 * S, 0);
        earOff.add(earMesh);
        if (side === 'r') {
            const tag = makeMesh('sheep_ear_tag', earTagGeo, matMetal);
            tag.position.set(-0.014 * S, -0.048 * S, 0.006 * S);
            tag.rotation.z = -0.22;
            earOff.add(tag);
        }
    }
    earGeo.dispose(); earTagGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        if (hornStyle === 'curled_ram') {
            const pts = side === 'l'
                ? [[sgn * 0.052 * S, 0.068 * S, 0.008 * S], [sgn * 0.096 * S, 0.114 * S, -0.022 * S], [sgn * 0.132 * S, 0.088 * S, -0.064 * S], [sgn * 0.136 * S, 0.028 * S, -0.046 * S], [sgn * 0.116 * S, 0.018 * S, 0.008 * S]]
                : [[sgn * 0.052 * S, 0.068 * S, 0.008 * S], [sgn * 0.094 * S, 0.112 * S, -0.022 * S], [sgn * 0.128 * S, 0.084 * S, -0.060 * S], [sgn * 0.130 * S, 0.046 * S, -0.042 * S]];
            const rads = side === 'l' ? [0.025 * S, 0.021 * S, 0.017 * S, 0.013 * S, 0.008 * S] : [0.025 * S, 0.021 * S, 0.017 * S, 0.014 * S];
            const hGeo = makeTaperedTube(pts, rads, 18, 8, { profile: 'round', capEnds: true });
            headPivot.add(markNamedPart(makeMesh(`sheep_horn_${side}`, hGeo, matHorn)));
            hGeo.dispose();
            if (side === 'r') {
                const crackGeo = makeRoundedBox(0.024 * S, 0.012 * S, 0.024 * S, 0.004 * S, 2, 2.1);
                const crack = makeMesh('sheep_horn_crack_glow', crackGeo, matGlow, false);
                crack.position.set(sgn * 0.126 * S, 0.052 * S, -0.046 * S);
                headPivot.add(crack);
                crackGeo.dispose();
            }
        } else if (hornStyle === 'cracked_stub') {
            const pts = [
                [sgn * 0.052 * S, 0.066 * S, 0.010 * S],
                [sgn * 0.078 * S, 0.104 * S, -0.006 * S],
                [sgn * (side === 'l' ? 0.095 : 0.088) * S, (side === 'l' ? 0.118 : 0.108) * S, -0.026 * S]
            ];
            const hGeo = makeTaperedTube(pts, [0.024 * S, 0.018 * S, 0.012 * S], 10, 8, { profile: 'round', capEnds: true });
            headPivot.add(markNamedPart(makeMesh(`sheep_horn_stub_${side}`, hGeo, matHorn)));
            hGeo.dispose();
        } else {
            const mainPts = [
                [sgn * 0.050 * S, 0.068 * S, 0.008 * S],
                [sgn * 0.098 * S, 0.128 * S, -0.016 * S],
                [sgn * 0.138 * S, 0.156 * S, -0.054 * S],
                [sgn * 0.118 * S, 0.188 * S, -0.024 * S]
            ];
            const mainGeo = makeTaperedTube(mainPts, [0.026 * S, 0.020 * S, 0.014 * S, 0.007 * S], 16, 8, { profile: 'round', capEnds: true });
            headPivot.add(markNamedPart(makeMesh(`sheep_horn_crown_${side}`, mainGeo, matHorn)));
            mainGeo.dispose();

            const tinePts = [
                [sgn * 0.088 * S, 0.112 * S, -0.010 * S],
                [sgn * 0.074 * S, 0.152 * S, 0.016 * S],
                [sgn * 0.056 * S, 0.172 * S, 0.028 * S]
            ];
            const tineGeo = makeTaperedTube(tinePts, [0.015 * S, 0.011 * S, 0.005 * S], 10, 7, { profile: 'round', capEnds: true });
            headPivot.add(makeMesh(`sheep_horn_tine_${side}`, tineGeo, matHorn));
            tineGeo.dispose();
        }
    }

    const collarPts = [];
    for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        collarPts.push([Math.sin(a) * 0.094 * S, 0.044 * S - Math.cos(a) * 0.022 * S, L.halfL * 0.62 + Math.cos(a) * 0.086 * S]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 18, 8, { closed: true, profile: 'strap' });
    bodyPivot.add(makeMesh('sheep_collar', collarGeo, matCollar));
    collarGeo.dispose();

    const medallionGeo = makeLatheProfile([
        [0, -0.006 * S], [L.rMedallion * 0.92, -0.006 * S], [L.rMedallion, -0.002 * S],
        [L.rMedallion, 0.002 * S], [L.rMedallion * 0.92, 0.006 * S], [0, 0.006 * S]
    ], 16);
    medallionGeo.rotateX(Math.PI * 0.5);
    const medallionMesh = makeMesh('sheep_collar_medallion', medallionGeo, matMetal);
    medallionMesh.position.set(0.016 * S, 0.012 * S, L.halfL * 0.62 + 0.094 * S);
    bodyPivot.add(medallionMesh);
    medallionGeo.dispose();
    mountSurfaceDecal('sheep_collar_rune', medallionMesh, matRuneDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0035 * S, conformToSurface: false
    });

    if (hasBlightCrystals) {
        const bellGeo = makeLatheProfile([
            [0, 0.024 * S], [0.008 * S, 0.022 * S], [0.016 * S, 0.012 * S],
            [0.021 * S, -0.016 * S], [0.024 * S, -0.022 * S], [0, -0.022 * S]
        ], 12);
        const bell = makeMesh('sheep_cursed_bell', bellGeo, matMetal);
        bell.position.set(-0.028 * S, -0.004 * S, L.halfL * 0.62 + 0.088 * S);
        bell.rotation.z = 0.24;
        bodyPivot.add(bell);
        bellGeo.dispose();

        const shardRawGeo = makeLatheProfile([
            [0, -0.014 * S], [0.018 * S, -0.006 * S], [0.022 * S, 0.028 * S],
            [0.014 * S, 0.068 * S], [0, 0.092 * S]
        ], 6);
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(shardRawGeo, true), 0.18, 0.25);
        const blightRingGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.25, scaleY: 0.55, scaleZ: 1.25 });

        const crystalClusters = [
            { pos: [0.064 * S, 0.062 * S, 0.028 * S], rot: [0.22, 0.30, -0.52], sc: 1.0 },
            { pos: [0.078 * S, 0.044 * S, 0.004 * S], rot: [-0.12, 0.18, -0.78], sc: 0.72 },
            { pos: [0.048 * S, 0.074 * S, 0.048 * S], rot: [0.35, -0.20, -0.32], sc: 0.64 },
            { pos: [-0.068 * S, 0.052 * S, -0.058 * S], rot: [-0.34, -0.25, 0.58], sc: 0.92 },
            { pos: [-0.054 * S, 0.068 * S, -0.036 * S], rot: [-0.18, 0.12, 0.36], sc: 0.66 },
            { pos: [-0.024 * S, 0.084 * S, -0.016 * S], rot: [-0.08, 0.40, 0.16], sc: 0.58 }
        ];
        for (let i = 0; i < crystalClusters.length; i++) {
            const c = crystalClusters[i];
            const shard = makeMesh(`sheep_blight_crystal_${i + 1}`, shardGeo, matCrystal);
            shard.position.set(c.pos[0], c.pos[1], c.pos[2]);
            shard.rotation.set(c.rot[0], c.rot[1], c.rot[2]);
            shard.scale.setScalar(c.sc);
            bodyPivot.add(shard);
            if (i === 0 || i === 3) {
                const collarBase = makeMesh(`sheep_blight_base_${i + 1}`, blightRingGeo, matHorn);
                collarBase.position.set(c.pos[0], c.pos[1], c.pos[2]);
                collarBase.rotation.set(c.rot[0], c.rot[1], c.rot[2]);
                bodyPivot.add(collarBase);
            }
        }
        shardGeo.dispose(); blightRingGeo.dispose();
    }

    const hoofToeGeo = makeRoundedBox(0.024 * S, 0.030 * S, 0.052 * S, 0.008 * S, 2, 2.2);
    const ankleCuffGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.05 });
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.022 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matSkin, {
                upperLen: pairLegLen * 0.54, lowerLen: pairLegLen * 0.46,
                rTop: 0.034 * S, rJoint: 0.026 * S, rEnd: 0.022 * S, chubbyFlare: 0.18, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.58), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const cuff = makeMesh(`sheep_ankle_wool_${prefix}${side}`, ankleCuffGeo, matFleece);
            cuff.position.set(leg.endLocalPos[0], leg.endLocalPos[1] + 0.016 * S, leg.endLocalPos[2]);
            leg.lowerBone.add(cuff);

            for (const toeSgn of [-1, 1]) {
                const toe = makeMesh(`sheep_hoof_${prefix}${side}_${toeSgn > 0 ? 'l' : 'r'}`, hoofToeGeo, matHorn);
                toe.position.set(leg.endLocalPos[0] + toeSgn * 0.013 * S, leg.endLocalPos[1] - 0.007 * S, leg.endLocalPos[2] + 0.006 * S);
                leg.lowerBone.add(toe);
            }
        }
    }
    hoofToeGeo.dispose(); ankleCuffGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.018 * S, -L.halfL * 0.84], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailRes = makeSkinnedTube(
        'sheep_tail',
        [[0, 0, 0.02 * S], [0, -0.008 * S, -0.042 * S], [0, -0.026 * S, -0.072 * S]],
        [0.030 * S, 0.038 * S, 0.022 * S],
        matFleece,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }
    if (hasBlightCrystals && tailRes.tipBone) {
        const sporeGeo = new THREE.OctahedronGeometry(0.016 * S, 0);
        const spore = makeMesh('sheep_tail_blight_spore', sporeGeo, matGlow, false);
        spore.position.set(0, -0.006 * S, -0.012 * S);
        tailRes.tipBone.add(spore);
        sporeGeo.dispose();
    }

    addSocket('rider_seat', bodyPivot, [0, sMid.topY + 0.012 * S, 0], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headPivot, [0, L.craniumH * 0.56, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.048 * S], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(bodyPivot, { name: 'col_sheep_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headPivot, { name: 'col_sheep_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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