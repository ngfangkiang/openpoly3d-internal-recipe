// Asset: iguana | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02a_pet_companion) | Rig: quadruped_creature
// Vinyl chibi green iguana with dewlap, cheek shields, dorsal spine crest, and banded S-tail.

export const meta = {
    id: 'iguana',
    name: 'Tropical Vinyl Iguana',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.40, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['iguana', 'lizard', 'reptile', 'pet', 'tropical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_rainforest', options: ['emerald_rainforest', 'coral_sunset', 'cobalt_morph'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.24, max: 0.32, step: 0.02 },
        crestStyle: { type: 'select', group: 'structure', default: 'spiny', options: ['spiny', 'crowned', 'smooth'] },
        hasLeafBandana: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Iguana', values: { colorway: 'emerald_rainforest', accentColor: '', bodyLength: 0.28, crestStyle: 'spiny', hasLeafBandana: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Baby Hatchling', values: { colorway: 'emerald_rainforest', accentColor: '', bodyLength: 0.24, crestStyle: 'smooth', hasLeafBandana: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Sunset Alpha', values: { colorway: 'coral_sunset', accentColor: '', bodyLength: 0.32, crestStyle: 'crowned', hasLeafBandana: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bioluminescent Morph', values: { colorway: 'cobalt_morph', accentColor: '#00E5FF', bodyLength: 0.28, crestStyle: 'crowned', hasLeafBandana: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Coral Lizard', values: { colorway: 'coral_sunset', accentColor: '#FF9E2C', bodyLength: 0.30, crestStyle: 'spiny', hasLeafBandana: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['terrarium_heat_lamp', 'tropical_basking_rock', 'pet_water_dish', 'palm_frond_perch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeConformedSaddlePad, makeSkinnedLimb, makeSkinnedTube,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeRoundedBox,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_rainforest', 'coral_sunset', 'cobalt_morph'], 'emerald_rainforest');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.24, 0.32, 0.28);
    const crestStyle = pick(options.crestStyle, ['spiny', 'crowned', 'smooth'], 'spiny');
    const hasLeafBandana = options.hasLeafBandana !== undefined ? Boolean(options.hasLeafBandana) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, crestStyle, hasLeafBandana, nightMode, scale: S });

    const PALETTES = {
        emerald_rainforest: { skin: '#4FA85A', belly: '#DDF2B8', stripe: '#2A633C', crest: '#88CF6B', cheek: '#B6E09B', bandana: '#C93B4B', charm: '#FF9E2C', glow: '#FF9E2C' },
        coral_sunset: { skin: '#E07846', belly: '#FDE8C8', stripe: '#9A3F25', crest: '#F4AE5B', cheek: '#F6CFA0', bandana: '#2F6FD6', charm: '#FFD166', glow: '#FF9E2C' },
        cobalt_morph: { skin: '#3D82B8', belly: '#D8F1FA', stripe: '#1E466E', crest: '#6CC4DF', cheek: '#A6E1F4', bandana: '#6B42A6', charm: '#00E5FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_rainforest;
    const charmHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.195 * S,
        headLen: 0.212 * S,
        craniumW: 0.222 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.092 * S,
        chestRy: 0.086 * S,
        legLen: 0.094 * S,
        hipY: 0.132 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        tailLen: 0.34 * S
    });

    const matSkin = makeMat('mat_iguana_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.03, microKind: 'scales', aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matBelly = makeMat('mat_iguana_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matStripe = makeMat('mat_iguana_stripe', 'organic_skin', { color: pal.stripe, roughness: 0.46, metalness: 0.04, microKind: 'scales' });
    const matCrest = makeMat('mat_iguana_crest', 'organic_skin', { color: pal.crest, roughness: 0.38, metalness: 0.05, microKind: 'horn_bone' });
    const matCheek = makeMat('mat_iguana_cheek', 'secondary_trim', { color: pal.cheek, roughness: 0.30, metalness: 0.08, microKind: 'horn_bone' });
    const matClaw = makeMat('mat_iguana_claw', 'secondary_trim', { color: '#F2E5C9', roughness: 0.34, metalness: 0.05, microKind: 'horn_bone' });
    const matEye = makeMat('mat_iguana_eye', 'glass_clear', { color: '#1B1E24', roughness: 0.07, metalness: 0.12 });
    const matCatchlight = makeMat('mat_iguana_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_iguana_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTongue = makeMat('mat_iguana_tongue', 'organic_skin', { color: '#E86B78', roughness: 0.42, metalness: 0.02 });
    const matBandana = makeMat('mat_iguana_bandana', 'cloth_accent', { color: pal.bandana, roughness: 0.76, metalness: 0.03, microKind: 'cloth_fold' });
    const matCharm = makeMat('mat_iguana_charm', 'emissive_core', {
        color: pal.charm, roughness: 0.22, metalness: 0.54,
        emissive: charmHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: charmHex, dayEmissiveIntensity: 0.15, nightEmissive: charmHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_rainforest;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_iguana_skin) matByName.mat_iguana_skin.color.set(p.skin);
        if (matByName.mat_iguana_belly) matByName.mat_iguana_belly.color.set(p.belly);
        if (matByName.mat_iguana_stripe) matByName.mat_iguana_stripe.color.set(p.stripe);
        if (matByName.mat_iguana_crest) matByName.mat_iguana_crest.color.set(p.crest);
        if (matByName.mat_iguana_cheek) matByName.mat_iguana_cheek.color.set(p.cheek);
        if (matByName.mat_iguana_bandana) matByName.mat_iguana_bandana.color.set(p.bandana);
        if (matByName.mat_iguana_charm) {
            matByName.mat_iguana_charm.color.set(p.charm);
            setDayEmissive(matByName.mat_iguana_charm, g, 0.15);
            setNightEmissive(matByName.mat_iguana_charm, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-32, 32], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.95, 0.96, 0.014 * S, { dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.09 });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('iguana_torso', torsoGeo, matSkin)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.84);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.36, L.torsoLen * 0.66, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('iguana_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    for (const [idx, zFrac] of [-0.46, 0.0, 0.44].entries()) {
        const zA = L.halfL * (zFrac - 0.12);
        const zB = L.halfL * (zFrac + 0.12);
        const stripeGeo = makeConformedSaddlePad(torsoSpec, zA, zB, { spanAngleDeg: 118, thickness: 0.0026 * S, clearance: -0.0004 * S });
        bodyPivot.add(makeMesh(`iguana_dorsal_stripe_${idx + 1}`, stripeGeo, matStripe));
        stripeGeo.dispose();
    }

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.44, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.056 * S, 0.032 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.14, faceFlatten: 0.08
    });
    const headMesh = markNamedPart(makeMesh('iguana_head', headGeo, matSkin));
    headPivot.add(headMesh);
    headGeo.dispose();

    const dewlapGeo = makeBeveledExtrude(
        [[-0.036 * S, 0.022 * S], [0.036 * S, 0.022 * S], [0.026 * S, -0.044 * S], [0, -0.056 * S], [-0.026 * S, -0.044 * S]],
        0.016 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.012 * S }
    );
    const dewlapMesh = markNamedPart(makeMesh('iguana_dewlap', dewlapGeo, matCrest));
    dewlapMesh.position.set(0, -L.craniumH * 0.42, 0.016 * S);
    headPivot.add(dewlapMesh);
    dewlapGeo.dispose();

    const rEye = 0.14 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const browGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.55, scaleY: 0.55, scaleZ: 0.65 });
    const cheekScaleGeo = new THREE.CylinderGeometry(0.020 * S, 0.022 * S, 0.009 * S, 12);
    cheekScaleGeo.rotateX(Math.PI * 0.5);

    const eyeMeshes = {};
    const blushMeshes = {};
    const nostrilMeshes = {};

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`iguana_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`iguana_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`iguana_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 30, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;

        const brow = makeMesh(`iguana_brow_${side}`, browGeo, matCrest);
        snapToSurface(brow, headMesh, { parent: headPivot, azimuthDeg: sgn * 29, elevationDeg: 12, normalOffset: -0.003 * S });

        const cheekDisc = makeMesh(`iguana_cheek_scale_${side}`, cheekScaleGeo, matCheek);
        snapToSurface(cheekDisc, headMesh, { parent: headPivot, azimuthDeg: sgn * 62, elevationDeg: -20, normalOffset: -0.002 * S });
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose(); browGeo.dispose(); cheekScaleGeo.dispose();

    const nostrilGeo = makeSmoothBlob(0.0065 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 1.0, scaleY: 0.85, scaleZ: 0.7 });
    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.85, scaleZ: 0.76 });
    const blushGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nost = makeMesh(`iguana_nostril_${side}`, nostrilGeo, matStripe, false);
        snapToSurface(nost, headMesh, { parent: headPivot, azimuthDeg: sgn * 9, elevationDeg: -10, normalOffset: 0.001 * S });
        nostrilMeshes[side] = nost;

        const puff = makeMesh(`iguana_muzzle_${side}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -21, normalOffset: -0.006 * S });

        const bl = makeMesh(`iguana_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 42, elevationDeg: -17, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    nostrilGeo.dispose(); puffGeo.dispose(); blushGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, 0.058 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    });
    const tongueGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.05, scaleY: 0.45, scaleZ: 1.35 });
    const tongueMesh = makeMesh('iguana_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, -0.002 * S, 0.026 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: nostrilMeshes.l, partRole: 'nose' },
            { mesh: nostrilMeshes.r, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    if (crestStyle !== 'smooth') {
        const crownBoost = crestStyle === 'crowned' ? 1.35 : 1.0;
        const headSpineGeo = makeBeveledExtrude(
            [[-0.014 * S, 0], [0.014 * S, 0], [0.002 * S, 0.042 * S * crownBoost]],
            0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S }
        );
        for (const [idx, elDeg] of [74, 52, 28].entries()) {
            const sp = makeMesh(`iguana_nuchal_spine_${idx + 1}`, headSpineGeo, matCrest);
            const scaleSp = 1.05 - idx * 0.14;
            sp.scale.set(scaleSp, scaleSp, scaleSp);
            snapToSurface(sp, headMesh, { parent: headPivot, azimuthDeg: 180, elevationDeg: elDeg, normalOffset: -0.010 * S });
        }
        headSpineGeo.dispose();

        const backSpineGeo = makeBeveledExtrude(
            [[-0.016 * S, 0], [0.016 * S, 0], [-0.005 * S, 0.046 * S * crownBoost]],
            0.015 * S, 0.0045 * S, { axis: 'x', cornerRadius: 0.007 * S }
        );
        const spineFracs = crestStyle === 'crowned' ? [0.62, 0.34, 0.06, -0.22, -0.50, -0.74] : [0.54, 0.20, -0.14, -0.48, -0.76];
        for (const [idx, frac] of spineFracs.entries()) {
            const zPos = L.halfL * frac;
            const sBack = torsoSpec.evalAtZ(zPos);
            const sp = makeMesh(`iguana_dorsal_spine_${idx + 1}`, backSpineGeo, matCrest);
            const tScale = 1.05 - Math.abs(frac) * 0.35;
            sp.scale.set(tScale, tScale, tScale);
            sp.position.set(0, sBack.topY - 0.012 * S, zPos);
            sp.rotation.z = (rand() - 0.5) * 0.12;
            bodyPivot.add(sp);
        }
        backSpineGeo.dispose();
    }

    if (hasLeafBandana) {
        const bandPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            bandPts.push([Math.sin(a) * 0.084 * S, 0.036 * S - Math.cos(a) * 0.018 * S, L.halfL * 0.64 + Math.cos(a) * 0.072 * S]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.015 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(markNamedPart(makeMesh('iguana_bandana', bandGeo, matBandana)));
        bandGeo.dispose();

        const knotGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.028 * S, 0.008 * S, 2, 2.2);
        const knot = makeMesh('iguana_bandana_knot', knotGeo, matBandana);
        knot.position.set(-0.026 * S, 0.056 * S, L.halfL * 0.64 - 0.066 * S);
        knot.rotation.set(0.22, -0.35, 0.18);
        bodyPivot.add(knot);
        knotGeo.dispose();

        const charmGeo = makeBeveledExtrude(
            [[0, 0.022 * S], [0.016 * S, 0.008 * S], [0.012 * S, -0.016 * S], [0, -0.008 * S], [-0.012 * S, -0.016 * S], [-0.016 * S, 0.008 * S]],
            0.012 * S, 0.0035 * S, { axis: 'z', cornerRadius: 0.005 * S }
        );
        const charm = makeMesh('iguana_hibiscus_charm', charmGeo, matCharm, false);
        charm.position.set(0.038 * S, 0.016 * S, L.halfL * 0.64 + 0.068 * S);
        charm.rotation.y = 0.42;
        bodyPivot.add(charm);
        charmGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.054 * S, 0.028 * S, 0.058 * S, 0.012 * S, 2, 2.25);
    const toeGeo = makeSmoothBlob(0.010 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 0.78, scaleY: 0.72, scaleZ: 1.45 });
    const legPairLens = { f: L.legLen, r: L.legLen };

    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.020 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matSkin, {
                upperLen: pairLegLen * 0.54, lowerLen: pairLegLen * 0.46,
                rTop: 0.034 * S, rJoint: 0.027 * S, rEnd: 0.023 * S, chubbyFlare: 0.20, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.66), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`iguana_paw_${prefix}${side}`, pawGeo, matSkin);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.006 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);

            for (const [tIdx, tOffX] of [-0.016, 0, 0.016].entries()) {
                const toe = makeMesh(`iguana_toe_${prefix}${side}_${tIdx + 1}`, toeGeo, matClaw);
                toe.position.set(tOffX * S, -0.004 * S, 0.028 * S);
                toe.rotation.y = tOffX * 8.5;
                paw.add(toe);
            }
        }
    }
    pawGeo.dispose(); toeGeo.dispose();

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.008 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 28], y: [-45, 45] }
    }));
    const tailPts = [
        [0, 0, 0.028 * S],
        [0.026 * S, -0.016 * S, -L.tailLen * 0.34],
        [-0.018 * S, -0.012 * S, -L.tailLen * 0.70],
        [0.014 * S, 0.012 * S, -L.tailLen]
    ];
    const tailRadii = [0.044 * S, 0.032 * S, 0.020 * S, 0.010 * S];
    const tailRes = makeSkinnedTube('iguana_tail', tailPts, tailRadii, matSkin, { boneCount: 3, bonePrefix: 'tail', parent: tailPivot });

    for (const [bIdx, b] of tailRes.bones.entries()) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-40, 40] } });
        const rBand = (0.034 - bIdx * 0.009) * S;
        const bandGeo = new THREE.TorusGeometry(rBand, 0.0042 * S, 8, 14);
        const bandMesh = makeMesh(`iguana_tail_band_${bIdx + 1}`, bandGeo, matStripe);
        bandMesh.position.set(0, 0, -0.025 * S);
        b.add(bandMesh);
        bandGeo.dispose();
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.045 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_iguana_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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