// Asset: winged_flying_pig | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Kawaii vinyl chibi flying pig with sculpted snout, floppy asymmetric ears, corkscrew tail & 3-stage feathered angel wings.

export const meta = {
    id: 'winged_flying_pig',
    name: 'Winged Flying Pig',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs', 'foldable_wings'],
    sceneTags: ['pet', 'pig', 'winged_pig', 'flying_pig', 'fantasy', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sakura_pink', options: ['sakura_pink', 'golden_truffle', 'cloud_lavender'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.23, max: 0.30, step: 0.02 },
        wingSpanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        hasHaloAndCollar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sakura Sky Piglet', values: { colorway: 'sakura_pink', accentColor: '', bodyLength: 0.26, wingSpanRatio: 1.0, hasHaloAndCollar: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Teacup Flutter Pig', values: { colorway: 'sakura_pink', accentColor: '', bodyLength: 0.23, wingSpanRatio: 0.75, hasHaloAndCollar: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Truffle Seraph', values: { colorway: 'golden_truffle', accentColor: '', bodyLength: 0.30, wingSpanRatio: 1.30, hasHaloAndCollar: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Cloud Pig', values: { colorway: 'cloud_lavender', accentColor: '#00E5FF', bodyLength: 0.26, wingSpanRatio: 1.05, hasHaloAndCollar: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Meadow Glider', values: { colorway: 'golden_truffle', accentColor: '#FF9E2C', bodyLength: 0.28, wingSpanRatio: 1.20, hasHaloAndCollar: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_mochi_shiba', 'cloud_perch_pedestal', 'golden_apple_treat', 'wooden_farm_fence'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch, makeConformedSaddlePad,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, makeFaceted, snapToSurface, attachFacialMorphTargets,
        makeBackMountWingChain, buildAvianWingPlumage,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sakura_pink', 'golden_truffle', 'cloud_lavender'], 'sakura_pink');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.30, 0.26);
    const wingSpanRatio = clamp(options.wingSpanRatio, 0.75, 1.30, 1.0);
    const hasHaloAndCollar = options.hasHaloAndCollar !== undefined ? Boolean(options.hasHaloAndCollar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpanRatio, hasHaloAndCollar, nightMode, scale: S });

    const PALETTES = {
        sakura_pink: {
            skin: '#F7B2C4', belly: '#FFE8F0', snout: '#ED87A5', hoof: '#6E473B',
            feather: '#FFF8EE', covert: '#F8DEC8', collar: '#C93B4B', brass: '#D4A24C', glow: '#FF9E2C'
        },
        golden_truffle: {
            skin: '#F2C68D', belly: '#FFF5E2', snout: '#DE9262', hoof: '#5A3A22',
            feather: '#FFFDF5', covert: '#EBD09B', collar: '#2F6FD6', brass: '#E0B24C', glow: '#FF9E2C'
        },
        cloud_lavender: {
            skin: '#D6C4F0', belly: '#F2ECFF', snout: '#B393E0', hoof: '#524B6B',
            feather: '#EEF5FB', covert: '#C8D8F2', collar: '#3B8C5A', brass: '#B8C4D0', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sakura_pink;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, craniumH: 0.205 * S, headLen: 0.208 * S, craniumW: 0.236 * S,
        torsoLen: bodyLength * S, halfL: bodyLength * 0.5 * S,
        chestRx: 0.108 * S, chestRy: 0.102 * S,
        legLen: 0.098 * S, hipY: 0.142 * S,
        frontZ: bodyLength * 0.29 * S, rearZ: -bodyLength * 0.29 * S,
        humerusLen: 0.115 * S * wingSpanRatio,
        radiusLen: 0.135 * S * wingSpanRatio,
        manusLen: 0.145 * S * wingSpanRatio
    });

    const matSkin = makeMat('mat_pig_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matBelly = makeMat('mat_pig_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matSnout = makeMat('mat_pig_snout', 'organic_skin', { color: pal.snout, roughness: 0.40, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.05 });
    const matHoof = makeMat('mat_pig_hoof', 'secondary_trim', { color: pal.hoof, roughness: 0.68, metalness: 0.04, microKind: 'horn_bone' });
    const matFeather = makeMat('mat_pig_feather', 'cloth_accent', { color: pal.feather, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold' });
    const matCovert = makeMat('mat_pig_covert', 'secondary_trim', { color: pal.covert, roughness: 0.64, metalness: 0.04, microKind: 'cloth_fold' });
    const matCollar = makeMat('mat_pig_collar', 'cloth_accent', { color: pal.collar, roughness: 0.74, metalness: 0.04, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_pig_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matEye = makeMat('mat_pig_eye', 'glass_clear', { color: '#1A1D24', roughness: 0.07, metalness: 0.10 });
    const matBlush = makeMat('mat_pig_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matCatchlight = makeMat('mat_pig_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matGlow = makeMat('mat_pig_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sakura_pink;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pig_skin) matByName.mat_pig_skin.color.set(p.skin);
        if (matByName.mat_pig_belly) matByName.mat_pig_belly.color.set(p.belly);
        if (matByName.mat_pig_snout) matByName.mat_pig_snout.color.set(p.snout);
        if (matByName.mat_pig_hoof) matByName.mat_pig_hoof.color.set(p.hoof);
        if (matByName.mat_pig_feather) matByName.mat_pig_feather.color.set(p.feather);
        if (matByName.mat_pig_covert) matByName.mat_pig_covert.color.set(p.covert);
        if (matByName.mat_pig_collar) matByName.mat_pig_collar.color.set(p.collar);
        if (matByName.mat_pig_brass) matByName.mat_pig_brass.color.set(p.brass);
        if (matByName.mat_pig_glow) {
            matByName.mat_pig_glow.color.set(g);
            setDayEmissive(matByName.mat_pig_glow, g, 0.22);
            setNightEmissive(matByName.mat_pig_glow, g, 1.40);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 1.00, 0.012 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('pig_torso', torsoGeo, matSkin)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.62, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('pig_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const saddleSpotGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.44, L.halfL * 0.16, {
        thickness: 0.0026 * S, clearance: -0.0004 * S, spanAngleDeg: 54
    });
    bodyPivot.add(makeMesh('pig_dorsal_marking', saddleSpotGeo, matBelly));
    saddleSpotGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.44, L.halfL * 0.70], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.056 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.12, snoutProtrude: 0.08, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('pig_head', headGeo, matSkin));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.138 * L.craniumH;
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
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 30, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const snoutGeo = makeRoundedBox(0.068 * S, 0.048 * S, 0.036 * S, 0.017 * S, 2, 2.5);
    const snoutMesh = markNamedPart(makeMesh('pig_snout', snoutGeo, matSnout));
    snapToSurface(snoutMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -14, normalOffset: 0.004 * S });
    snoutGeo.dispose();

    const rNostril = 0.0085 * S;
    const nostrilGeo = makeSmoothBlob(rNostril, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.72, scaleY: 1.25, scaleZ: 0.48 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nostril = makeMesh(`pig_nostril_${side}`, nostrilGeo, matHoof, false);
        nostril.position.set(sgn * 0.014 * S, 0.001 * S, 0.016 * S);
        snoutMesh.add(nostril);
    }
    nostrilGeo.dispose();

    const blushGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`pig_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 42, elevationDeg: -18, normalOffset: -0.001 * S });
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

    const earGeo = makeBeveledExtrude([[-0.038 * S, 0], [0.038 * S, 0], [0.006 * S, 0.088 * S]], 0.022 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.017 * S });
    const earInnerGeo = makeBeveledExtrude([[-0.024 * S, 0.008 * S], [0.024 * S, 0.008 * S], [0.004 * S, 0.064 * S]], 0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.011 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.072 * S, 0.068 * S, 0.014 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-22, 28], z: [-25, 25] }
        });
        const pitchX = side === 'l' ? 0.24 : 0.42;
        const rollZ = side === 'l' ? 0.42 : -0.26;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [pitchX, sgn * 0.14, rollZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`pig_ear_${side}`, earGeo, matSkin);
        earMesh.position.set(0, -0.014 * S, 0);
        const innerEar = makeMesh(`pig_ear_inner_${side}`, earInnerGeo, matSnout);
        innerEar.position.set(0, -0.012 * S, 0.009 * S);
        earOff.add(earMesh, innerEar);
    }
    earGeo.dispose(); earInnerGeo.dispose();

    if (hasHaloAndCollar) {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.092 * S, 0.036 * S - Math.cos(a) * 0.018 * S, L.halfL * 0.62 + Math.cos(a) * 0.080 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('pig_collar', collarGeo, matCollar));
        collarGeo.dispose();

        const rBell = 0.020 * S;
        const bell = makeMesh('pig_collar_bell', new THREE.SphereGeometry(rBell, 10, 8), matGlow, false);
        bell.position.set(0.016 * S, 0.002 * S, L.halfL * 0.62 + 0.090 * S);
        bodyPivot.add(bell);

        const bowGeo = makeRoundedBox(0.028 * S, 0.018 * S, 0.012 * S, 0.006 * S, 2, 2.4);
        for (const sgn of [-1, 1]) {
            const bowTab = makeMesh(`pig_collar_bow_${sgn > 0 ? 'l' : 'r'}`, bowGeo, matCollar);
            bowTab.position.set(0.016 * S + sgn * 0.020 * S, 0.014 * S, L.halfL * 0.62 + 0.084 * S);
            bowTab.rotation.z = sgn * 0.24;
            bodyPivot.add(bowTab);
        }
        bowGeo.dispose();

        const rHalo = 0.068 * S;
        const haloPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            haloPts.push([Math.cos(a) * rHalo, L.craniumH * 0.64, Math.sin(a) * rHalo - 0.008 * S]);
        }
        const haloGeo = makeTaperedTube(haloPts, 0.0085 * S, 20, 8, { closed: true });
        const haloMesh = markNamedPart(makeMesh('pig_angel_halo', haloGeo, matBrass));
        haloMesh.userData.allowFloat = true;
        headPivot.add(haloMesh);
        haloGeo.dispose();

        const haloGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
        const haloGem = makeMesh('pig_halo_gem', haloGemGeo, matGlow, false);
        haloGem.position.set(0, L.craniumH * 0.64, rHalo - 0.008 * S);
        haloGem.userData.allowFloat = true;
        headPivot.add(haloGem);
        haloGemGeo.dispose();
    }

    const sWing = torsoSpec.evalAtZ(L.halfL * 0.12);
    const wingScapulaX = sWing.rx * 0.62;
    const wingTuftGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.35 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body', wingType: 'avian', scale: S * 0.44,
            scapulaPos: [sgn * wingScapulaX, sWing.topY - 0.018 * S, L.halfL * 0.12],
            humerusLength: L.humerusLen, radiusLength: L.radiusLen, manusLength: L.manusLen,
            foldAmount: 0.06
        });
        markNamedPart(chain.shoulderPivot);
        const tuft = makeMesh(`pig_wing_tuft_${side}`, wingTuftGeo, matCovert);
        tuft.position.set(sgn * 0.012 * S, 0.006 * S, -0.006 * S);
        chain.shoulderHost.add(tuft);

        buildAvianWingPlumage(chain, {
            primary: matFeather,
            covert: matCovert,
            tip: matFeather,
            frame: matCovert
        }, {
            scale: S * 0.46,
            style: 'avian_organic',
            scapularCount: 3,
            secondaryCount: 5,
            primaryCount: 5
        });

        addCollider({
            name: `col_pig_wing_${side}`, type: 'box', parentNode: chain.elbowPivot,
            center: [chain.radiusEndLocal[0] * 0.5, chain.radiusEndLocal[1] * 0.4, chain.radiusEndLocal[2] * 0.5 - 0.03 * S],
            halfExtents: [L.radiusLen * 0.75, 0.045 * S, 0.085 * S], layer: 'creature'
        });
    }
    wingTuftGeo.dispose();

    const hoofGeo = makeRoundedBox(0.046 * S, 0.030 * S, 0.052 * S, 0.012 * S, 2, 2.25);
    const hoofCleftGeo = makeRoundedBox(0.008 * S, 0.022 * S, 0.014 * S, 0.003 * S, 1, 2.1);
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.36;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.022 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matSkin, {
                upperLen: pairLegLen * 0.54, lowerLen: pairLegLen * 0.46,
                rTop: 0.034 * S, rJoint: 0.027 * S, rEnd: 0.022 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.60), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            const hoof = makeMesh(`pig_hoof_${prefix}${side}`, hoofGeo, matHoof);
            hoof.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.007 * S, leg.endLocalPos[2] + 0.006 * S);
            const cleft = makeMesh(`pig_hoof_cleft_${prefix}${side}`, hoofCleftGeo, matEye, false);
            cleft.position.set(0, -0.002 * S, 0.023 * S);
            hoof.add(cleft);
            leg.lowerBone.add(hoof);
        }
    }
    hoofGeo.dispose(); hoofCleftGeo.dispose();

    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);
    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.024 * S, -L.halfL * 0.82], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    }));
    const curlPts = [
        [0, 0, 0.022 * S],
        [0, 0.012 * S, -0.018 * S],
        [0.016 * S, 0.032 * S, -0.038 * S],
        [0.004 * S, 0.052 * S, -0.024 * S],
        [-0.014 * S, 0.044 * S, -0.044 * S],
        [0.002 * S, 0.058 * S, -0.062 * S]
    ];
    const curlRadii = [0.015 * S, 0.013 * S, 0.011 * S, 0.010 * S, 0.0085 * S, 0.006 * S];
    const tailRes = makeSkinnedTube('pig_curly_tail', curlPts, curlRadii, matSnout, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 18, radialSeg: 8
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.032 * S, L.headLen * 0.54], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_pig_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((legPairLens.f + legPairLens.r) * 0.5).toFixed(4)),
            frontLegLength: Number(legPairLens.f.toFixed(4)),
            rearLegLength: Number(legPairLens.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            wingSpan: Number(((wingScapulaX + L.humerusLen + L.radiusLen + L.manusLen) * 2).toFixed(4))
        }
    });
}