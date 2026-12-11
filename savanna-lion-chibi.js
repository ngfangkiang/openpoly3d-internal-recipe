// Asset: savanna_lion_chibi | Pack: animal_wild | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'savanna_lion_chibi',
    name: 'Savanna Lion Chibi',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'lion', 'savanna', 'kawaii', 'vinyl_chibi', 'safari'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_savanna', options: ['golden_savanna', 'royal_white', 'mystic_panther'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.27, min: 0.24, max: 0.31, step: 0.02 },
        maneStyle: { type: 'select', group: 'structure', default: 'fluffy_cloud', options: ['fluffy_cloud', 'spiky_hero'] },
        hasCollar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Savanna Simba', values: { colorway: 'golden_savanna', accentColor: '', bodyLength: 0.27, maneStyle: 'fluffy_cloud', hasCollar: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Teacup Lion', values: { colorway: 'golden_savanna', accentColor: '', bodyLength: 0.24, maneStyle: 'fluffy_cloud', hasCollar: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chonky Emperor', values: { colorway: 'golden_savanna', accentColor: '', bodyLength: 0.31, maneStyle: 'fluffy_cloud', hasCollar: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Starlight Guardian', values: { colorway: 'royal_white', accentColor: '#FF9E2C', bodyLength: 0.27, maneStyle: 'spiky_hero', hasCollar: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Shadow Hunter', values: { colorway: 'mystic_panther', accentColor: '#00E5FF', bodyLength: 0.29, maneStyle: 'spiky_hero', hasCollar: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'savanna_oasis_base', 'safari_explorer_hat', 'meat_bone_loot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset, makeSculptedPawOrHoof
    } = K;

    const colorway = pick(options.colorway, ['golden_savanna', 'royal_white', 'mystic_panther'], 'golden_savanna');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.24, 0.31, 0.27);
    const maneStyle = pick(options.maneStyle, ['fluffy_cloud', 'spiky_hero'], 'fluffy_cloud');
    const hasCollar = options.hasCollar !== undefined ? Boolean(options.hasCollar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, maneStyle, hasCollar, nightMode, scale: S });

    const PALETTES = {
        golden_savanna: { coat: '#E29C38', belly: '#FFF1D6', mane: '#8E4A23', collar: '#C93B4B', gem: '#FF9E2C' },
        royal_white: { coat: '#EEF5FB', belly: '#FFFFFF', mane: '#5A6275', collar: '#2F6FD6', gem: '#00E5FF' },
        mystic_panther: { coat: '#2C2B38', belly: '#4F4C62', mane: '#933BC0', collar: '#2E333B', gem: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_savanna;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, craniumH: 0.21 * S, headLen: 0.21 * S, craniumW: 0.24 * S,
        torsoLen: bodyLength * S, halfL: bodyLength * 0.5 * S,
        chestRx: 0.098 * S, chestRy: 0.095 * S,
        legLen: 0.11 * S, hipY: 0.15 * S,
        frontZ: bodyLength * 0.32 * S, rearZ: -bodyLength * 0.32 * S
    });

    const matCoat = makeMat('mat_lion_coat', 'organic_skin', { color: pal.coat, roughness: 0.44, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matBelly = makeMat('mat_lion_belly', 'organic_skin', { color: pal.belly, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matMane = makeMat('mat_lion_mane', 'organic_skin', { color: pal.mane, roughness: 0.52, metalness: 0.01, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.10, microKind: 'leather' });
    const matEye = makeMat('mat_lion_eye', 'glass_clear', { color: '#1B1C22', roughness: 0.08, metalness: 0.15 });
    const matCatchlight = makeMat('mat_lion_cl', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.70 });
    const matBlush = makeMat('mat_lion_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.52, metalness: 0.0 });
    const matCollar = makeMat('mat_lion_collar', 'cloth_accent', { color: pal.collar, roughness: 0.70, metalness: 0.04, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_lion_gem', 'emissive_core', {
        color: pal.gem, roughness: 0.15, metalness: 0.50,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.20, nightEmissive: gemHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_savanna;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_lion_coat) matByName.mat_lion_coat.color.set(p.coat);
        if (matByName.mat_lion_belly) matByName.mat_lion_belly.color.set(p.belly);
        if (matByName.mat_lion_mane) matByName.mat_lion_mane.color.set(p.mane);
        if (matByName.mat_lion_collar) matByName.mat_lion_collar.color.set(p.collar);
        if (matByName.mat_lion_gem) {
            matByName.mat_lion_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_lion_gem, g, 0.20);
            setNightEmissive(matByName.mat_lion_gem, g, 1.40);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-25, 25], z: [-12, 12] }
    }));
    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 1.00, 0.015 * S, { dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.07 });
    bodyPivot.add(markNamedPart(makeMesh('lion_torso', torsoSpec.makeTorsoGeo(), matCoat)));

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.30, L.torsoLen * 0.65, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.82 });
    const bellyPatch = makeMesh('lion_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.45, L.halfL * 0.70], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-15, 20], y: [-30, 30], z: [-12, 12] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.06 * S, 0.03 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-20, 20], y: [-40, 40], z: [-15, 15] }
    }));
    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.12, snoutProtrude: 0.08, faceFlatten: 0.12
    });
    const headMesh = markNamedPart(makeMesh('lion_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.13 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.95, 1.05, 0.50);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.25, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.11, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`lion_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`lion_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.40);
        const clB = makeMesh(`lion_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.40);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 27, elevationDeg: -4, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0.015, scaleX: 1.30, scaleY: 0.80, scaleZ: 0.75 });
    const noseMesh = makeMesh('lion_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -14, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.021 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.15, scaleY: 0.88, scaleZ: 0.75 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`lion_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 10, elevationDeg: -22, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.70, scaleZ: 0.30 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`lion_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 39, elevationDeg: -19, normalOffset: -0.001 * S });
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

    const earGeo = makeBeveledExtrude([[-0.035 * S, 0], [0.035 * S, 0], [0, 0.05 * S], [-0.02 * S, 0.03 * S]], 0.020 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.024 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.075 * S, 0.075 * S, 0.005 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 15], z: [-20, 20] }
        });
        const tiltZ = side === 'l' ? 0.30 : -0.15;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.05, 0, tiltZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`lion_ear_${side}`, earGeo, matCoat);
        earMesh.position.set(0, -0.010 * S, 0);
        earOff.add(earMesh);
    }
    earGeo.dispose();

    const buildManeFluff = () => {
        const maneGroup = makeGroup('lion_mane_group');
        const count = 10;
        for (let i = 0; i < count; i++) {
            const angle = (i / count) * Math.PI * 2;
            const rMax = L.craniumW * 0.62;
            const x = Math.sin(angle) * rMax;
            const y = Math.cos(angle) * rMax * 0.85 + 0.01 * S;
            const z = -0.05 * S - Math.abs(Math.sin(angle)) * 0.02 * S;

            let fluffGeo;
            if (maneStyle === 'fluffy_cloud') {
                fluffGeo = makeSmoothBlob(0.045 * S, { wSeg: 8, hSeg: 6, amp: 0.015, scaleX: 1.25, scaleY: 1.05, scaleZ: 0.90 });
            } else {
                fluffGeo = makeBeveledExtrude([[-0.022 * S, 0], [0.022 * S, 0], [0, 0.065 * S]], 0.035 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S });
            }

            const fluff = makeMesh(`lion_mane_fluff_${i}`, fluffGeo, matMane);
            fluff.position.set(x, y, z);
            if (maneStyle === 'spiky_hero') {
                fluff.rotation.z = -angle - Math.PI / 2;
                fluff.rotation.x = 0.15;
            } else {
                fluff.rotation.z = angle + (Math.random() * 0.1 - 0.05);
            }
            maneGroup.add(fluff);
            fluffGeo.dispose();
        }

        const topTuftGeo = makeBeveledExtrude([[-0.015 * S, 0], [0.015 * S, 0], [0.005 * S, 0.075 * S]], 0.025 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.01 * S });
        const topTuft = makeMesh('lion_mane_top_tuft', topTuftGeo, matMane);
        topTuft.position.set(0.012 * S, L.craniumH * 0.78, -0.04 * S);
        topTuft.rotation.z = -0.22;
        topTuft.rotation.x = 0.1;
        maneGroup.add(topTuft);
        topTuftGeo.dispose();

        return maneGroup;
    };
    headPivot.add(buildManeFluff());

    if (hasCollar) {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.085 * S, 0.042 * S - Math.cos(a) * 0.02 * S, L.halfL * 0.62 + Math.cos(a) * 0.075 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.015 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('lion_collar', collarGeo, matCollar));
        collarGeo.dispose();

        const gem = makeMesh('lion_collar_gem', new THREE.SphereGeometry(0.02 * S, 8, 8), matGem, false);
        gem.scale.set(1.0, 1.0, 0.4);
        gem.position.set(0.012 * S, 0.004 * S, L.halfL * 0.62 + 0.085 * S);
        gem.rotation.x = 0.15;
        bodyPivot.add(gem);
    }

    const pawGroup = makeSculptedPawOrHoof('lion_feline_paw', 'feline_paw', { primary: matBelly, skin: matCoat, pad: matBelly });
    const pawGeo = new THREE.BoxGeometry(0.06 * S, 0.035 * S, 0.065 * S);
    pawGeo.scale(1.0, 1.0, 1.0);

    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.024 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.55, lowerLen: pairLegLen * 0.45,
                rTop: 0.036 * S, rJoint: 0.029 * S, rEnd: 0.025 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.65), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = pawGroup.clone();
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.012 * S);
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose();

    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.88);
    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.025 * S, -L.halfL * 0.84], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 35], y: [-40, 40] }
    });
    const tailRes = makeSkinnedTube('lion_tail', [[0, 0, 0], [0, 0.06 * S, -0.06 * S], [0, 0.12 * S, -0.03 * S]], [0.024 * S, 0.030 * S, 0.022 * S], matCoat, { boneCount: 3, bonePrefix: 'tail', parent: tailPivot });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-35, 35] } });
    }

    const tailTipGeo = makeSmoothBlob(0.025 * S, { wSeg: 8, hSeg: 6, amp: 0.015, scaleX: 1.15, scaleY: 1.15, scaleZ: 1.45 });
    const tailTipMesh = makeMesh('lion_tail_fluff', tailTipGeo, matMane);
    tailTipMesh.position.set(0, 0.02 * S, 0.01 * S);
    tailTipMesh.rotation.x = -0.3;
    tailRes.tipBone.add(tailTipMesh);

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.035 * S, L.headLen * 0.52], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_lion_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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