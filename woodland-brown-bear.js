// Asset: woodland_brown_bear | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Description: A rugged yet cute grizzly/brown bear with a stout body, stylized round snout, fluffy ears, and small tail.

export const meta = {
    id: 'woodland_brown_bear',
    name: 'Woodland Brown Bear',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['bear', 'grizzly', 'wildlife', 'forest', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'grizzly_brown', options: ['grizzly_brown', 'cinnamon_red', 'spirit_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.25, max: 0.32, step: 0.02 },
        hasCollarBell: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Grizzly Bear', values: { colorway: 'grizzly_brown', accentColor: '', bodyLength: 0.28, hasCollarBell: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Baby Cub', values: { colorway: 'grizzly_brown', accentColor: '', bodyLength: 0.25, hasCollarBell: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chonky Kodiak', values: { colorway: 'grizzly_brown', accentColor: '', bodyLength: 0.32, hasCollarBell: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Spirit Guardian', values: { colorway: 'spirit_cream', accentColor: '#00E5FF', bodyLength: 0.28, hasCollarBell: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cinnamon Bear', values: { colorway: 'cinnamon_red', accentColor: '#FF9E2C', bodyLength: 0.30, hasCollarBell: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'cozy_pet_bed', 'food_bowl_kibble', 'wooden_garden_fence'],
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
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['grizzly_brown', 'cinnamon_red', 'spirit_cream'], 'grizzly_brown');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.25, 0.32, 0.28);
    const hasCollarBell = options.hasCollarBell !== undefined ? Boolean(options.hasCollarBell) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasCollarBell, nightMode, scale: S });

    const PALETTES = {
        grizzly_brown: { coat: '#5A3A22', belly: '#422814', collar: '#C93B4B', bell: '#E6B84C', glow: '#FF9E2C' },
        cinnamon_red: { coat: '#9C5433', belly: '#F4C6A8', collar: '#2F6FD6', bell: '#D4A24C', glow: '#00E5FF' },
        spirit_cream: { coat: '#FFF6E5', belly: '#FFFFFF', collar: '#3B8C5A', bell: '#F2B83B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.grizzly_brown;
    const bellHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, craniumH: 0.22 * S, headLen: 0.22 * S, craniumW: 0.24 * S,
        torsoLen: bodyLength * S, halfL: bodyLength * 0.5 * S,
        chestRx: 0.115 * S, chestRy: 0.11 * S,
        legLen: 0.095 * S, hipY: 0.13 * S,
        frontZ: bodyLength * 0.32 * S, rearZ: -bodyLength * 0.30 * S
    });

    const matCoat = makeMat('mat_bear_coat', 'organic_skin', { color: pal.coat, roughness: 0.86, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.10 });
    const matBelly = makeMat('mat_bear_belly', 'organic_skin', { color: pal.belly, roughness: 0.88, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.08 });
    const matEye = makeMat('mat_bear_eye', 'glass_clear', { color: '#111318', roughness: 0.08, metalness: 0.12 });
    const matCatchlight = makeMat('mat_bear_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.70 });
    const matBlush = makeMat('mat_bear_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matCollar = makeMat('mat_bear_collar', 'cloth_accent', { color: pal.collar, roughness: 0.75, metalness: 0.04, microKind: 'cloth_fold' });
    const matBell = makeMat('mat_bear_bell', 'emissive_core', {
        color: pal.bell, roughness: 0.24, metalness: 0.55,
        emissive: bellHex, emissiveIntensity: nightMode ? 1.40 : 0.10,
        dayEmissive: bellHex, dayEmissiveIntensity: 0.10, nightEmissive: bellHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.grizzly_brown;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bear_coat) matByName.mat_bear_coat.color.set(p.coat);
        if (matByName.mat_bear_belly) matByName.mat_bear_belly.color.set(p.belly);
        if (matByName.mat_bear_collar) matByName.mat_bear_collar.color.set(p.collar);
        if (matByName.mat_bear_bell) {
            matByName.mat_bear_bell.color.set(p.bell);
            setDayEmissive(matByName.mat_bear_bell, g, 0.10);
            setNightEmissive(matByName.mat_bear_bell, g, 1.40);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-25, 25], z: [-12, 12] }
    }));
    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.98, 0.96, 0.016 * S, { dorsalRidge: 0.02 * S, sternalKeel: 0.01 * S, bellyFlat: 0.06 * S });
    bodyPivot.add(markNamedPart(makeMesh('bear_torso', torsoSpec.makeTorsoGeo(), matCoat)));

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.30, L.torsoLen * 0.60, 0.01 * S, 1 / (sMid.rx * 1.10), 0, { oval: 0.80 });
    const bellyPatch = makeMesh('bear_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.45, L.halfL * 0.70], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-15, 20], y: [-30, 30], z: [-12, 12] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.05 * S, 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-20, 20], y: [-40, 40], z: [-18, 18] }
    }));
    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.15, snoutProtrude: 0.08, faceFlatten: 0.08
    });
    const headMesh = markNamedPart(makeMesh('bear_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.13 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.95, 1.05, 0.50);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.25, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`bear_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`bear_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.22, rEye * 0.26, rEye * 0.40);
        const clB = makeMesh(`bear_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.22, -rEye * 0.20, rEye * 0.40);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 26, elevationDeg: -2, normalOffset: -rEye * 0.15 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.30, scaleY: 0.80, scaleZ: 0.75 });
    const noseMesh = makeMesh('bear_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -12, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.20, scaleY: 0.85, scaleZ: 0.75 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`bear_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 10, elevationDeg: -18, normalOffset: -0.004 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.30, scaleY: 0.70, scaleZ: 0.30 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`bear_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 38, elevationDeg: -16, normalOffset: -0.001 * S });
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

    const earGeo = makeBeveledExtrude([[-0.04 * S, 0], [0.04 * S, 0], [0, 0.075 * S]], 0.03 * S, 0.01 * S, { axis: 'z', cornerRadius: 0.02 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.072 * S, 0.072 * S, 0.008 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 15], z: [-20, 20] }
        });
        const tiltZ = side === 'l' ? 0.28 : -0.14;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.06, 0, tiltZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`bear_ear_${side}`, earGeo, matCoat);
        earMesh.position.set(0, -0.01 * S, 0);
        earOff.add(earMesh);
    }
    earGeo.dispose();

    if (hasCollarBell) {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.09 * S, 0.04 * S - Math.cos(a) * 0.02 * S, L.halfL * 0.65 + Math.cos(a) * 0.075 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.016 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('bear_collar', collarGeo, matCollar));
        collarGeo.dispose();

        const bell = makeMesh('bear_collar_bell', new THREE.SphereGeometry(0.024 * S, 10, 8), matBell, false);
        bell.position.set(0.015 * S, 0.005 * S, L.halfL * 0.65 + 0.09 * S);
        bodyPivot.add(bell);
    }

    const pawGeo = makeRoundedBox(0.06 * S, 0.035 * S, 0.068 * S, 0.015 * S, 2, 2.25);
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.025 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.55, lowerLen: pairLegLen * 0.45,
                rTop: 0.038 * S, rJoint: 0.032 * S, rEnd: 0.028 * S, chubbyFlare: 0.25, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.60), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            const paw = makeMesh(`bear_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose();

    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.85);
    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.02 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-30, 20], y: [-35, 35] }
    });
    const tailRes = makeSkinnedTube('bear_tail', [[0, 0, 0], [0, 0.03 * S, -0.03 * S], [0, 0.06 * S, -0.01 * S]], [0.024 * S, 0.028 * S, 0.018 * S], matCoat, { boneCount: 3, bonePrefix: 'tail', parent: tailPivot });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 20], y: [-30, 30] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.03 * S, L.headLen * 0.50], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_bear_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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