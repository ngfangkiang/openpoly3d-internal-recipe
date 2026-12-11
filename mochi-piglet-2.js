// Asset: mochi_piglet | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2A pet_companion) | Rig: quadruped_creature
// Vinyl Chibi Piglet with corkscrew tail, cloven trotters, floppy ear asymmetry & facial morphs

export const meta = {
    id: 'mochi_piglet',
    name: 'Mochi Piglet',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'piglet', 'pig', 'farm', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sakura_pink', options: ['sakura_pink', 'spotted_berkshire', 'golden_truffle'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.27, min: 0.24, max: 0.31, step: 0.01 },
        collarStyle: { type: 'select', group: 'structure', default: 'bandana_bell', options: ['none', 'bandana_bell', 'clover_ribbon'] },
        hasMudBoots: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sakura Piglet',
            values: { colorway: 'sakura_pink', accentColor: '', bodyLength: 0.27, collarStyle: 'bandana_bell', hasMudBoots: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Teacup Runt',
            values: { colorway: 'sakura_pink', accentColor: '', bodyLength: 0.24, collarStyle: 'none', hasMudBoots: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Chonky Berkshire',
            values: { colorway: 'spotted_berkshire', accentColor: '', bodyLength: 0.31, collarStyle: 'bandana_bell', hasMudBoots: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Lantern Truffle',
            values: { colorway: 'golden_truffle', accentColor: '#FF9E2C', bodyLength: 0.27, collarStyle: 'clover_ribbon', hasMudBoots: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Rainboot Piggy',
            values: { colorway: 'spotted_berkshire', accentColor: '#00E5FF', bodyLength: 0.28, collarStyle: 'clover_ribbon', hasMudBoots: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['wooden_pig_trough', 'hay_bale_stack', 'apple_basket_prop', 'wooden_garden_fence'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeConformedSaddlePad, makeSkinnedLimb, makeSkinnedTube,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeRoundedBox,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sakura_pink', 'spotted_berkshire', 'golden_truffle'], 'sakura_pink');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.24, 0.31, 0.27);
    const collarStyle = pick(options.collarStyle, ['none', 'bandana_bell', 'clover_ribbon'], 'bandana_bell');
    const hasMudBoots = Boolean(options.hasMudBoots);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, collarStyle, hasMudBoots, nightMode, scale: S });

    const PALETTES = {
        sakura_pink: {
            coat: '#F7B5C2', belly: '#FFF2F5', spot: '#E68A9E', snout: '#F293A8',
            hoof: '#6B4845', collar: '#C93B4B', boot: '#F2B83B', metal: '#D4A24C', glow: '#FF9E2C'
        },
        spotted_berkshire: {
            coat: '#F5DDD8', belly: '#FFF7F4', spot: '#4B444B', snout: '#EB9BA8',
            hoof: '#3A363D', collar: '#2F6FD6', boot: '#3B8C5A', metal: '#D4A24C', glow: '#00E5FF'
        },
        golden_truffle: {
            coat: '#EBC299', belly: '#FFF6E5', spot: '#A66E46', snout: '#E09986',
            hoof: '#5A3A22', collar: '#3B8C5A', boot: '#C93B4B', metal: '#E6B84C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sakura_pink;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.204 * S,
        craniumW: 0.232 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.104 * S,
        chestRy: 0.098 * S,
        legLen: 0.096 * S,
        hipY: 0.142 * S,
        frontZ: bodyLength * 0.29 * S,
        rearZ: -bodyLength * 0.29 * S
    });

    const matCoat = makeMat('mat_pig_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.44, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matBelly = makeMat('mat_pig_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matSpot = makeMat('mat_pig_spot', 'organic_skin', {
        color: pal.spot, roughness: 0.46, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.06
    });
    const matSnout = makeMat('mat_pig_snout', 'organic_skin', {
        color: pal.snout, roughness: 0.36, metalness: 0.02, aoShadowTint: 'warm_peach'
    });
    const matHoof = makeMat('mat_pig_hoof', 'secondary_trim', {
        color: pal.hoof, roughness: 0.32, metalness: 0.06, microKind: 'horn_bone'
    });
    const matEye = makeMat('mat_pig_eye', 'glass_clear', {
        color: '#1A1D24', roughness: 0.07, metalness: 0.10
    });
    const matCatchlight = makeMat('mat_pig_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_pig_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matCollar = makeMat('mat_pig_collar', 'cloth_accent', {
        color: pal.collar, roughness: 0.74, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matBoot = makeMat('mat_pig_boot', 'primary_surface', {
        color: pal.boot, roughness: 0.34, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_pig_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.54
    });
    const matCharm = makeMat('mat_pig_charm', 'emissive_core', {
        color: pal.metal, roughness: 0.20, metalness: 0.50,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sakura_pink;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pig_coat) matByName.mat_pig_coat.color.set(p.coat);
        if (matByName.mat_pig_belly) matByName.mat_pig_belly.color.set(p.belly);
        if (matByName.mat_pig_spot) matByName.mat_pig_spot.color.set(p.spot);
        if (matByName.mat_pig_snout) matByName.mat_pig_snout.color.set(p.snout);
        if (matByName.mat_pig_hoof) matByName.mat_pig_hoof.color.set(p.hoof);
        if (matByName.mat_pig_collar) matByName.mat_pig_collar.color.set(p.collar);
        if (matByName.mat_pig_boot) matByName.mat_pig_boot.color.set(p.boot);
        if (matByName.mat_pig_metal) matByName.mat_pig_metal.color.set(p.metal);
        if (matByName.mat_pig_charm) {
            matByName.mat_pig_charm.color.set(p.metal);
            setDayEmissive(matByName.mat_pig_charm, g, 0.15);
            setNightEmissive(matByName.mat_pig_charm, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.98, 1.02, 0.012 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('pig_torso', torsoGeo, matCoat)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.88 });
    const bellyPatch = makeMesh('pig_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const dorsalSpotGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.36, L.halfL * 0.24, {
        spanAngleDeg: 112, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('pig_dorsal_spot', dorsalSpotGeo, matSpot));
    dorsalSpotGeo.dispose();

    const rumpSpotGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.84, -L.halfL * 0.44, {
        spanAngleDeg: 92, thickness: 0.0024 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('pig_rump_spot', rumpSpotGeo, matSpot));
    rumpSpotGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.42, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 24], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.052 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 24], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.12, snoutProtrude: 0.08, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('pig_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.136 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`pig_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`pig_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`pig_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const snoutGeo = makeRoundedBox(0.068 * S, 0.048 * S, 0.036 * S, 0.017 * S, 3, 2.35);
    const snoutMesh = markNamedPart(makeMesh('pig_snout', snoutGeo, matSnout));
    snapToSurface(snoutMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -14, normalOffset: 0.006 * S });
    snoutGeo.dispose();

    const nostrilGeo = makeSmoothBlob(0.0085 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.78, scaleY: 1.32, scaleZ: 0.42 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nostril = makeMesh(`pig_nostril_${side}`, nostrilGeo, matHoof, false);
        nostril.position.set(sgn * 0.0135 * S, 0.001 * S, 0.016 * S);
        snoutMesh.add(nostril);
    }
    nostrilGeo.dispose();

    const blushGeo = makeSmoothBlob(0.0165 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.72, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`pig_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -17, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.048 * S, 0.064 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    });
    const tongueGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.15, scaleY: 0.58, scaleZ: 0.92 });
    const tongueMesh = makeMesh('pig_tongue', tongueGeo, matSnout, false);
    tongueMesh.position.set(0, -0.006 * S, 0.022 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const tuftPts = [
        [0.006 * S, 0.088 * S, 0.012 * S],
        [0.014 * S, 0.114 * S, 0.026 * S],
        [0.004 * S, 0.122 * S, 0.044 * S]
    ];
    const tuftGeo = makeTaperedTube(tuftPts, [0.012 * S, 0.009 * S, 0.003 * S], 10, 7);
    headPivot.add(makeMesh('pig_crown_tuft', tuftGeo, matSpot));
    tuftGeo.dispose();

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

    const earGeo = makeBeveledExtrude(
        [[-0.044 * S, 0], [0.044 * S, 0], [0.026 * S, 0.088 * S], [-0.018 * S, 0.094 * S]],
        0.022 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.018 * S }
    );
    const earInnerGeo = makeBeveledExtrude(
        [[-0.026 * S, 0.012 * S], [0.026 * S, 0.012 * S], [0.014 * S, 0.068 * S], [-0.010 * S, 0.072 * S]],
        0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.011 * S }
    );
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.072 * S, 0.068 * S, 0.010 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-22, 24], z: [-28, 28] }
        });
        const rotEar = side === 'l' ? [0.34, 0.14, 0.38] : [0.64, -0.10, -0.46];
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, rotEar, [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`pig_ear_${side}`, earGeo, matCoat);
        earMesh.position.set(0, -0.016 * S, 0);
        earOff.add(earMesh);
        const earInner = makeMesh(`pig_ear_inner_${side}`, earInnerGeo, matSnout, false);
        earInner.position.set(0, -0.014 * S, 0.010 * S);
        earOff.add(earInner);
    }
    earGeo.dispose();
    earInnerGeo.dispose();

    if (collarStyle !== 'none') {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.088 * S,
                0.036 * S - Math.cos(a) * 0.020 * S,
                L.halfL * 0.64 + Math.cos(a) * 0.078 * S
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('pig_collar_strap', collarGeo, matCollar));
        collarGeo.dispose();

        if (collarStyle === 'bandana_bell') {
            const bandanaGeo = makeBeveledExtrude(
                [[-0.052 * S, 0.016 * S], [0.052 * S, 0.016 * S], [0, -0.048 * S]],
                0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.012 * S }
            );
            const bandana = makeMesh('pig_bandana', bandanaGeo, matCollar);
            bandana.position.set(0, 0.008 * S, L.halfL * 0.64 + 0.082 * S);
            bandana.rotation.x = 0.22;
            bodyPivot.add(bandana);
            bandanaGeo.dispose();

            const bellRingGeo = new THREE.TorusGeometry(0.009 * S, 0.0028 * S, 6, 10);
            const bellRing = makeMesh('pig_bell_ring', bellRingGeo, matMetal, false);
            bellRing.position.set(0.014 * S, 0.015 * S, L.halfL * 0.64 + 0.086 * S);
            bodyPivot.add(bellRing);
            bellRingGeo.dispose();

            const rBell = 0.021 * S;
            const bellGeo = new THREE.SphereGeometry(rBell, 10, 8);
            const bell = makeMesh('pig_collar_bell', bellGeo, matCharm, false);
            bell.position.set(0.014 * S, -0.002 * S, L.halfL * 0.64 + 0.090 * S);
            bodyPivot.add(bell);
            bellGeo.dispose();

            const knotGeo = makeRoundedBox(0.028 * S, 0.016 * S, 0.016 * S, 0.006 * S, 2, 2.2);
            const knot = makeMesh('pig_collar_knot', knotGeo, matCollar);
            knot.position.set(-0.076 * S, 0.032 * S, L.halfL * 0.64 + 0.020 * S);
            knot.rotation.set(0.15, -0.45, 0.35);
            bodyPivot.add(knot);
            knotGeo.dispose();
        } else if (collarStyle === 'clover_ribbon') {
            const leafGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.0, scaleY: 1.15, scaleZ: 0.42 });
            const cx = 0.012 * S;
            const cy = 0.002 * S;
            const cz = L.halfL * 0.64 + 0.088 * S;
            const leafAngles = [0, 2.094, 4.188];
            for (let i = 0; i < leafAngles.length; i++) {
                const ang = leafAngles[i];
                const leaf = makeMesh(`pig_clover_leaf_${i + 1}`, leafGeo, matCollar);
                leaf.position.set(cx + Math.cos(ang) * 0.013 * S, cy + Math.sin(ang) * 0.013 * S, cz);
                leaf.rotation.z = ang - Math.PI * 0.5;
                bodyPivot.add(leaf);
            }
            leafGeo.dispose();

            const gemGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
            const gem = makeMesh('pig_clover_gem', gemGeo, matCharm, false);
            gem.position.set(cx, cy, cz + 0.006 * S);
            bodyPivot.add(gem);
            gemGeo.dispose();

            const ribGeo = makeRoundedBox(0.016 * S, 0.044 * S, 0.008 * S, 0.004 * S, 2, 2.2);
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const rib = makeMesh(`pig_ribbon_tail_${side}`, ribGeo, matCollar);
                rib.position.set(cx + sgn * 0.014 * S, cy - 0.022 * S, cz - 0.003 * S);
                rib.rotation.set(0.18, 0, sgn * 0.28);
                bodyPivot.add(rib);
            }
            ribGeo.dispose();
        }
    }

    const hoofBaseGeo = makeRoundedBox(0.050 * S, 0.026 * S, 0.054 * S, 0.012 * S, 2, 2.2);
    const toeGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.78, scaleY: 0.84, scaleZ: 1.18 });
    const bootCuffGeo = makeRoundedBox(0.062 * S, 0.040 * S, 0.066 * S, 0.015 * S, 2, 2.25);
    const bootRimGeo = new THREE.TorusGeometry(0.028 * S, 0.006 * S, 6, 12);
    bootRimGeo.rotateX(Math.PI * 0.5);

    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.021 * S);
        legPairLens[prefix] = pairLegLen;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.54,
                lowerLen: pairLegLen * 0.46,
                rTop: 0.036 * S,
                rJoint: 0.029 * S,
                rEnd: 0.023 * S,
                chubbyFlare: 0.22,
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.60), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const hoofBase = makeMesh(`pig_hoof_${prefix}${side}`, hoofBaseGeo, matHoof);
            hoofBase.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.007 * S, leg.endLocalPos[2] + 0.006 * S);
            leg.lowerBone.add(hoofBase);

            for (const tSide of ['a', 'b']) {
                const tSgn = tSide === 'a' ? -1 : 1;
                const toe = makeMesh(`pig_toe_${tSide}_${prefix}${side}`, toeGeo, matHoof);
                toe.position.set(
                    leg.endLocalPos[0] + tSgn * 0.012 * S,
                    leg.endLocalPos[1] - 0.008 * S,
                    leg.endLocalPos[2] + 0.022 * S
                );
                leg.lowerBone.add(toe);
            }

            if (hasMudBoots) {
                const bootCuff = makeMesh(`pig_boot_${prefix}${side}`, bootCuffGeo, matBoot);
                bootCuff.position.set(leg.endLocalPos[0], leg.endLocalPos[1] + 0.004 * S, leg.endLocalPos[2] + 0.008 * S);
                leg.lowerBone.add(bootCuff);
                const bootRim = makeMesh(`pig_boot_rim_${prefix}${side}`, bootRimGeo, matBelly);
                bootRim.position.set(leg.endLocalPos[0], leg.endLocalPos[1] + 0.023 * S, leg.endLocalPos[2] + 0.006 * S);
                leg.lowerBone.add(bootRim);
            }
        }
    }
    hoofBaseGeo.dispose();
    toeGeo.dispose();
    bootCuffGeo.dispose();
    bootRimGeo.dispose();

    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);
    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.026 * S, -L.halfL * 0.82], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailPts = [];
    const tailRadii = [];
    const curlSteps = 10;
    for (let i = 0; i <= curlSteps; i++) {
        const u = i / curlSteps;
        const theta = u * Math.PI * 2.15;
        const rCurl = (0.010 + 0.014 * Math.sin(u * Math.PI)) * S;
        const x = Math.sin(theta) * rCurl;
        const y = (0.012 * u + (1 - Math.cos(theta)) * rCurl * 0.85) * S;
        const z = (-0.018 + -0.056 * u) * S;
        tailPts.push([x, y, z]);
        tailRadii.push((0.014 - 0.006 * u) * S);
    }
    const tailRes = makeSkinnedTube('pig_tail', tailPts, tailRadii, matCoat, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 22, radialSeg: 10
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 30], y: [-40, 40] }
        });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.004 * S, 0.036 * S], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_piglet_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_piglet_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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