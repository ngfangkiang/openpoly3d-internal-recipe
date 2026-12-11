// Asset: baby_dragon | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Kawaii vinyl chibi baby dragon with articulated bat-dragon wings, skinned tail, jaw, and synced facial morphs.
// Unified hybrid skeleton (quadruped_creature) · 60-30-10 vinyl PBR · 5 distinct presets.

export const meta = {
    id: 'baby_dragon',
    name: 'Baby Dragon',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.38, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs', 'fire_breath', 'wing_flap'],
    sceneTags: ['pet', 'dragon', 'baby_dragon', 'fantasy', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ember_ruby', options: ['ember_ruby', 'jade_moss', 'frost_sapphire'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.27, min: 0.24, max: 0.31, step: 0.01 },
        hasEmberScarf: { type: 'boolean', group: 'structure', default: true },
        hasDorsalSpines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ember Hatchling', values: { colorway: 'ember_ruby', accentColor: '', bodyLength: 0.27, hasEmberScarf: true, hasDorsalSpines: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Teacup Wyrmling', values: { colorway: 'ember_ruby', accentColor: '', bodyLength: 0.24, hasEmberScarf: false, hasDorsalSpines: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chonky Drake', values: { colorway: 'jade_moss', accentColor: '', bodyLength: 0.31, hasEmberScarf: true, hasDorsalSpines: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Drake', values: { colorway: 'frost_sapphire', accentColor: '#00E5FF', bodyLength: 0.27, hasEmberScarf: true, hasDorsalSpines: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Frostling', values: { colorway: 'frost_sapphire', accentColor: '#FF9E2C', bodyLength: 0.29, hasEmberScarf: false, hasDorsalSpines: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dragon_egg_nest', 'cozy_pet_bed', 'magic_ember_crystal', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, makeStrutBetween,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch, makeConformedSaddlePad,
        makeSkinnedLimb, makeSkinnedTube, makeBackMountWingChain, makeSkinnedWingMembrane,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeRoundedBox,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ember_ruby', 'jade_moss', 'frost_sapphire'], 'ember_ruby');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.24, 0.31, 0.27);
    const hasEmberScarf = options.hasEmberScarf !== undefined ? Boolean(options.hasEmberScarf) : true;
    const hasDorsalSpines = options.hasDorsalSpines !== undefined ? Boolean(options.hasDorsalSpines) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasEmberScarf, hasDorsalSpines, nightMode, scale: S });

    const PALETTES = {
        ember_ruby: {
            scales: '#C9444B',
            scalesDark: '#992C38',
            belly: '#FBE8C8',
            membrane: '#E8885C',
            horn: '#F3DFC1',
            scarf: '#2F6FD6',
            glow: '#FF9E2C'
        },
        jade_moss: {
            scales: '#3E9462',
            scalesDark: '#2A6B46',
            belly: '#F7F0D4',
            membrane: '#92C96B',
            horn: '#EFE2C6',
            scarf: '#C93B4B',
            glow: '#FF9E2C'
        },
        frost_sapphire: {
            scales: '#4D86D6',
            scalesDark: '#335FA3',
            belly: '#EEF5FB',
            membrane: '#8FD3F4',
            horn: '#E8EFF8',
            scarf: '#6E4799',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ember_ruby;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.21 * S,
        craniumW: 0.228 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.098 * S,
        chestRy: 0.094 * S,
        legLen: 0.106 * S,
        hipY: 0.148 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S
    });

    const matScales = makeMat('mat_dragon_scales', 'organic_skin', {
        color: pal.scales, roughness: 0.44, metalness: 0.03,
        microKind: 'scales', normalScale: 0.45, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matScalesDark = makeMat('mat_dragon_ridge', 'secondary_trim', {
        color: pal.scalesDark, roughness: 0.48, metalness: 0.04,
        microKind: 'scales', normalScale: 0.35, aoShadowTint: 'plum_vinyl'
    });
    const matBelly = makeMat('mat_dragon_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matMembrane = makeMat('mat_dragon_membrane', 'organic_skin', {
        color: pal.membrane, roughness: 0.54, metalness: 0.02,
        side: THREE.DoubleSide, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matHorn = makeMat('mat_dragon_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.36, metalness: 0.05, microKind: 'horn_bone', normalScale: 0.35
    });
    const matEye = makeMat('mat_dragon_eye', 'glass_clear', { color: '#171A22', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_dragon_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_dragon_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTongue = makeMat('mat_dragon_tongue', 'organic_skin', { color: '#E86A78', roughness: 0.42, metalness: 0.02 });
    const matScarf = makeMat('mat_dragon_scarf', 'cloth_accent', {
        color: pal.scarf, roughness: 0.78, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_dragon_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86
    });
    const matEmber = makeMat('mat_dragon_ember', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ember_ruby;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dragon_scales) matByName.mat_dragon_scales.color.set(p.scales);
        if (matByName.mat_dragon_ridge) matByName.mat_dragon_ridge.color.set(p.scalesDark);
        if (matByName.mat_dragon_belly) matByName.mat_dragon_belly.color.set(p.belly);
        if (matByName.mat_dragon_membrane) matByName.mat_dragon_membrane.color.set(p.membrane);
        if (matByName.mat_dragon_horn) matByName.mat_dragon_horn.color.set(p.horn);
        if (matByName.mat_dragon_scarf) matByName.mat_dragon_scarf.color.set(p.scarf);
        if (matByName.mat_dragon_ember) {
            matByName.mat_dragon_ember.color.set(g);
            setDayEmissive(matByName.mat_dragon_ember, g, 0.22);
            setNightEmissive(matByName.mat_dragon_ember, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.95, 0.99, 0.015 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    bodyPivot.add(markNamedPart(makeMesh('dragon_torso', torsoSpec.makeTorsoGeo(), matScales)));

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.82);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.84);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.85 });
    const bellyPatch = makeMesh('dragon_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0.005 * S);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const scuteGeo = makeRoundedBox(sMid.rx * 1.06, 0.009 * S, 0.018 * S, 0.004 * S, 2, 2.2);
    for (let i = 0; i < 4; i++) {
        const zScute = (i - 1.5) * (L.torsoLen * 0.145);
        const sl = torsoSpec.evalAtZ(zScute);
        const scute = makeMesh(`dragon_belly_scute_${i + 1}`, scuteGeo, matHorn);
        scute.position.set(0, sl.botY - 0.001 * S, zScute);
        scute.scale.set(0.88 + (1 - Math.abs(i - 1.5) * 0.18) * 0.16, 1, 1);
        bodyPivot.add(scute);
    }
    scuteGeo.dispose();

    const dorsalPadGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.58, L.halfL * 0.52, {
        segZ: 10, segA: 10, spanAngleDeg: 54, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('dragon_dorsal_marking', dorsalPadGeo, matScalesDark));
    dorsalPadGeo.dispose();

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
    const headMesh = markNamedPart(makeMesh('dragon_head', headGeo, matScales));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.14 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`dragon_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`dragon_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`dragon_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 29, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.75 });
    const noseMesh = makeMesh('dragon_snout_bridge', noseGeo, matScalesDark, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const nostrilGeo = makeSmoothBlob(0.0065 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 0.85, scaleY: 1.1, scaleZ: 0.6 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nst = makeMesh(`dragon_nostril_${side}`, nostrilGeo, matEye, false);
        snapToSurface(nst, headMesh, { parent: headPivot, azimuthDeg: sgn * 9, elevationDeg: -12, normalOffset: 0.0015 * S });
    }
    nostrilGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.86, scaleZ: 0.82 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`dragon_muzzle_${side}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const fangGeo = makeBeveledExtrude([[-0.0045 * S, 0], [0.0045 * S, 0], [0, -0.011 * S]], 0.005 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.0018 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fang = makeMesh(`dragon_fang_${side}`, fangGeo, matHorn, false);
        snapToSurface(fang, headMesh, { parent: headPivot, azimuthDeg: sgn * 10, elevationDeg: -25, normalOffset: 0.002 * S });
    }
    fangGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`dragon_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.052 * S, 0.048 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    const chinGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.15 });
    const chinMesh = makeMesh('dragon_lower_jaw', chinGeo, matBelly);
    chinMesh.position.set(0, -0.006 * S, 0.028 * S);
    jawPivot.add(chinMesh);
    chinGeo.dispose();

    const tongueGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.05, scaleY: 0.38, scaleZ: 1.25 });
    const tongueMesh = makeMesh('dragon_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, 0.001 * S, 0.036 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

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

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hornPts = [
            [sgn * 0.042 * S, 0.064 * S, -0.002 * S],
            [sgn * 0.056 * S, 0.105 * S, -0.022 * S],
            [sgn * 0.064 * S, 0.136 * S, -0.052 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.022 * S, 0.015 * S, 0.006 * S], 10, 8, { capEnds: true });
        headPivot.add(makeMesh(`dragon_horn_${side}`, hornGeo, matHorn));
        hornGeo.dispose();
    }

    const ringGeo = new THREE.TorusGeometry(0.017 * S, 0.0042 * S, 8, 12);
    const hornRing = makeMesh('dragon_horn_ring_l', ringGeo, matBrass);
    hornRing.position.set(0.054 * S, 0.100 * S, -0.019 * S);
    hornRing.rotation.set(0.95, 0.22, -0.25);
    headPivot.add(hornRing);
    ringGeo.dispose();

    const earGeo = makeBeveledExtrude(
        [[0, -0.012 * S], [0.022 * S, -0.018 * S], [0.068 * S, 0.014 * S], [0.036 * S, 0.034 * S], [0, 0.016 * S]],
        0.012 * S, 0.0045 * S, { axis: 'z', cornerRadius: 0.010 * S }
    );
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.088 * S, 0.032 * S, -0.012 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-22, 22], z: [-25, 25] }
        });
        const tiltZ = side === 'l' ? 0.24 : -0.06;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.08, sgn * -0.32, tiltZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`dragon_ear_${side}`, earGeo, matScales);
        if (sgn < 0) earMesh.rotation.y = Math.PI;
        earMesh.position.set(sgn * -0.014 * S, 0, 0);
        earOff.add(earMesh);
    }
    earGeo.dispose();

    if (hasDorsalSpines) {
        const frillGeo = makeBeveledExtrude([[0, -0.012 * S], [0.028 * S, 0], [0, 0.012 * S]], 0.009 * S, 0.0035 * S, { axis: 'z', cornerRadius: 0.006 * S });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const frill = makeMesh(`dragon_cheek_frill_${side}`, frillGeo, matHorn);
            snapToSurface(frill, headMesh, { parent: headPivot, azimuthDeg: sgn * 64, elevationDeg: -12, normalOffset: -0.004 * S });
            if (sgn < 0) frill.rotation.z += Math.PI;
        }
        frillGeo.dispose();

        const spineGeo = makeBeveledExtrude([[-0.014 * S, 0], [0.014 * S, 0], [-0.004 * S, 0.028 * S]], 0.011 * S, 0.0038 * S, { axis: 'x', cornerRadius: 0.006 * S });
        for (let i = 0; i < 4; i++) {
            const zSp = (0.48 - i * 0.34) * L.halfL;
            const sl = torsoSpec.evalAtZ(zSp);
            const sp = makeMesh(`dragon_back_spine_${i + 1}`, spineGeo, matHorn);
            sp.position.set(0, sl.topY - 0.008 * S, zSp);
            const sc = 0.85 + (1 - Math.abs(i - 1.2) * 0.22) * 0.25;
            sp.scale.set(sc, sc, sc);
            bodyPivot.add(sp);
        }
        spineGeo.dispose();
    }

    if (hasEmberScarf) {
        const scarfPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            scarfPts.push([Math.sin(a) * 0.084 * S, 0.036 * S - Math.cos(a) * 0.022 * S, L.halfL * 0.64 + Math.cos(a) * 0.074 * S]);
        }
        const scarfGeo = makeTaperedTube(scarfPts, 0.016 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('dragon_scarf_collar', scarfGeo, matScarf));
        scarfGeo.dispose();

        const knotTailGeo = makeBeveledExtrude(
            [[-0.014 * S, 0], [0.014 * S, 0], [0.022 * S, -0.056 * S], [-0.008 * S, -0.048 * S]],
            0.010 * S, 0.0035 * S, { axis: 'z', cornerRadius: 0.005 * S }
        );
        const scarfTail = makeMesh('dragon_scarf_tail', knotTailGeo, matScarf);
        scarfTail.position.set(-0.058 * S, 0.018 * S, L.halfL * 0.64 + 0.044 * S);
        scarfTail.rotation.set(0.28, -0.55, -0.35);
        bodyPivot.add(scarfTail);
        knotTailGeo.dispose();

        const bezelGeo = new THREE.TorusGeometry(0.019 * S, 0.0052 * S, 8, 12);
        const bezel = makeMesh('dragon_ember_bezel', bezelGeo, matBrass);
        bezel.position.set(0.018 * S, 0.006 * S, L.halfL * 0.64 + 0.084 * S);
        bezel.rotation.set(0.22, 0.18, 0);
        bodyPivot.add(bezel);
        bezelGeo.dispose();

        const rGem = 0.015 * S;
        const gemGeo = makeSmoothBlob(rGem, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 1.15, scaleZ: 0.72 });
        const emberGem = makeMesh('dragon_ember_gem', gemGeo, matEmber, false);
        emberGem.position.set(0.018 * S, 0.006 * S, L.halfL * 0.64 + 0.086 * S);
        bodyPivot.add(emberGem);
        gemGeo.dispose();
    }

    const wingScapulaZ = L.halfL * 0.24;
    const sWing = torsoSpec.evalAtZ(wingScapulaZ);
    const wingThumbGeo = makeBeveledExtrude([[-0.005 * S, 0], [0.005 * S, 0], [0, 0.018 * S]], 0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.0025 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body',
            drapeMode: 'horizontal',
            wingType: 'bat_dragon',
            scale: S,
            scapulaHalfW: sWing.rx * 0.62,
            scapulaY: sWing.topY - 0.020 * S,
            scapulaZ: wingScapulaZ,
            flankAnchorInHub: [sgn * sRear.rx * 0.72, sRear.cy + 0.012 * S, -L.halfL * 0.44],
            humerusLength: 0.072 * S,
            radiusLength: 0.092 * S,
            manusLength: 0.084 * S,
            foldAmount: 0.22
        });

        makeStrutBetween(`dragon_wing_humerus_${side}`, [0, 0, 0], chain.humerusEndLocal, [0.013 * S, 0.011 * S], matScales, {
            embed: 0.012 * S, radialSeg: 8, parent: chain.shoulderHost
        });
        makeStrutBetween(`dragon_wing_radius_${side}`, [0, 0, 0], chain.radiusEndLocal, [0.010 * S, 0.0085 * S], matScales, {
            embed: 0.008 * S, radialSeg: 8, parent: chain.elbowHost
        });

        const thumbClaw = makeMesh(`dragon_wing_claw_${side}`, wingThumbGeo, matHorn);
        thumbClaw.position.set(0, 0.004 * S, 0.006 * S);
        thumbClaw.rotation.set(0.45, 0, sgn * -0.22);
        chain.wristHost.add(thumbClaw);

        for (let fi = 0; fi < chain.fingerSparsInWrist.length; fi++) {
            const spar = chain.fingerSparsInWrist[fi];
            const rBase = spar.isLeadingEdge ? 0.0078 * S : 0.0058 * S;
            const rTip = spar.isLeadingEdge ? 0.0035 * S : 0.0026 * S;
            makeStrutBetween(`dragon_wing_spar_${side}_${fi + 1}`, spar.start, spar.end, [rBase, rTip], matScalesDark, {
                embedA: 0.006 * S, embedB: 0, radialSeg: 6, parent: chain.wristHost
            });
        }

        const memRes = makeSkinnedWingMembrane(`dragon_wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            weightMode: 'span',
            parent: bodyPivot,
            segU: 12,
            segV: 6,
            scallopDepth: 0.018 * S,
            camber: 0.010 * S,
            expectedNormal: chain.wingPlaneNormal,
            receiveShadow: false
        });
        if (memRes && memRes.mesh) memRes.mesh.receiveShadow = false;
    }
    wingThumbGeo.dispose();

    const pawGeo = makeRoundedBox(0.056 * S, 0.030 * S, 0.064 * S, 0.013 * S, 2, 2.25);
    const rClaw = 0.0075 * S;
    const clawGeo = makeSmoothBlob(rClaw, { wSeg: 6, hSeg: 6, amp: 0.02, scaleX: 0.85, scaleY: 0.82, scaleZ: 1.55 });
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.023 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matScales, {
                upperLen: pairLegLen * 0.55,
                lowerLen: pairLegLen * 0.45,
                rTop: 0.035 * S,
                rJoint: 0.029 * S,
                rEnd: 0.025 * S,
                chubbyFlare: 0.22,
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`dragon_paw_${prefix}${side}`, pawGeo, matScales);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            for (const cIdx of [-1, 0, 1]) {
                const claw = makeMesh(`dragon_claw_${prefix}${side}_${cIdx + 2}`, clawGeo, matHorn, false);
                claw.position.set(cIdx * 0.014 * S, -0.006 * S, 0.028 * S);
                paw.add(claw);
            }
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose();
    clawGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.014 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailPts = [
        [0, 0, 0.022 * S],
        [0, -0.008 * S, -0.058 * S],
        [0, 0.018 * S, -0.132 * S],
        [0, 0.068 * S, -0.175 * S]
    ];
    const tailRes = makeSkinnedTube('dragon_tail', tailPts, [0.036 * S, 0.028 * S, 0.019 * S, 0.011 * S], matScales, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }

    const spadeGeo = makeBeveledExtrude(
        [[0, 0], [0.024 * S, 0.020 * S], [0, 0.052 * S], [-0.024 * S, 0.020 * S]],
        0.010 * S, 0.0038 * S, { axis: 'z', cornerRadius: 0.005 * S }
    );
    const spadeMesh = makeMesh('dragon_tail_spade', spadeGeo, matEmber);
    spadeMesh.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1] - 0.004 * S, tailRes.tipLocalPos[2] - 0.004 * S);
    spadeMesh.rotation.set(-0.65, 0, 0);
    tailRes.tipBone.add(spadeMesh);
    spadeGeo.dispose();

    if (hasDorsalSpines && tailRes.bones.length >= 2) {
        const tailSpGeo = makeBeveledExtrude([[-0.009 * S, 0], [0.009 * S, 0], [-0.002 * S, 0.020 * S]], 0.008 * S, 0.0028 * S, { axis: 'x', cornerRadius: 0.004 * S });
        const tSp1 = makeMesh('dragon_tail_spine_1', tailSpGeo, matHorn);
        tSp1.position.set(0, 0.022 * S, -0.010 * S);
        tailRes.bones[1].add(tSp1);
        tailSpGeo.dispose();
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.004 * S, 0.056 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_dragon_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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