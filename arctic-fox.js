// Asset: arctic_fox | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Kawaii vinyl_chibi Arctic Fox companion with synced facial morphs, plush brush tail, and winter scarf/charm variants.
export const meta = {
    id: 'arctic_fox',
    name: 'Arctic Fox',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'fox', 'arctic', 'winter', 'kawaii', 'vinyl_chibi'],
    region: ['arctic'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'snow_winter', options: ['snow_winter', 'blue_frost', 'aurora_silver'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.27, min: 0.23, max: 0.31, step: 0.02 },
        scarfStyle: { type: 'select', group: 'structure', default: 'knit_scarf', options: ['knit_scarf', 'frost_charm', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Snow Winter Fox', values: { colorway: 'snow_winter', accentColor: '', bodyLength: 0.27, scarfStyle: 'knit_scarf', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Snowball Kit', values: { colorway: 'snow_winter', accentColor: '', bodyLength: 0.23, scarfStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Fluffy Frost Loaf', values: { colorway: 'blue_frost', accentColor: '', bodyLength: 0.31, scarfStyle: 'knit_scarf', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Aurora Spirit Fox', values: { colorway: 'aurora_silver', accentColor: '#00E5FF', bodyLength: 0.27, scarfStyle: 'frost_charm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Tundra Fox', values: { colorway: 'blue_frost', accentColor: '#FF9E2C', bodyLength: 0.29, scarfStyle: 'none', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['snowy_owl_pet', 'cozy_igloo_bed', 'frozen_fish_treat', 'arctic_pine_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch, makeConformedSaddlePad,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['snow_winter', 'blue_frost', 'aurora_silver'], 'snow_winter');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.31, 0.27);
    const scarfStyle = pick(options.scarfStyle, ['knit_scarf', 'frost_charm', 'none'], 'knit_scarf');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, scarfStyle, nightMode, scale: S });

    const PALETTES = {
        snow_winter: { coat: '#F1F6FB', belly: '#FFFFFF', mantle: '#DCE7F2', earInner: '#F4C6C6', scarf: '#C93B4B', scarfTrim: '#FFF6E5', brass: '#D4A24C', crystal: '#8FD3F4', glow: '#00E5FF' },
        blue_frost: { coat: '#B8C9DC', belly: '#EEF5FB', mantle: '#8EA5BF', earInner: '#E8B8C0', scarf: '#2F6FD6', scarfTrim: '#EEF5FB', brass: '#D4A24C', crystal: '#A6E3FF', glow: '#00E5FF' },
        aurora_silver: { coat: '#DDE5F0', belly: '#F7FAFF', mantle: '#9FAFC8', earInner: '#EBC2D6', scarf: '#3B8C5A', scarfTrim: '#F2E4D0', brass: '#E2B857', crystal: '#98F5E1', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.snow_winter;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.212 * S,
        craniumW: 0.232 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.094 * S,
        chestRy: 0.092 * S,
        legLen: 0.106 * S,
        hipY: 0.146 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        pawDrop: 0.024 * S
    });

    const matCoat = makeMat('mat_fox_coat', 'organic_skin', { color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matBelly = makeMat('mat_fox_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matMantle = makeMat('mat_fox_mantle', 'organic_skin', { color: pal.mantle, roughness: 0.50, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.07 });
    const matEarInner = makeMat('mat_fox_ear_inner', 'organic_skin', { color: pal.earInner, roughness: 0.52, metalness: 0.0 });
    const matBlush = makeMat('mat_fox_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matEye = makeMat('mat_fox_eye', 'glass_clear', { color: '#1A1D24', roughness: 0.07, metalness: 0.12 });
    const matCatchlight = makeMat('mat_fox_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matScarf = makeMat('mat_fox_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarfTrim = makeMat('mat_fox_scarf_trim', 'secondary_trim', { color: pal.scarfTrim, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_fox_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.55 });
    const matCrystal = makeMat('mat_fox_crystal', 'emissive_core', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.snow_winter;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fox_coat) matByName.mat_fox_coat.color.set(p.coat);
        if (matByName.mat_fox_belly) matByName.mat_fox_belly.color.set(p.belly);
        if (matByName.mat_fox_mantle) matByName.mat_fox_mantle.color.set(p.mantle);
        if (matByName.mat_fox_ear_inner) matByName.mat_fox_ear_inner.color.set(p.earInner);
        if (matByName.mat_fox_scarf) matByName.mat_fox_scarf.color.set(p.scarf);
        if (matByName.mat_fox_scarf_trim) matByName.mat_fox_scarf_trim.color.set(p.scarfTrim);
        if (matByName.mat_fox_brass) matByName.mat_fox_brass.color.set(p.brass);
        if (matByName.mat_fox_crystal) {
            matByName.mat_fox_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_fox_crystal, g, 0.22);
            setNightEmissive(matByName.mat_fox_crystal, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.95, 0.99, 0.015 * S, { dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08 });
    bodyPivot.add(markNamedPart(makeMesh('fox_torso', torsoSpec.makeTorsoGeo(), matCoat)));

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('fox_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const mantleGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.58, L.halfL * 0.44, {
        segZ: 10, segA: 12, spanAngleDeg: 78, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('fox_dorsal_mantle', mantleGeo, matMantle));
    mantleGeo.dispose();

    const ruffCenterGeo = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.24, scaleY: 0.96, scaleZ: 0.72, seed: 11 });
    const ruffCenter = makeMesh('fox_chest_ruff_c', ruffCenterGeo, matBelly);
    ruffCenter.position.set(0, sFront.cy - 0.012 * S, L.halfL * 0.78);
    bodyPivot.add(ruffCenter);
    ruffCenterGeo.dispose();

    const ruffSideGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.05, scaleY: 0.92, scaleZ: 0.78, seed: 23 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ruffSide = makeMesh(`fox_chest_ruff_${side}`, ruffSideGeo, matBelly);
        ruffSide.position.set(sgn * 0.046 * S, sFront.cy + 0.004 * S, L.halfL * 0.70);
        ruffSide.rotation.y = sgn * 0.35;
        bodyPivot.add(ruffSide);
    }
    ruffSideGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.058 * S, 0.032 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.13, faceFlatten: 0.08
    });
    const headMesh = markNamedPart(makeMesh('fox_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const crownTuftGeo = makeBeveledExtrude([[-0.018 * S, 0], [0.020 * S, 0], [0.008 * S, 0.032 * S], [-0.010 * S, 0.024 * S]], 0.014 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S });
    const crownTuft = makeMesh('fox_forehead_tuft', crownTuftGeo, matBelly);
    crownTuft.position.set(0.004 * S, L.craniumH * 0.42, 0.024 * S);
    crownTuft.rotation.set(0.24, 0, -0.14);
    headPivot.add(crownTuft);
    crownTuftGeo.dispose();

    const cheekTuftGeo = makeBeveledExtrude([[-0.014 * S, -0.022 * S], [0.018 * S, -0.014 * S], [0.036 * S, 0.002 * S], [0.012 * S, 0.018 * S], [-0.014 * S, 0.012 * S]], 0.018 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekTuft = makeMesh(`fox_cheek_tuft_${side}`, cheekTuftGeo, matBelly);
        cheekTuft.position.set(sgn * (L.craniumW * 0.43), -0.026 * S, 0.012 * S);
        cheekTuft.rotation.set(0.08, sgn < 0 ? Math.PI : 0, sgn * -0.18);
        headPivot.add(cheekTuft);
    }
    cheekTuftGeo.dispose();

    const rEye = 0.14 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`fox_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`fox_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`fox_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const browGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.45, scaleY: 0.62, scaleZ: 0.48 });
    const browMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const brow = makeMesh(`fox_brow_${side}`, browGeo, matMantle, false);
        brow.userData.aoOccluder = false;
        snapToSurface(brow, headMesh, { parent: headPivot, azimuthDeg: sgn * 24, elevationDeg: 14, normalOffset: -0.002 * S, rollDeg: sgn * -12 });
        browMeshes[side] = brow;
    }
    browGeo.dispose();

    const noseGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.24, scaleY: 0.84, scaleZ: 0.82 });
    const noseMesh = makeMesh('fox_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -14, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.15, scaleY: 0.88, scaleZ: 0.80 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`fox_muzzle_${side}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 10.5, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.042 * S, L.headLen * 0.34], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    });
    const tongueGeo = makeSmoothBlob(0.010 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.05, scaleY: 0.55, scaleZ: 1.25 });
    const tongueMesh = makeMesh('fox_tongue', tongueGeo, matEarInner, false);
    tongueMesh.position.set(0, -0.002 * S, 0.024 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`fox_blush_${side}`, blushGeo, matBlush, false);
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
            { mesh: browMeshes.l, partRole: 'brow_l' },
            { mesh: browMeshes.r, partRole: 'brow_r' },
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    const earOuterGeo = makeBeveledExtrude([[-0.039 * S, 0], [0.039 * S, 0], [0, 0.106 * S]], 0.024 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.016 * S });
    const earInnerGeo = makeBeveledExtrude([[-0.023 * S, 0.010 * S], [0.023 * S, 0.010 * S], [0, 0.078 * S]], 0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.068 * S, 0.068 * S, 0.006 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-25, 25] }
        }));
        const tiltZ = side === 'l' ? 0.36 : -0.17;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.10, sgn * -0.14, tiltZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`fox_ear_${side}`, earOuterGeo, matCoat);
        earOuter.position.set(0, -0.016 * S, 0);
        const earInner = makeMesh(`fox_ear_inner_${side}`, earInnerGeo, matEarInner);
        earInner.position.set(0, -0.014 * S, 0.011 * S);
        earOff.add(earOuter, earInner);
    }
    earOuterGeo.dispose(); earInnerGeo.dispose();

    if (scarfStyle === 'knit_scarf') {
        const scarfPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            scarfPts.push([Math.sin(a) * 0.088 * S, 0.038 * S - Math.cos(a) * 0.024 * S, L.halfL * 0.66 + Math.cos(a) * 0.076 * S]);
        }
        const scarfLoopGeo = makeTaperedTube(scarfPts, 0.022 * S, 18, 10, { closed: true, profile: 'round' });
        bodyPivot.add(markNamedPart(makeMesh('fox_knit_scarf', scarfLoopGeo, matScarf)));
        scarfLoopGeo.dispose();

        const knotGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.026 * S, 0.010 * S, 2, 2.3);
        const knot = makeMesh('fox_scarf_knot', knotGeo, matScarf);
        knot.position.set(0.056 * S, 0.016 * S, L.halfL * 0.66 + 0.062 * S);
        knot.rotation.set(0.15, 0.55, -0.22);
        bodyPivot.add(knot);
        knotGeo.dispose();

        const tailScarfGeo = makeTaperedTube([
            [0.058 * S, 0.014 * S, L.halfL * 0.66 + 0.060 * S],
            [0.078 * S, -0.022 * S, L.halfL * 0.66 + 0.056 * S],
            [0.084 * S, -0.064 * S, L.halfL * 0.66 + 0.044 * S]
        ], [0.018 * S, 0.022 * S, 0.024 * S], 10, 8, { profile: 'strap', aspect: 0.42 });
        bodyPivot.add(makeMesh('fox_scarf_tail', tailScarfGeo, matScarf));
        tailScarfGeo.dispose();

        const trimGeo = makeRoundedBox(0.034 * S, 0.010 * S, 0.014 * S, 0.003 * S, 2, 2.2);
        const trim = makeMesh('fox_scarf_trim', trimGeo, matScarfTrim);
        trim.position.set(0.084 * S, -0.062 * S, L.halfL * 0.66 + 0.044 * S);
        trim.rotation.set(0.18, 0.35, -0.12);
        bodyPivot.add(trim);
        trimGeo.dispose();

        const rawPinGeo = new THREE.OctahedronGeometry(0.014 * S, 0);
        rawPinGeo.scale(0.85, 1.15, 0.65);
        const pinGeo = bakeConvexEdgeHighlight(makeFaceted(rawPinGeo, true), 0.14);
        const pin = makeMesh('fox_scarf_crystal', pinGeo, matCrystal, false);
        pin.position.set(0.062 * S, 0.018 * S, L.halfL * 0.66 + 0.076 * S);
        pin.rotation.set(0.15, 0.55, -0.18);
        bodyPivot.add(pin);
        pinGeo.dispose();
    } else if (scarfStyle === 'frost_charm') {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.084 * S, 0.038 * S - Math.cos(a) * 0.022 * S, L.halfL * 0.66 + Math.cos(a) * 0.074 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.013 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(markNamedPart(makeMesh('fox_collar', collarGeo, matScarf)));
        collarGeo.dispose();

        const bezelGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.2);
        const bezel = makeMesh('fox_charm_bezel', bezelGeo, matBrass);
        bezel.position.set(0.014 * S, 0.016 * S, L.halfL * 0.66 + 0.082 * S);
        bodyPivot.add(bezel);
        bezelGeo.dispose();

        const rawGemGeo = new THREE.OctahedronGeometry(0.019 * S, 0);
        rawGemGeo.scale(0.78, 1.25, 0.72);
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(rawGemGeo, true), 0.16);
        const gem = makeMesh('fox_frost_charm', gemGeo, matCrystal, false);
        gem.position.set(0.014 * S, -0.004 * S, L.halfL * 0.66 + 0.084 * S);
        bodyPivot.add(gem);
        gemGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.056 * S, 0.032 * S, 0.066 * S, 0.014 * S, 2, 2.25);
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - L.pawDrop);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.55, lowerLen: pairLegLen * 0.45,
                rTop: 0.034 * S, rJoint: 0.028 * S, rEnd: 0.024 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            const paw = makeMesh(`fox_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose();

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.022 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    }));
    const tailRes = makeSkinnedTube('fox_brush_tail', [
        [0, 0, 0.022 * S],
        [0.008 * S, 0.042 * S, -0.056 * S],
        [0.022 * S, 0.102 * S, -0.104 * S],
        [0.034 * S, 0.146 * S, -0.072 * S]
    ], [0.028 * S, 0.052 * S, 0.048 * S, 0.022 * S], matCoat, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 18, radialSeg: 12
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }
    const tailTipGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.92, scaleY: 1.25, scaleZ: 0.96, seed: 37 });
    const tailTip = makeMesh('fox_tail_tip', tailTipGeo, matBelly);
    tailTip.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1] + 0.008 * S, tailRes.tipLocalPos[2] + 0.006 * S);
    tailRes.tipBone.add(tailTip);
    tailTipGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.042 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_fox_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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