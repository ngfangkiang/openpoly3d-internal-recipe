// Asset: cozy_vinyl_chicken | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Farmyard Chicken · Unified Skeleton (2 Legs + Articulated Wings + Jaw + Plume Tail)

export const meta = {
    id: 'cozy_vinyl_chicken',
    name: 'Cozy Vinyl Chicken',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'chicken', 'hen', 'rooster', 'bird', 'farm', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cream_hen', options: ['cream_hen', 'russet_red', 'golden_silkie', 'midnight_rooster'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.25, min: 0.21, max: 0.29, step: 0.02 },
        crestStyle: { type: 'select', group: 'structure', default: 'classic_comb', options: ['classic_comb', 'royal_rooster', 'fluffy_tuft'] },
        hasBandana: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cream Hen', values: { colorway: 'cream_hen', accentColor: '', bodyLength: 0.25, crestStyle: 'classic_comb', hasBandana: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bantam Chick', values: { colorway: 'golden_silkie', accentColor: '', bodyLength: 0.21, crestStyle: 'fluffy_tuft', hasBandana: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Prize Rooster', values: { colorway: 'russet_red', accentColor: '', bodyLength: 0.29, crestStyle: 'royal_rooster', hasBandana: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Rooster', values: { colorway: 'midnight_rooster', accentColor: '#00E5FF', bodyLength: 0.27, crestStyle: 'royal_rooster', hasBandana: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Silkie Hen', values: { colorway: 'russet_red', accentColor: '#FF9E2C', bodyLength: 0.25, crestStyle: 'fluffy_tuft', hasBandana: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_chicken_coop', 'woven_egg_basket', 'golden_hay_bale', 'farm_feed_trough'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch, makeConformedSaddlePad,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube, makeFeatherGeo,
        makeSmoothBlob, makeRoundedBox, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cream_hen', 'russet_red', 'golden_silkie', 'midnight_rooster'], 'cream_hen');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.21, 0.29, 0.25);
    const crestStyle = pick(options.crestStyle, ['classic_comb', 'royal_rooster', 'fluffy_tuft'], 'classic_comb');
    const hasBandana = options.hasBandana !== undefined ? Boolean(options.hasBandana) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, crestStyle, hasBandana, nightMode, scale: S });

    const PALETTES = {
        cream_hen: { feather: '#FFF6E5', belly: '#FFFFFF', wingTip: '#E6D2B5', comb: '#D63A45', beak: '#F2A93B', bandana: '#C93B4B', charm: '#E6B84C', glow: '#FF9E2C' },
        russet_red: { feather: '#C66A3B', belly: '#F4DFC8', wingTip: '#7C3E22', comb: '#D92E38', beak: '#EBA034', bandana: '#2F6FD6', charm: '#D4A24C', glow: '#FF9E2C' },
        golden_silkie: { feather: '#F3C669', belly: '#FFF5DA', wingTip: '#D99B3D', comb: '#E04856', beak: '#E6912E', bandana: '#3B8C5A', charm: '#F2C14E', glow: '#FF9E2C' },
        midnight_rooster: { feather: '#363E4F', belly: '#525E75', wingTip: '#1F6B5E', comb: '#E63950', beak: '#E8A838', bandana: '#8A3B5E', charm: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.cream_hen;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.175 * S,
        headLen: 0.180 * S,
        craniumW: 0.200 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.108 * S,
        chestRy: 0.102 * S,
        hipY: 0.165 * S,
        legZ: -0.015 * S,
        footH: 0.020 * S
    });

    const matFeather = makeMat('mat_chicken_feather', 'primary_surface', { color: pal.feather, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matBelly = makeMat('mat_chicken_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matWingTip = makeMat('mat_chicken_wing_tip', 'secondary_trim', { color: pal.wingTip, roughness: 0.50, metalness: 0.02, aoShadowTint: 'warm_peach' });
    const matComb = makeMat('mat_chicken_comb', 'organic_skin', { color: pal.comb, roughness: 0.38, metalness: 0.02, aoShadowTint: 'warm_peach' });
    const matBeak = makeMat('mat_chicken_beak', 'organic_skin', { color: pal.beak, roughness: 0.42, metalness: 0.04, microKind: 'horn_bone' });
    const matEye = makeMat('mat_chicken_eye', 'glass_clear', { color: '#1A1D24', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_chicken_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_chicken_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matBandana = makeMat('mat_chicken_bandana', 'cloth_accent', { color: pal.bandana, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold' });
    const matCharm = makeMat('mat_chicken_charm', 'emissive_core', {
        color: pal.charm, roughness: 0.24, metalness: 0.54,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cream_hen;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chicken_feather) matByName.mat_chicken_feather.color.set(p.feather);
        if (matByName.mat_chicken_belly) matByName.mat_chicken_belly.color.set(p.belly);
        if (matByName.mat_chicken_wing_tip) matByName.mat_chicken_wing_tip.color.set(p.wingTip);
        if (matByName.mat_chicken_comb) matByName.mat_chicken_comb.color.set(p.comb);
        if (matByName.mat_chicken_beak) matByName.mat_chicken_beak.color.set(p.beak);
        if (matByName.mat_chicken_bandana) matByName.mat_chicken_bandana.color.set(p.bandana);
        if (matByName.mat_chicken_charm) {
            matByName.mat_chicken_charm.color.set(p.charm);
            setDayEmissive(matByName.mat_chicken_charm, g, 0.14);
            setNightEmissive(matByName.mat_chicken_charm, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 0.98, 0.016 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoMesh = markNamedPart(makeMesh('chicken_torso', torsoSpec.makeTorsoGeo(), matFeather));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.78);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.82);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.torsoLen * 0.58, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('chicken_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0.008 * S);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const chestFluffGeo = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.18, scaleY: 0.92, scaleZ: 0.72, seed: 11 });
    const chestFluff = makeMesh('chicken_chest_fluff', chestFluffGeo, matBelly);
    chestFluff.position.set(0, sFront.cy - 0.016 * S, L.halfL * 0.68);
    bodyPivot.add(chestFluff);
    chestFluffGeo.dispose();

    const saddleA = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.48, -L.halfL * 0.10, { spanAngleDeg: 86, thickness: 0.0026 * S, clearance: -0.0004 * S });
    const saddleB = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.02, L.halfL * 0.32, { spanAngleDeg: 78, thickness: 0.0026 * S, clearance: -0.0004 * S });
    bodyPivot.add(makeMesh('chicken_back_saddle_1', saddleA, matWingTip));
    bodyPivot.add(makeMesh('chicken_back_saddle_2', saddleB, matWingTip));
    saddleA.dispose();
    saddleB.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.44, L.halfL * 0.66], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 26], y: [-38, 38], z: [-18, 18] }
    });

    const ruffGeo = makeSmoothBlob(0.068 * S, { wSeg: 12, hSeg: 8, amp: 0.06, scaleX: 1.08, scaleY: 0.62, scaleZ: 1.04, seed: 23 });
    const neckRuff = makeMesh('chicken_neck_ruff', ruffGeo, matFeather);
    neckRuff.position.set(0, 0.006 * S, 0.004 * S);
    neckPivot.add(neckRuff);
    ruffGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.056 * S, 0.026 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-48, 48], z: [-22, 22] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.10, snoutProtrude: 0.06, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('chicken_head', headGeo, matFeather));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.135 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`chicken_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`chicken_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`chicken_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 30, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const blushGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.32, scaleY: 0.72, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`chicken_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 42, elevationDeg: -17, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const upperBeakGeo = makeBeveledExtrude(
        [[-0.024 * S, -0.004 * S], [0.024 * S, -0.004 * S], [0.012 * S, 0.020 * S], [-0.012 * S, 0.020 * S]],
        0.044 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.006 * S }
    );
    const beakUpper = markNamedPart(makeMesh('chicken_beak_upper', upperBeakGeo, matBeak));
    snapToSurface(beakUpper, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -11, normalOffset: 0.006 * S });
    upperBeakGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.032 * S, L.headLen * 0.40], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 32] }
    }));
    const lowerBeakGeo = makeBeveledExtrude(
        [[-0.018 * S, -0.012 * S], [0.018 * S, -0.012 * S], [0.014 * S, 0.004 * S], [-0.014 * S, 0.004 * S]],
        0.032 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S }
    );
    const beakLower = makeMesh('chicken_beak_lower', lowerBeakGeo, matBeak);
    beakLower.position.set(0, -0.002 * S, 0.012 * S);
    jawPivot.add(beakLower);
    lowerBeakGeo.dispose();

    const wattleGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 8, amp: 0.02, scaleX: 0.72, scaleY: 1.38, scaleZ: 0.78 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wattle = makeMesh(`chicken_wattle_${side}`, wattleGeo, matComb);
        wattle.position.set(sgn * 0.013 * S, -0.020 * S, 0.008 * S);
        wattle.rotation.z = sgn * 0.14;
        jawPivot.add(wattle);
    }
    wattleGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: beakUpper, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    const combPivot = markNamedPart(makeBonePivot('comb_pivot', headPivot, [0, L.craniumH * 0.43, 0.010 * S], {
        role: 'comb_jiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-15, 15], z: [-18, 18] }
    }));
    const combOff = makeBoneOffset(combPivot, 'comb_asym_off', [0.04, 0, 0.14], [0, 0, 0], { isPreview: false });

    if (crestStyle === 'classic_comb') {
        const specs = [
            { z: 0.024 * S, y: 0.008 * S, rx: 0.012 * S, ry: 0.028 * S, rz: 0.018 * S, pitch: 0.18 },
            { z: -0.002 * S, y: 0.014 * S, rx: 0.013 * S, ry: 0.034 * S, rz: 0.020 * S, pitch: -0.04 },
            { z: -0.028 * S, y: 0.006 * S, rx: 0.012 * S, ry: 0.026 * S, rz: 0.018 * S, pitch: -0.26 }
        ];
        for (const [idx, c] of specs.entries()) {
            const g = makeSmoothBlob(1, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: c.rx, scaleY: c.ry, scaleZ: c.rz, seed: 30 + idx });
            const m = makeMesh(`chicken_comb_${idx + 1}`, g, matComb);
            m.position.set(0, c.y, c.z);
            m.rotation.x = c.pitch;
            combOff.add(m);
            g.dispose();
        }
    } else if (crestStyle === 'royal_rooster') {
        const specs = [
            { z: 0.036 * S, y: 0.010 * S, rx: 0.012 * S, ry: 0.034 * S, rz: 0.017 * S, pitch: 0.25 },
            { z: 0.016 * S, y: 0.020 * S, rx: 0.013 * S, ry: 0.046 * S, rz: 0.018 * S, pitch: 0.08 },
            { z: -0.005 * S, y: 0.022 * S, rx: 0.013 * S, ry: 0.048 * S, rz: 0.019 * S, pitch: -0.06 },
            { z: -0.026 * S, y: 0.016 * S, rx: 0.012 * S, ry: 0.040 * S, rz: 0.018 * S, pitch: -0.20 },
            { z: -0.044 * S, y: 0.006 * S, rx: 0.011 * S, ry: 0.030 * S, rz: 0.016 * S, pitch: -0.34 }
        ];
        for (const [idx, c] of specs.entries()) {
            const g = makeSmoothBlob(1, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: c.rx, scaleY: c.ry, scaleZ: c.rz, seed: 40 + idx });
            const m = makeMesh(`chicken_comb_${idx + 1}`, g, matComb);
            m.position.set(0, c.y, c.z);
            m.rotation.x = c.pitch;
            combOff.add(m);
            g.dispose();
        }
    } else {
        const tufts = [
            { x: 0.0, y: 0.012 * S, z: 0.016 * S, r: 0.032 * S },
            { x: 0.022 * S, y: 0.008 * S, z: -0.006 * S, r: 0.028 * S },
            { x: -0.018 * S, y: 0.010 * S, z: -0.016 * S, r: 0.026 * S }
        ];
        for (const [idx, t] of tufts.entries()) {
            const g = makeSmoothBlob(t.r, { wSeg: 10, hSeg: 8, amp: 0.07, scaleX: 1.15, scaleY: 0.88, scaleZ: 1.10, seed: 50 + idx });
            const m = makeMesh(`chicken_crest_tuft_${idx + 1}`, g, matBelly);
            m.position.set(t.x, t.y, t.z);
            combOff.add(m);
            g.dispose();
        }
    }

    if (hasBandana) {
        const bandPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            bandPts.push([
                Math.sin(a) * 0.078 * S,
                0.034 * S - Math.cos(a) * 0.022 * S,
                L.halfL * 0.58 + Math.cos(a) * 0.070 * S
            ]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.015 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('chicken_bandana_collar', bandGeo, matBandana));
        bandGeo.dispose();

        const bibGeo = makeBeveledExtrude(
            [[-0.044 * S, 0.020 * S], [0.044 * S, 0.020 * S], [0, -0.042 * S]],
            0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S }
        );
        const bibMesh = makeMesh('chicken_bandana_bib', bibGeo, matBandana);
        bibMesh.position.set(0, -0.006 * S, L.halfL * 0.58 + 0.072 * S);
        bibMesh.rotation.x = 0.24;
        bodyPivot.add(bibMesh);
        bibGeo.dispose();

        const rCharm = 0.018 * S;
        const charmMesh = makeMesh('chicken_charm', new THREE.SphereGeometry(rCharm, 10, 8), matCharm, false);
        charmMesh.position.set(0.016 * S, -0.010 * S, L.halfL * 0.58 + 0.084 * S);
        bodyPivot.add(charmMesh);

        const ringGeo = new THREE.TorusGeometry(rCharm * 0.55, 0.003 * S, 6, 12);
        const ringMesh = makeMesh('chicken_charm_ring', ringGeo, matCharm, false);
        ringMesh.position.set(0.016 * S, 0.006 * S, L.halfL * 0.58 + 0.082 * S);
        bodyPivot.add(ringMesh);
        ringGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPivot = markNamedPart(makeBonePivot(`wing_${side}_pivot`, bodyPivot, [sgn * (sMid.rx * 0.88), sMid.cy + 0.016 * S, 0.022 * S], {
            role: 'wing_flap', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-20, 25], y: [-25, 25], z: side === 'l' ? [-12, 68] : [-68, 12] }
        }));
        const wingOff = makeBoneOffset(wingPivot, `wing_${side}_off`, [-0.10, sgn * 0.14, sgn * 0.12], [0, 0, 0], { isPreview: false });

        const wingBaseGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.48, scaleY: 0.92, scaleZ: 1.48, seed: side === 'l' ? 61 : 62 });
        const wingBase = makeMesh(`chicken_wing_base_${side}`, wingBaseGeo, matFeather);
        wingBase.position.set(sgn * 0.010 * S, -0.008 * S, -0.030 * S);
        wingOff.add(wingBase);
        wingBaseGeo.dispose();

        const featherSpecs = [
            { len: 0.105 * S, w: 0.036 * S, y: 0.012 * S, z: -0.026 * S, pitch: 0.12, mat: matFeather },
            { len: 0.118 * S, w: 0.034 * S, y: -0.008 * S, z: -0.032 * S, pitch: -0.04, mat: matWingTip },
            { len: 0.098 * S, w: 0.030 * S, y: -0.026 * S, z: -0.024 * S, pitch: -0.20, mat: matWingTip }
        ];
        for (const [idx, f] of featherSpecs.entries()) {
            const fGeo = makeFeatherGeo(f.len, f.w, 0.011 * S, { segL: 5, ringPts: 6, droop: 0.010 * S, side, style: 'avian_organic' });
            const fMesh = makeMesh(`chicken_wing_feather_${side}_${idx + 1}`, fGeo, f.mat);
            fMesh.position.set(sgn * (0.014 + idx * 0.003) * S, f.y, f.z);
            fMesh.rotation.set(f.pitch, Math.PI, sgn * 0.42);
            wingOff.add(fMesh);
            fGeo.dispose();
        }
    }

    const sLeg = torsoSpec.evalAtZ(L.legZ);
    const legOriginY = sLeg.cy - sLeg.ry * 0.36;
    const pairLegLen = Math.max(0.060 * S, L.hipY + legOriginY - L.footH);
    const drumGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.96, scaleY: 1.05, scaleZ: 1.04, seed: 71 });
    const anklePadGeo = makeRoundedBox(0.026 * S, 0.018 * S, 0.030 * S, 0.006 * S, 2, 2.2);
    const toeFrontGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.048 * S, 0.005 * S, 2, 2.2);
    const toeRearGeo = makeRoundedBox(0.013 * S, 0.013 * S, 0.028 * S, 0.005 * S, 2, 2.2);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_r${side}`, matBeak, {
            upperLen: pairLegLen * 0.48, lowerLen: pairLegLen * 0.52,
            rTop: 0.017 * S, rJoint: 0.013 * S, rEnd: 0.012 * S, chubbyFlare: 0.14, isLeg: true,
            origin: [sgn * (sLeg.rx * 0.46), legOriginY, L.legZ],
            upperBoneName: `leg_r${side}_pivot`, lowerBoneName: `shin_r${side}_pivot`,
            parent: bodyPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const drumMesh = makeMesh(`chicken_drumstick_${side}`, drumGeo, matFeather);
        drumMesh.position.set(0, -pairLegLen * 0.16, 0);
        leg.upperBone.add(drumMesh);

        const footY = leg.endLocalPos[1] - 0.006 * S;
        const anklePad = makeMesh(`chicken_foot_pad_${side}`, anklePadGeo, matBeak);
        anklePad.position.set(leg.endLocalPos[0], footY, leg.endLocalPos[2] + 0.006 * S);
        leg.lowerBone.add(anklePad);

        const toeAngles = [-0.42, 0, 0.42];
        for (const [idx, ang] of toeAngles.entries()) {
            const toe = makeMesh(`chicken_toe_${side}_${idx + 1}`, toeFrontGeo, matBeak);
            toe.position.set(
                leg.endLocalPos[0] + Math.sin(ang) * 0.022 * S,
                footY - 0.002 * S,
                leg.endLocalPos[2] + Math.cos(ang) * 0.024 * S
            );
            toe.rotation.y = ang;
            leg.lowerBone.add(toe);
        }

        const rearToe = makeMesh(`chicken_spur_${side}`, toeRearGeo, matBeak);
        rearToe.position.set(leg.endLocalPos[0], footY - 0.001 * S, leg.endLocalPos[2] - 0.014 * S);
        leg.lowerBone.add(rearToe);
    }
    drumGeo.dispose();
    anklePadGeo.dispose();
    toeFrontGeo.dispose();
    toeRearGeo.dispose();

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.026 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-40, 40] }
    }));
    const tailRes = makeSkinnedTube(
        'chicken_tail_core',
        [[0, 0, 0.022 * S], [0, 0.044 * S, -0.042 * S], [0, 0.095 * S, -0.068 * S]],
        [0.030 * S, 0.026 * S, 0.014 * S],
        matFeather,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-22, 28], y: [-35, 35] } });
    }

    const plumeSpecs = [
        { x: 0, y: 0.006 * S, z: -0.004 * S, len: 0.112 * S, w: 0.036 * S, yaw: Math.PI, pitch: -0.45, roll: 0, mat: matWingTip },
        { x: 0.018 * S, y: -0.002 * S, z: 0.0, len: 0.098 * S, w: 0.032 * S, yaw: Math.PI + 0.28, pitch: -0.32, roll: 0.22, mat: matFeather },
        { x: -0.018 * S, y: -0.002 * S, z: 0.0, len: 0.098 * S, w: 0.032 * S, yaw: Math.PI - 0.28, pitch: -0.32, roll: -0.22, mat: matFeather }
    ];
    for (const [idx, p] of plumeSpecs.entries()) {
        const pGeo = makeFeatherGeo(p.len, p.w, 0.011 * S, { segL: 5, ringPts: 6, droop: 0.016 * S, style: 'avian_organic' });
        const pMesh = makeMesh(`chicken_tail_plume_${idx + 1}`, pGeo, p.mat);
        pMesh.position.set(p.x, p.y, p.z);
        pMesh.rotation.set(p.pitch, p.yaw, p.roll);
        tailRes.bones[1].add(pMesh);
        pGeo.dispose();
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.50, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.042 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_chicken_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(pairLegLen.toFixed(4)),
            frontLegLength: Number(pairLegLen.toFixed(4)),
            rearLegLength: Number(pairLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.torsoLen * 0.30).toFixed(4))
        }
    });
}