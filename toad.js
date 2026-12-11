// Asset: toad | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi marsh toad with elevated eye domes, parotoid glands, vocal sac, splayed amphibian limbs, optional tilted lily-pad hat & glowing dorsal toadstools.

export const meta = {
    id: 'toad',
    name: 'Marsh Toad',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['toad', 'amphibian', 'marsh', 'wildlife', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_olive', options: ['moss_olive', 'amber_terracotta', 'jade_mist'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.02 },
        hasLilyHat: { type: 'boolean', group: 'structure', default: true },
        hasBackMushrooms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Marsh Toad', values: { colorway: 'moss_olive', accentColor: '', bodyPlumpness: 1.0, hasLilyHat: true, hasBackMushrooms: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pebble Toadlet', values: { colorway: 'moss_olive', accentColor: '', bodyPlumpness: 0.88, hasLilyHat: false, hasBackMushrooms: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Bull Toad', values: { colorway: 'amber_terracotta', accentColor: '', bodyPlumpness: 1.18, hasLilyHat: true, hasBackMushrooms: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Sporelight Toad', values: { colorway: 'jade_mist', accentColor: '#00E5FF', bodyPlumpness: 1.04, hasLilyHat: false, hasBackMushrooms: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Lily-Cap Hopper', values: { colorway: 'amber_terracotta', accentColor: '#FF9E2C', bodyPlumpness: 1.08, hasLilyHat: true, hasBackMushrooms: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['pond_lily_pad', 'swamp_cattail_cluster', 'glowing_marsh_mushroom', 'mossy_stepping_stone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeConformedSaddlePad, makeSkinnedLimb, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeRoundedBox,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_olive', 'amber_terracotta', 'jade_mist'], 'moss_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyPlumpness = clamp(options.bodyPlumpness, 0.88, 1.18, 1.0);
    const hasLilyHat = options.hasLilyHat !== undefined ? Boolean(options.hasLilyHat) : true;
    const hasBackMushrooms = options.hasBackMushrooms !== undefined ? Boolean(options.hasBackMushrooms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyPlumpness, hasLilyHat, hasBackMushrooms, nightMode, scale: S });

    const PALETTES = {
        moss_olive: {
            skin: '#5E7F47', belly: '#EFE3BE', wart: '#475F35', stripe: '#7FA35B',
            leaf: '#4E9A42', shroomCap: '#C95A3F', shroomStem: '#E8DCC4',
            iris: '#E2A83B', glow: '#7CFF6B'
        },
        amber_terracotta: {
            skin: '#A5673F', belly: '#F4E5C8', wart: '#7B4628', stripe: '#C68652',
            leaf: '#6C8E3E', shroomCap: '#D48A3B', shroomStem: '#EFE2CB',
            iris: '#F0C048', glow: '#FF9E2C'
        },
        jade_mist: {
            skin: '#3F7D6E', belly: '#E4F0E8', wart: '#2B5B51', stripe: '#5FA692',
            leaf: '#3B8C5A', shroomCap: '#6A5ACD', shroomStem: '#DCE6E2',
            iris: '#5CE1E6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moss_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const torsoLen = 0.255 * S;
    const L = strictLayout({
        S,
        bodyPlumpness,
        craniumH: 0.175 * S,
        headLen: 0.195 * S,
        craniumW: 0.235 * S * (0.94 + bodyPlumpness * 0.06),
        torsoLen,
        halfL: torsoLen * 0.5,
        chestRx: 0.125 * S * bodyPlumpness,
        chestRy: 0.098 * S * (0.94 + bodyPlumpness * 0.06),
        hipY: 0.128 * S,
        frontZ: torsoLen * 0.28,
        rearZ: -torsoLen * 0.28,
        legLen: 0.090 * S
    });

    const matSkin = makeMat('mat_toad_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.46, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.08, microKind: 'hide_wrinkle'
    });
    const matBelly = makeMat('mat_toad_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matWart = makeMat('mat_toad_wart', 'organic_skin', {
        color: pal.wart, roughness: 0.58, metalness: 0.02,
        aoShadowTint: 'warm_peach'
    });
    const matStripe = makeMat('mat_toad_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.50, metalness: 0.02
    });
    const matEye = makeMat('mat_toad_eye', 'glass_clear', {
        color: '#171A21', roughness: 0.07, metalness: 0.12
    });
    const matIris = makeMat('mat_toad_iris', 'metal_hardware', {
        color: pal.iris, roughness: 0.24, metalness: 0.52
    });
    const matCatchlight = makeMat('mat_toad_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_toad_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.52, metalness: 0.0
    });
    const matLeaf = makeMat('mat_toad_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.60, metalness: 0.02
    });
    const matShroomCap = makeMat('mat_toad_shroom_cap', 'secondary_trim', {
        color: pal.shroomCap, roughness: 0.50, metalness: 0.03
    });
    const matShroomStem = makeMat('mat_toad_shroom_stem', 'wood_natural', {
        color: pal.shroomStem, roughness: 0.78, metalness: 0.02
    });
    const matGlow = makeMat('mat_toad_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_toad_skin) matByName.mat_toad_skin.color.set(p.skin);
        if (matByName.mat_toad_belly) matByName.mat_toad_belly.color.set(p.belly);
        if (matByName.mat_toad_wart) matByName.mat_toad_wart.color.set(p.wart);
        if (matByName.mat_toad_stripe) matByName.mat_toad_stripe.color.set(p.stripe);
        if (matByName.mat_toad_leaf) matByName.mat_toad_leaf.color.set(p.leaf);
        if (matByName.mat_toad_shroom_cap) matByName.mat_toad_shroom_cap.color.set(p.shroomCap);
        if (matByName.mat_toad_shroom_stem) matByName.mat_toad_shroom_stem.color.set(p.shroomStem);
        if (matByName.mat_toad_iris) matByName.mat_toad_iris.color.set(p.iris);
        if (matByName.mat_toad_glow) {
            matByName.mat_toad_glow.color.set(g);
            setDayEmissive(matByName.mat_toad_glow, g, 0.12);
            setNightEmissive(matByName.mat_toad_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 22], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.97, 1.02, 0.016 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.12
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('toad_torso', torsoGeo, matSkin)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.80);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.78);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.48, L.torsoLen * 0.72, 0.008 * S, 1 / (sMid.rx * 1.04), 0, { oval: 0.88 });
    const bellyPatch = makeMesh('toad_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0.006 * S);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const dorsalGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.68, L.halfL * 0.42, {
        spanAngleDeg: 38, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('toad_dorsal_stripe', dorsalGeo, matStripe));
    dorsalGeo.dispose();

    const wartConfigs = [
        { z: -L.halfL * 0.18, ang: 0.48, r: 0.015 * S },
        { z: -L.halfL * 0.12, ang: -0.52, r: 0.014 * S },
        { z: -L.halfL * 0.46, ang: 0.34, r: 0.016 * S },
        { z: -L.halfL * 0.50, ang: -0.38, r: 0.013 * S },
        { z: L.halfL * 0.16, ang: 0.66, r: 0.012 * S },
        { z: L.halfL * 0.20, ang: -0.62, r: 0.013 * S },
        { z: -L.halfL * 0.72, ang: 0.22, r: 0.011 * S },
        { z: -L.halfL * 0.68, ang: -0.26, r: 0.012 * S }
    ];
    for (const [idx, cfg] of wartConfigs.entries()) {
        const frame = torsoSpec.evalSurfaceFrameAt(cfg.z, cfg.ang, -cfg.r * 0.35);
        const wGeo = makeSmoothBlob(cfg.r, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.25, seed: idx + 11 });
        const wMesh = makeMesh(`toad_wart_${idx + 1}`, wGeo, matWart);
        wMesh.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
        wMesh.rotation.set(frame.rotLongitudinal[0], frame.rotLongitudinal[1], frame.rotLongitudinal[2]);
        bodyPivot.add(wMesh);
        wGeo.dispose();
    }

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.34, L.halfL * 0.66], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 20], y: [-30, 30], z: [-12, 12] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.042 * S, 0.032 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 22], y: [-40, 40], z: [-18, 18] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.14, snoutProtrude: 0.08, faceFlatten: 0.12
    });
    const headMesh = markNamedPart(makeMesh('toad_head', headGeo, matSkin));
    headPivot.add(headMesh);
    headGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -L.craniumH * 0.24, L.headLen * 0.16], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-5, 32] }
    }));
    const vocalGeo = makeSmoothBlob(0.052 * S, { wSeg: 12, hSeg: 10, amp: 0.02, scaleX: 1.32, scaleY: 0.78, scaleZ: 1.18 });
    const vocalSac = markNamedPart(makeMesh('toad_vocal_sac', vocalGeo, matBelly));
    vocalSac.position.set(0, -0.016 * S, 0.020 * S);
    jawPivot.add(vocalSac);
    vocalGeo.dispose();

    const smilePts = [
        [-0.068 * S, -0.014 * S, 0.072 * S],
        [-0.036 * S, -0.020 * S, 0.095 * S],
        [0, -0.022 * S, 0.102 * S],
        [0.036 * S, -0.020 * S, 0.095 * S],
        [0.068 * S, -0.014 * S, 0.072 * S]
    ];
    const smileGeo = makeTaperedTube(smilePts, [0.003 * S, 0.004 * S, 0.0045 * S, 0.004 * S, 0.003 * S], 12, 6);
    headPivot.add(makeMesh('toad_smile_lip', smileGeo, matWart, false));
    smileGeo.dispose();

    const rEye = 0.145 * L.craniumH;
    const lidGeo = makeSmoothBlob(rEye * 1.32, { wSeg: 12, hSeg: 10, amp: 0.02, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.05 });
    const irisGeo = new THREE.SphereGeometry(rEye * 1.08, 12, 10);
    irisGeo.scale(0.98, 1.04, 0.42);
    const eyeGeo = new THREE.SphereGeometry(rEye * 0.82, 12, 10);
    eyeGeo.scale(0.96, 1.02, 0.48);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.24, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.11, 6, 6);
    const eyeMeshes = {};

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const lidMesh = makeMesh(`toad_eyelid_${side}`, lidGeo, matSkin);
        snapToSurface(lidMesh, headMesh, { parent: headPivot, azimuthDeg: sgn * 34, elevationDeg: 22, normalOffset: -rEye * 0.26 });

        const irisM = makeMesh(`toad_iris_${side}`, irisGeo, matIris, false);
        irisM.userData.aoOccluder = false;
        irisM.userData.aoReceiver = false;

        const eyeM = makeMesh(`toad_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        eyeM.position.set(0, 0, rEye * 0.14);

        const clA = makeMesh(`toad_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.22, rEye * 0.24, rEye * 0.36);
        const clB = makeMesh(`toad_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.20, -rEye * 0.18, rEye * 0.36);
        eyeM.add(clA, clB);
        irisM.add(eyeM);

        snapToSurface(irisM, headMesh, { parent: headPivot, azimuthDeg: sgn * 31, elevationDeg: 14, normalOffset: rEye * 0.18 });
        eyeMeshes[side] = irisM;
    }
    lidGeo.dispose(); irisGeo.dispose(); eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const parotoidGeo = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.85, scaleY: 0.62, scaleZ: 1.42 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gland = makeMesh(`toad_parotoid_${side}`, parotoidGeo, matWart);
        snapToSurface(gland, headMesh, { parent: headPivot, azimuthDeg: sgn * 58, elevationDeg: 18, normalOffset: -0.008 * S });
    }
    parotoidGeo.dispose();

    const nostrilGeo = makeSmoothBlob(0.0065 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 1.1, scaleY: 0.75, scaleZ: 0.6 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nos = makeMesh(`toad_nostril_${side}`, nostrilGeo, matEye, false);
        snapToSurface(nos, headMesh, { parent: headPivot, azimuthDeg: sgn * 13, elevationDeg: -4, normalOffset: -0.001 * S });
    }
    nostrilGeo.dispose();

    const blushGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.68, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`toad_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 44, elevationDeg: -10, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    if (hasLilyHat) {
        const hatOff = makeBoneOffset(headPivot, 'toad_lily_hat_off', [0.10, -0.18, 0.16], [0.008 * S, L.craniumH * 0.45, -0.006 * S], { isPreview: false });
        const padGeo = makeLatheProfile([
            [0, 0.004 * S],
            [0.025 * S, 0.008 * S],
            [0.068 * S, 0.006 * S],
            [0.092 * S, 0.014 * S],
            [0.098 * S, 0.006 * S],
            [0.088 * S, -0.004 * S],
            [0.032 * S, -0.003 * S],
            [0, -0.004 * S]
        ], 16, [1.05, 1.0, 0.96]);
        hatOff.add(markNamedPart(makeMesh('toad_lily_pad', padGeo, matLeaf)));
        padGeo.dispose();

        const stemGeo = makeTaperedTube([[0, 0.004 * S, 0], [0.008 * S, 0.024 * S, -0.006 * S], [0.018 * S, 0.034 * S, -0.010 * S]], [0.0055 * S, 0.0045 * S, 0.003 * S], 8, 6);
        hatOff.add(makeMesh('toad_lily_stem', stemGeo, matWart));
        stemGeo.dispose();

        const dewGeo = makeSmoothBlob(0.012 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.0, scaleY: 0.78, scaleZ: 1.0 });
        const dew = makeMesh('toad_lily_dewdrop', dewGeo, matGlow, false);
        dew.position.set(-0.036 * S, 0.012 * S, 0.028 * S);
        hatOff.add(dew);
        dewGeo.dispose();
    }

    if (hasBackMushrooms) {
        const shroomSpecs = [
            { z: -L.halfL * 0.28, ang: 0.42, h: 0.044 * S, rCap: 0.028 * S, tiltZ: 0.18, tiltX: -0.10 },
            { z: -L.halfL * 0.42, ang: 0.62, h: 0.030 * S, rCap: 0.019 * S, tiltZ: 0.30, tiltX: -0.18 },
            { z: -L.halfL * 0.14, ang: 0.68, h: 0.024 * S, rCap: 0.015 * S, tiltZ: 0.36, tiltX: 0.08 }
        ];
        for (const [idx, sh] of shroomSpecs.entries()) {
            const frame = torsoSpec.evalSurfaceFrameAt(sh.z, sh.ang, -0.010 * S);
            const shOff = makeBoneOffset(bodyPivot, `toad_shroom_off_${idx + 1}`, [sh.tiltX, 0, sh.tiltZ], frame.pos, { isPreview: false });

            const stemGeo = makeLatheProfile([
                [0, 0],
                [sh.rCap * 0.34, 0],
                [sh.rCap * 0.26, sh.h * 0.55],
                [sh.rCap * 0.22, sh.h],
                [0, sh.h]
            ], 8);
            shOff.add(makeMesh(`toad_shroom_stem_${idx + 1}`, stemGeo, matShroomStem));
            stemGeo.dispose();

            const capGeo = makeLatheProfile([
                [0, sh.h * 0.88],
                [sh.rCap * 0.92, sh.h * 0.88],
                [sh.rCap * 1.04, sh.h * 1.02],
                [sh.rCap * 0.72, sh.h * 1.36],
                [sh.rCap * 0.28, sh.h * 1.50],
                [0, sh.h * 1.52]
            ], 12);
            shOff.add(makeMesh(`toad_shroom_cap_${idx + 1}`, capGeo, matShroomCap));
            capGeo.dispose();

            const spotGeo = makeSmoothBlob(sh.rCap * 0.20, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.0 });
            const spot = makeMesh(`toad_shroom_glow_${idx + 1}`, spotGeo, matGlow, false);
            spot.position.set(sh.rCap * 0.26, sh.h * 1.38, sh.rCap * 0.16);
            shOff.add(spot);
            spotGeo.dispose();
        }
    }

    const frontFootGeo = makeRoundedBox(0.056 * S, 0.022 * S, 0.054 * S, 0.010 * S, 2, 2.25);
    const rearFootGeo = makeRoundedBox(0.068 * S, 0.024 * S, 0.072 * S, 0.011 * S, 2, 2.25);
    const toeGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.78, scaleY: 0.62, scaleZ: 1.65 });
    const legPairLens = { f: L.legLen, r: L.legLen };

    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const isRear = prefix === 'r';
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const footDrop = isRear ? 0.020 * S : 0.018 * S;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - footDrop);
        legPairLens[prefix] = pairLegLen;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matSkin, {
                upperLen: pairLegLen * 0.54,
                lowerLen: pairLegLen * 0.46,
                rTop: (isRear ? 0.044 : 0.032) * S,
                rJoint: (isRear ? 0.034 : 0.026) * S,
                rEnd: (isRear ? 0.026 : 0.022) * S,
                chubbyFlare: isRear ? 0.26 : 0.18,
                isLeg: true,
                origin: [sgn * (sLeg.rx * (isRear ? 0.72 : 0.64)), originY, zPos],
                restAngleZDeg: sgn * (isRear ? 10 : 6),
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const footMesh = makeMesh(`toad_foot_${prefix}${side}`, isRear ? rearFootGeo : frontFootGeo, matBelly);
            const footY = leg.endLocalPos[1] - 0.007 * S;
            const footZ = leg.endLocalPos[2] + (isRear ? 0.016 : 0.010) * S;
            footMesh.position.set(leg.endLocalPos[0], footY, footZ);
            leg.lowerBone.add(footMesh);

            for (const [tIdx, spread] of [-1, 0, 1].entries()) {
                const toe = makeMesh(`toad_toe_${prefix}${side}_${tIdx + 1}`, toeGeo, matSkin);
                toe.position.set(
                    leg.endLocalPos[0] + spread * (isRear ? 0.020 : 0.016) * S,
                    footY - 0.002 * S,
                    footZ + (isRear ? 0.034 : 0.024) * S - Math.abs(spread) * 0.005 * S
                );
                toe.rotation.y = spread * 0.34;
                leg.lowerBone.add(toe);
            }
        }
    }
    frontFootGeo.dispose();
    rearFootGeo.dispose();
    toeGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.005 * S, L.headLen * 0.36], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_toad_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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