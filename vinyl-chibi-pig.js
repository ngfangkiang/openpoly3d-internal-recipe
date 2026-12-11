// Asset: vinyl_chibi_pig | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Description: A lovable, round, and chubby pink pig designed in a stylized, high-quality "vinyl_chibi" Pop Mart aesthetic.

export const meta = {
    id: 'vinyl_chibi_pig',
    name: 'Vinyl Chibi Pig',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'pig', 'animal', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sakura_pink', options: ['sakura_pink', 'peach_blossom', 'wild_boar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.25, min: 0.22, max: 0.29, step: 0.02 },
        hasSpottedCoat: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sakura Piglet', values: { colorway: 'sakura_pink', accentColor: '', bodyLength: 0.25, hasSpottedCoat: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Teacup Pig', values: { colorway: 'sakura_pink', accentColor: '', bodyLength: 0.22, hasSpottedCoat: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chonky Hog', values: { colorway: 'peach_blossom', accentColor: '', bodyLength: 0.29, hasSpottedCoat: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Pig', values: { colorway: 'peach_blossom', accentColor: '#00E5FF', bodyLength: 0.25, hasSpottedCoat: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Spotted Boar', values: { colorway: 'wild_boar', accentColor: '#FF9E2C', bodyLength: 0.27, hasSpottedCoat: true, nightMode: false, scale: 1.0 } }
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

    const colorway = pick(options.colorway, ['sakura_pink', 'peach_blossom', 'wild_boar'], 'sakura_pink');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.22, 0.29, 0.25);
    const hasSpottedCoat = options.hasSpottedCoat !== undefined ? Boolean(options.hasSpottedCoat) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasSpottedCoat, nightMode, scale: S });

    const PALETTES = {
        sakura_pink: { coat: '#FBC5C5', skin: '#FFF2F2', spot: '#E5989B', hoof: '#B5838D', glow: '#FF3B6B' },
        peach_blossom: { coat: '#FFB5A7', skin: '#FFE5EC', spot: '#F08080', hoof: '#9D8189', glow: '#00E5FF' },
        wild_boar: { coat: '#9C6B3F', skin: '#F4C6A8', spot: '#6E4726', hoof: '#3A414A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.sakura_pink;
    const snoutGlow = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, craniumH: 0.21 * S, headLen: 0.19 * S, craniumW: 0.24 * S,
        torsoLen: bodyLength * S, halfL: bodyLength * 0.5 * S,
        chestRx: 0.115 * S, chestRy: 0.11 * S,
        legLen: 0.08 * S, hipY: 0.12 * S,
        frontZ: bodyLength * 0.32 * S, rearZ: -bodyLength * 0.32 * S
    });

    const matCoat = makeMat('mat_pig_coat', 'organic_skin', { color: pal.coat, roughness: 0.45, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.09 });
    const matSkin = makeMat('mat_pig_skin', 'organic_skin', { color: pal.skin, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.07 });
    const matSpot = makeMat('mat_pig_spot', 'organic_skin', { color: pal.spot, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach' });
    const matEye = makeMat('mat_pig_eye', 'glass_clear', { color: '#1B1E26', roughness: 0.08, metalness: 0.12 });
    const matCatchlight = makeMat('mat_pig_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.70 });
    const matBlush = makeMat('mat_pig_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matSnout = makeMat('mat_pig_snout', 'emissive_core', {
        color: pal.skin, roughness: 0.38, metalness: 0.02,
        emissive: snoutGlow, emissiveIntensity: nightMode ? 1.2 : 0.0,
        dayEmissive: snoutGlow, dayEmissiveIntensity: 0.0, nightEmissive: snoutGlow, nightEmissiveIntensity: 1.2, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sakura_pink;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pig_coat) matByName.mat_pig_coat.color.set(p.coat);
        if (matByName.mat_pig_skin) matByName.mat_pig_skin.color.set(p.skin);
        if (matByName.mat_pig_spot) matByName.mat_pig_spot.color.set(p.spot);
        if (matByName.mat_pig_snout) {
            matByName.mat_pig_snout.color.set(p.skin);
            setDayEmissive(matByName.mat_pig_snout, g, nightMode ? 1.2 : 0.0);
            setNightEmissive(matByName.mat_pig_snout, g, 1.2);
        }
    });

    // Body Setup
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-25, 25], z: [-12, 12] }
    }));
    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.98, 0.98, 0.015 * S, { dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.10 });
    bodyPivot.add(markNamedPart(makeMesh('pig_torso', torsoSpec.makeTorsoGeo(), matCoat)));

    // Belly Patch
    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.35, L.torsoLen * 0.65, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.82 });
    const bellyPatch = makeMesh('pig_belly_patch', bellyGeo, matSkin);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    // Decorative spots (if checked)
    if (hasSpottedCoat) {
        const spotGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.4, scaleY: 0.9, scaleZ: 0.3 });
        for (const [idx, side, az, el, off] of [[1, 'l', 45, 15, -0.002], [2, 'r', -60, 25, -0.002]]) {
            const spot = makeMesh(`pig_spot_${side}_${idx}`, spotGeo, matSpot, false);
            snapToSurface(spot, bodyPivot.children[0], { parent: bodyPivot, azimuthDeg: az, elevationDeg: el, normalOffset: off * S });
        }
        spotGeo.dispose();
    }

    // Neck & Head Setup
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.40, L.halfL * 0.70], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-15, 20], y: [-25, 25], z: [-10, 10] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.05 * S, 0.03 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));
    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.16, snoutProtrude: 0.08, faceFlatten: 0.12
    });
    const headMesh = markNamedPart(makeMesh('pig_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    // Eyes
    const rEye = 0.12 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(1.0, 1.1, 0.5);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.28, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.14, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`pig_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`pig_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.22, rEye * 0.26, rEye * 0.44);
        const clB = makeMesh(`pig_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.22, -rEye * 0.20, rEye * 0.44);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 24, elevationDeg: -4, normalOffset: -rEye * 0.15 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    // The iconic piggy snout (Beveled flat cylinder)
    const snoutShape = makeSmoothBlob(0.026 * S, { wSeg: 12, hSeg: 8, amp: 0.005, scaleX: 1.5, scaleY: 1.1, scaleZ: 0.65 });
    const snoutMesh = makeMesh('pig_snout', snoutShape, matSnout, false);
    snapToSurface(snoutMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -16, normalOffset: 0.002 * S });
    snoutShape.dispose();

    // Piggy Nostrils (two dark indents)
    const nostrilGeo = new THREE.SphereGeometry(0.004 * S, 8, 6);
    nostrilGeo.scale(0.8, 1.2, 0.4);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nostril = makeMesh(`pig_nostril_${side}`, nostrilGeo, matEye, false);
        nostril.position.set(sgn * 0.012 * S, 0, 0.015 * S);
        snoutMesh.add(nostril);
    }
    nostrilGeo.dispose();

    // Rosy Cheeks
    const blushGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.4, scaleY: 0.8, scaleZ: 0.3 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`pig_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 36, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: snoutMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    // Floppy/Folded Piggy Ears
    const earGeo = makeBeveledExtrude([[-0.032 * S, 0], [0.032 * S, 0], [0, 0.08 * S]], 0.018 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.012 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.065 * S, 0.07 * S, 0.005 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 15], z: [-20, 20] }
        });
        // Fold forward and out slightly matching pig ears
        const tiltX = 0.35;
        const tiltZ = side === 'l' ? -0.42 : 0.42;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [tiltX, 0, tiltZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`pig_ear_${side}`, earGeo, matSkin);
        earMesh.position.set(0, -0.01 * S, 0);
        earOff.add(earMesh);
    }
    earGeo.dispose();

    // Stubby legs with hooves
    const hoofMat = makeMat('mat_pig_hoof', 'metal_hardware', { color: pal.hoof, roughness: 0.32, metalness: 0.15 });
    const legPairLens = { f: L.legLen, r: L.legLen };
    const legGeo = makeRoundedBox(0.046 * S, 0.030 * S, 0.046 * S, 0.012 * S, 2, 2.0);
    const hoofGeo = makeRoundedBox(0.048 * S, 0.016 * S, 0.048 * S, 0.008 * S, 2, 1.8);

    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.04 * S, L.hipY + originY - 0.02 * S);
        legPairLens[prefix] = pairLegLen;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.55, lowerLen: pairLegLen * 0.45,
                rTop: 0.038 * S, rJoint: 0.030 * S, rEnd: 0.026 * S, chubbyFlare: 0.25, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.60), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            // Foot/leg core
            const legMesh = makeMesh(`pig_foot_core_${prefix}${side}`, legGeo, matCoat);
            legMesh.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.006 * S, leg.endLocalPos[2]);
            leg.lowerBone.add(legMesh);

            // Hoof at bottom
            const hoofMesh = makeMesh(`pig_hoof_${prefix}${side}`, hoofGeo, hoofMat);
            hoofMesh.position.set(0, -0.015 * S, 0);
            legMesh.add(hoofMesh);
        }
    }
    legGeo.dispose(); hoofGeo.dispose();

    // Curly tail (Whip/corkscrew style using SkinnedTube)
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.88);
    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.02 * S, -L.halfL * 0.82], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 30], y: [-40, 40] }
    });
    // Corkscrew shape vertices
    const tailRes = makeSkinnedTube('pig_tail', [
        [0, 0, 0], 
        [0.015 * S, 0.02 * S, -0.02 * S], 
        [0.025 * S, 0.05 * S, -0.01 * S], 
        [0.005 * S, 0.07 * S, 0.01 * S],
        [-0.015 * S, 0.06 * S, -0.01 * S]
    ], [0.018 * S, 0.016 * S, 0.014 * S, 0.012 * S, 0.01 * S], matCoat, { boneCount: 4, bonePrefix: 'tail', parent: tailPivot });

    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 20], y: [-35, 35] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.04 * S, L.headLen * 0.50], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_pig_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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