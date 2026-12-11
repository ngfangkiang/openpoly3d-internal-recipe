// Asset: river_otter | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2A pet_companion) | Rig: quadruped_creature | Vinyl Chibi

export const meta = {
    id: 'river_otter',
    name: 'River Otter',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'otter', 'river', 'aquatic', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cocoa_river', options: ['cocoa_river', 'sea_kelp', 'pearl_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.24, max: 0.32, step: 0.02 },
        neckwearStyle: { type: 'select', group: 'structure', default: 'scallop_bandana', options: ['scallop_bandana', 'kelp_scarf', 'none'] },
        hasLuckyShell: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'River Otter',
            values: { colorway: 'cocoa_river', accentColor: '', bodyLength: 0.28, neckwearStyle: 'scallop_bandana', hasLuckyShell: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Otter Pup',
            values: { colorway: 'cocoa_river', accentColor: '', bodyLength: 0.24, neckwearStyle: 'none', hasLuckyShell: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Giant Sea Otter',
            values: { colorway: 'sea_kelp', accentColor: '', bodyLength: 0.32, neckwearStyle: 'kelp_scarf', hasLuckyShell: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Moonlit Pearl Otter',
            values: { colorway: 'pearl_frost', accentColor: '#00E5FF', bodyLength: 0.28, neckwearStyle: 'kelp_scarf', hasLuckyShell: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sleek Swimmer',
            values: { colorway: 'sea_kelp', accentColor: '#FF9E2C', bodyLength: 0.30, neckwearStyle: 'none', hasLuckyShell: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['golden_mochi_shiba', 'river_stepping_stones', 'cozy_pet_bed', 'bamboo_fishing_dock'],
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

    const colorway = pick(options.colorway, ['cocoa_river', 'sea_kelp', 'pearl_frost'], 'cocoa_river');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.24, 0.32, 0.28);
    const neckwearStyle = pick(options.neckwearStyle, ['scallop_bandana', 'kelp_scarf', 'none'], 'scallop_bandana');
    const hasLuckyShell = options.hasLuckyShell !== undefined ? Boolean(options.hasLuckyShell) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, neckwearStyle, hasLuckyShell, nightMode, scale: S });

    const PALETTES = {
        cocoa_river: {
            coat: '#8E6245', dorsal: '#6B452E', belly: '#F6E8D5',
            cloth: '#2F6FD6', shell: '#F2C9A8', strap: '#5A3A22',
            hardware: '#D4A24C', pearl: '#FFF6E5', glow: '#FF9E2C'
        },
        sea_kelp: {
            coat: '#6E5647', dorsal: '#4F3C31', belly: '#EDE2D2',
            cloth: '#3B8C5A', shell: '#E2C285', strap: '#4A3222',
            hardware: '#D4A24C', pearl: '#E4FBF8', glow: '#00E5FF'
        },
        pearl_frost: {
            coat: '#A69A92', dorsal: '#7E736D', belly: '#FAF6F0',
            cloth: '#C93B4B', shell: '#DDE8F2', strap: '#525964',
            hardware: '#B8C4D0', pearl: '#EEF8FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cocoa_river;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.195 * S,
        headLen: 0.205 * S,
        craniumW: 0.228 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.094 * S,
        chestRy: 0.088 * S,
        legLen: 0.098 * S,
        hipY: 0.138 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        tailLen: 0.22 * S
    });

    const matCoat = makeMat('mat_otter_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matDorsal = makeMat('mat_otter_dorsal', 'organic_skin', {
        color: pal.dorsal, roughness: 0.44, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matBelly = makeMat('mat_otter_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matEye = makeMat('mat_otter_eye', 'glass_clear', { color: '#181B22', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_otter_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_otter_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTongue = makeMat('mat_otter_tongue', 'organic_skin', { color: '#F27D8D', roughness: 0.42, metalness: 0.0 });
    const matWhisker = makeMat('mat_otter_whisker', 'secondary_trim', { color: '#FFF6E5', roughness: 0.52, metalness: 0.02 });
    const matCloth = makeMat('mat_otter_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matStrap = makeMat('mat_otter_strap', 'secondary_trim', {
        color: pal.strap, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matShell = makeMat('mat_otter_shell', 'stone_mineral', {
        color: pal.shell, roughness: 0.86, metalness: 0.02
    });
    const matHardware = makeMat('mat_otter_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.54
    });
    const matPearl = makeMat('mat_otter_pearl', 'emissive_core', {
        color: pal.pearl, roughness: 0.18, metalness: 0.30,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cocoa_river;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_otter_coat) matByName.mat_otter_coat.color.set(p.coat);
        if (matByName.mat_otter_dorsal) matByName.mat_otter_dorsal.color.set(p.dorsal);
        if (matByName.mat_otter_belly) matByName.mat_otter_belly.color.set(p.belly);
        if (matByName.mat_otter_cloth) matByName.mat_otter_cloth.color.set(p.cloth);
        if (matByName.mat_otter_strap) matByName.mat_otter_strap.color.set(p.strap);
        if (matByName.mat_otter_shell) matByName.mat_otter_shell.color.set(p.shell);
        if (matByName.mat_otter_hardware) matByName.mat_otter_hardware.color.set(p.hardware);
        if (matByName.mat_otter_pearl) {
            matByName.mat_otter_pearl.color.set(p.pearl);
            setDayEmissive(matByName.mat_otter_pearl, g, 0.14);
            setNightEmissive(matByName.mat_otter_pearl, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-32, 32], z: [-16, 16] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.95, 0.99, 0.012 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('otter_torso', torsoGeo, matCoat)));
    torsoGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.84);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.66, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.85 });
    const bellyPatch = makeMesh('otter_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const dorsalGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.68, L.halfL * 0.58, {
        segZ: 10, segA: 12, spanAngleDeg: 96, thickness: 0.0024 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('otter_dorsal_stripe', dorsalGeo, matDorsal));
    dorsalGeo.dispose();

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
        cheekFullness: 0.12, snoutProtrude: 0.10, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('otter_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const cheekPatchGeo = makeSmoothBlob(0.038 * S, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.42 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPatch = makeMesh(`otter_cheek_fur_${side}`, cheekPatchGeo, matBelly);
        snapToSurface(cheekPatch, headMesh, { parent: headPivot, azimuthDeg: sgn * 32, elevationDeg: -26, normalOffset: -0.012 * S });
    }
    cheekPatchGeo.dispose();

    const rEye = 0.138 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.05, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`otter_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`otter_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`otter_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.017 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.38, scaleY: 0.88, scaleZ: 0.72 });
    const noseMesh = makeMesh('otter_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -12, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.021 * S, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.22, scaleY: 0.90, scaleZ: 0.80 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`otter_muzzle_${side}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
        for (let wIdx = 0; wIdx < 3; wIdx++) {
            const dy = (wIdx - 1) * 0.007 * S;
            const spreadY = (wIdx - 1) * 0.012 * S;
            const wLen = (0.044 - Math.abs(wIdx - 1) * 0.006) * S;
            const wGeo = makeTaperedTube(
                [[0, dy, 0], [sgn * wLen * 0.55, dy + spreadY * 0.4, -0.004 * S], [sgn * wLen, dy + spreadY, -0.014 * S]],
                [0.0028 * S, 0.0022 * S, 0.0014 * S], 6, 6
            );
            const whisker = makeMesh(`otter_whisker_${side}${wIdx + 1}`, wGeo, matWhisker, false);
            whisker.position.set(sgn * 0.008 * S, -0.002 * S, 0.004 * S);
            puff.add(whisker);
            wGeo.dispose();
        }
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`otter_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.042 * S, 0.072 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 26] }
    });
    const tongueGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.35 });
    const tongueMesh = makeMesh('otter_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, -0.002 * S, 0.020 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' },
            { mesh: tongueMesh, partRole: 'tongue' }
        ]
    });

    const earOuterPts = [];
    for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        earOuterPts.push([Math.cos(a) * 0.029 * S, Math.sin(a) * 0.031 * S + 0.016 * S]);
    }
    const earGeo = makeBeveledExtrude(earOuterPts, 0.018 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.014 * S });
    const earInnerGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.92, scaleY: 1.0, scaleZ: 0.42 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.088 * S, 0.056 * S, -0.006 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 18], z: [-22, 22] }
        });
        const tiltZ = side === 'l' ? -0.44 : 0.26;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.06, sgn * 0.24, tiltZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`otter_ear_${side}`, earGeo, matCoat);
        earMesh.position.set(0, -0.014 * S, 0);
        const earIn = makeMesh(`otter_ear_inner_${side}`, earInnerGeo, matDorsal, false);
        earIn.position.set(0, 0.004 * S, 0.008 * S);
        earOff.add(earMesh, earIn);
    }
    earGeo.dispose(); earInnerGeo.dispose();

    if (neckwearStyle === 'scallop_bandana') {
        const bandPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            bandPts.push([Math.sin(a) * 0.084 * S, 0.036 * S - Math.cos(a) * 0.022 * S, L.halfL * 0.64 + Math.cos(a) * 0.072 * S]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.015 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('otter_bandana_collar', bandGeo, matCloth));
        bandGeo.dispose();

        const bibGeo = makeBeveledExtrude(
            [[-0.052 * S, 0.018 * S], [0.052 * S, 0.018 * S], [0, -0.058 * S]],
            0.012 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.010 * S }
        );
        const bibMesh = makeMesh('otter_bandana_bib', bibGeo, matCloth);
        bibMesh.position.set(0, -0.004 * S, L.halfL * 0.64 + 0.074 * S);
        bibMesh.rotation.x = 0.26;
        bodyPivot.add(bibMesh);
        bibGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.015 * S, 0.004 * S, 8, 14);
        const claspRing = makeMesh('otter_bandana_clasp', ringGeo, matHardware);
        claspRing.position.set(0.022 * S, 0.008 * S, L.halfL * 0.64 + 0.082 * S);
        claspRing.rotation.y = 0.28;
        bodyPivot.add(claspRing);
        ringGeo.dispose();

        const pearlGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
        const pearlMesh = makeMesh('otter_bandana_pearl', pearlGeo, matPearl, false);
        pearlMesh.position.set(0.022 * S, 0.008 * S, L.halfL * 0.64 + 0.085 * S);
        bodyPivot.add(pearlMesh);
        pearlGeo.dispose();
    } else if (neckwearStyle === 'kelp_scarf') {
        const scarfPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            scarfPts.push([Math.sin(a) * 0.086 * S, 0.038 * S - Math.cos(a) * 0.020 * S, L.halfL * 0.64 + Math.cos(a) * 0.074 * S]);
        }
        const scarfGeo = makeTaperedTube(scarfPts, 0.018 * S, 18, 8, { closed: true, profile: 'round' });
        bodyPivot.add(makeMesh('otter_kelp_scarf', scarfGeo, matCloth));
        scarfGeo.dispose();

        const tailPts = [
            [-0.048 * S, 0.022 * S, L.halfL * 0.64 + 0.056 * S],
            [-0.072 * S, -0.014 * S, L.halfL * 0.64 + 0.032 * S],
            [-0.082 * S, -0.052 * S, L.halfL * 0.64 - 0.010 * S]
        ];
        const scarfTailGeo = makeTaperedTube(tailPts, [0.016 * S, 0.020 * S, 0.014 * S], 10, 8, { profile: 'ribbon', aspect: 0.45 });
        bodyPivot.add(makeMesh('otter_scarf_tail', scarfTailGeo, matCloth));
        scarfTailGeo.dispose();

        const gemGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
        const gemMesh = makeMesh('otter_scarf_pearl', gemGeo, matPearl, false);
        gemMesh.position.set(-0.044 * S, 0.022 * S, L.halfL * 0.64 + 0.064 * S);
        bodyPivot.add(gemMesh);
        gemGeo.dispose();
    }

    if (hasLuckyShell) {
        const strapPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const zS = -0.012 * S + Math.sin(a) * 0.018 * S;
            const sl = torsoSpec.evalAtZ(zS);
            strapPts.push([Math.cos(a) * (sl.rx + 0.005 * S), sl.cy + Math.sin(a) * (sl.ry + 0.005 * S), zS]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.009 * S, 20, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('otter_shell_strap', strapGeo, matStrap));
        strapGeo.dispose();

        const flankFrame = torsoSpec.evalSurfaceFrameAt(-0.012 * S, Math.PI * 0.08, 0.004 * S);
        const shellPts = [
            [-0.012 * S, -0.026 * S], [0.012 * S, -0.026 * S],
            [0.032 * S, 0.006 * S], [0.022 * S, 0.026 * S],
            [0, 0.032 * S], [-0.022 * S, 0.026 * S], [-0.032 * S, 0.006 * S]
        ];
        const shellGeo = makeBeveledExtrude(shellPts, 0.014 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S });
        const shellMesh = makeMesh('otter_lucky_shell', shellGeo, matShell);
        shellMesh.position.set(flankFrame.pos[0] + 0.004 * S, flankFrame.pos[1], flankFrame.pos[2]);
        shellMesh.rotation.set(0.10, Math.PI * 0.5, -0.18);
        bodyPivot.add(shellMesh);
        shellGeo.dispose();

        const buckleGeo = makeRoundedBox(0.016 * S, 0.014 * S, 0.010 * S, 0.003 * S, 2, 2.2);
        const buckleMesh = makeMesh('otter_shell_clasp', buckleGeo, matHardware);
        buckleMesh.position.set(0, -0.022 * S, 0.006 * S);
        shellMesh.add(buckleMesh);
        buckleGeo.dispose();

        const shellPearlGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
        const shellPearl = makeMesh('otter_shell_pearl', shellPearlGeo, matPearl, false);
        shellPearl.position.set(0, 0.006 * S, 0.009 * S);
        shellMesh.add(shellPearl);
        shellPearlGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.058 * S, 0.028 * S, 0.068 * S, 0.013 * S, 2, 2.25);
    const toeGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.45, scaleY: 0.72, scaleZ: 1.05 });
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.022 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.55, lowerLen: pairLegLen * 0.45,
                rTop: 0.034 * S, rJoint: 0.028 * S, rEnd: 0.023 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.64), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`otter_paw_${prefix}${side}`, pawGeo, matDorsal);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.011 * S);
            const webTip = makeMesh(`otter_web_${prefix}${side}`, toeGeo, matBelly);
            webTip.position.set(0, -0.004 * S, 0.026 * S);
            paw.add(webTip);
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose(); toeGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.008 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 32], y: [-45, 45] }
    });
    const tailPts = [
        [0, 0, 0.028 * S],
        [0, -0.010 * S, -L.tailLen * 0.34],
        [0, -0.016 * S, -L.tailLen * 0.72],
        [0, -0.002 * S, -L.tailLen]
    ];
    const tailRadii = [0.052 * S, 0.044 * S, 0.030 * S, 0.014 * S];
    const tailRes = makeSkinnedTube('otter_tail', tailPts, tailRadii, matCoat, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot,
        profile: 'round', aspect: 0.72, normalHint: [0, 1, 0], tubularSeg: 18, radialSeg: 12
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 28], y: [-42, 42] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.030 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_otter_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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