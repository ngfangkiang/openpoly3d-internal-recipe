// Asset: molten_salamander_fire_newt | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2A pet_companion) | Rig: quadruped_creature
// Vinyl-chibi elemental fire-newt with gill-frills, basalt/flame dorsal crests, and glowing ember tail.

export const meta = {
    id: 'molten_salamander_fire_newt',
    name: 'Molten Salamander Fire-Newt',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'salamander', 'fire_newt', 'molten', 'elemental', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'magma_obsidian', options: ['magma_obsidian', 'ember_coral', 'cobalt_plasma'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.23, max: 0.30, step: 0.01 },
        crestStyle: { type: 'select', group: 'structure', default: 'flame_frills', options: ['flame_frills', 'basalt_ridge', 'smooth_newt'] },
        hasEmberCollar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Magma Newt',
            values: { colorway: 'magma_obsidian', accentColor: '', bodyLength: 0.26, crestStyle: 'flame_frills', hasEmberCollar: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Ember Hatchling',
            values: { colorway: 'ember_coral', accentColor: '', bodyLength: 0.23, crestStyle: 'smooth_newt', hasEmberCollar: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Obsidian Drake-Newt',
            values: { colorway: 'magma_obsidian', accentColor: '#FF5A1F', bodyLength: 0.30, crestStyle: 'basalt_ridge', hasEmberCollar: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Volcanic Glow',
            values: { colorway: 'cobalt_plasma', accentColor: '#00E5FF', bodyLength: 0.27, crestStyle: 'flame_frills', hasEmberCollar: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wild Basalt Newt',
            values: { colorway: 'ember_coral', accentColor: '#FF9E2C', bodyLength: 0.28, crestStyle: 'basalt_ridge', hasEmberCollar: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['obsidian_hearth_bed', 'volcanic_food_bowl', 'ember_lantern_post', 'basalt_stepping_stones'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeConformedSaddlePad,
        makeCurvedPatch, makeSkinnedLimb, buildCreatureTail,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['magma_obsidian', 'ember_coral', 'cobalt_plasma'], 'magma_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.30, 0.26);
    const crestStyle = pick(options.crestStyle, ['flame_frills', 'basalt_ridge', 'smooth_newt'], 'flame_frills');
    const hasEmberCollar = options.hasEmberCollar !== undefined ? Boolean(options.hasEmberCollar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, crestStyle, hasEmberCollar, nightMode, scale: S });

    const PALETTES = {
        magma_obsidian: {
            skin: '#352D38',
            belly: '#F4B886',
            basalt: '#4B4452',
            frill: '#E85A2A',
            collar: '#5A3A22',
            brass: '#D4A24C',
            glow: '#FF9E2C',
            blush: '#FF7A66'
        },
        ember_coral: {
            skin: '#D64F36',
            belly: '#FFE3C2',
            basalt: '#663B34',
            frill: '#FF9636',
            collar: '#4A2B24',
            brass: '#E2B454',
            glow: '#FFAE38',
            blush: '#FF9488'
        },
        cobalt_plasma: {
            skin: '#2B3856',
            belly: '#BFE4F8',
            basalt: '#3F4B63',
            frill: '#2FA8F2',
            collar: '#2D3447',
            brass: '#C8D4E0',
            glow: '#00E5FF',
            blush: '#76C7FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.magma_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.195 * S,
        headLen: 0.205 * S,
        craniumW: 0.230 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.098 * S,
        chestRy: 0.090 * S,
        legLen: 0.100 * S,
        hipY: 0.142 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        tailLen: 0.24 * S
    });

    const matSkin = makeMat('mat_newt_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.04,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.08, microKind: 'scales'
    });
    const matBelly = makeMat('mat_newt_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matBasalt = makeMat('mat_newt_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matFrill = makeMat('mat_newt_frill', 'secondary_trim', {
        color: pal.frill, roughness: 0.36, metalness: 0.05,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.07
    });
    const matCollar = makeMat('mat_newt_collar', 'cloth_accent', {
        color: pal.collar, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_newt_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86
    });
    const matEye = makeMat('mat_newt_eye', 'glass_clear', {
        color: '#17141E', roughness: 0.08, metalness: 0.10
    });
    const matCatchlight = makeMat('mat_newt_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_newt_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.50, metalness: 0.0
    });
    const matMagma = makeMat('mat_newt_magma', 'emissive_core', {
        color: glowHex, roughness: 0.22, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_newt_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#2A1D1B';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.62);
        ctx.quadraticCurveTo(cx + rad * 0.42, cy + rad * 0.05, cx, cy + rad * 0.55);
        ctx.quadraticCurveTo(cx - rad * 0.42, cy + rad * 0.05, cx, cy - rad * 0.62);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.30, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.1 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.1,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.magma_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_newt_skin) matByName.mat_newt_skin.color.set(p.skin);
        if (matByName.mat_newt_belly) matByName.mat_newt_belly.color.set(p.belly);
        if (matByName.mat_newt_basalt) matByName.mat_newt_basalt.color.set(p.basalt);
        if (matByName.mat_newt_frill) matByName.mat_newt_frill.color.set(p.frill);
        if (matByName.mat_newt_collar) matByName.mat_newt_collar.color.set(p.collar);
        if (matByName.mat_newt_brass) matByName.mat_newt_brass.color.set(p.brass);
        if (matByName.mat_newt_blush) matByName.mat_newt_blush.color.set(p.blush);
        if (matByName.mat_newt_magma) {
            matByName.mat_newt_magma.color.set(g);
            setDayEmissive(matByName.mat_newt_magma, g, 0.38);
            setNightEmissive(matByName.mat_newt_magma, g, 1.45);
        }
        if (matByName.mat_newt_rune_decal) {
            setDayEmissive(matByName.mat_newt_rune_decal, g, 0.25);
            setNightEmissive(matByName.mat_newt_rune_decal, g, 1.1);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-32, 32], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 0.98, 0.014 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('newt_torso', torsoGeo, matSkin)));
    torsoGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.80);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.66, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.88 });
    const bellyPatch = makeMesh('newt_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const stripeGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.62, L.halfL * 0.58, {
        segZ: 10, segA: 10, spanAngleDeg: 58, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('newt_dorsal_stripe', stripeGeo, matBasalt));
    stripeGeo.dispose();

    const spotGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.15, scaleY: 0.42, scaleZ: 1.35 });
    const spotConfigs = [
        { z: L.halfL * 0.34, ang: 0.62, sc: 1.0 },
        { z: L.halfL * 0.16, ang: -0.68, sc: 0.92 },
        { z: -L.halfL * 0.18, ang: 0.66, sc: 0.88 },
        { z: -L.halfL * 0.42, ang: -0.58, sc: 0.84 }
    ];
    for (let i = 0; i < spotConfigs.length; i++) {
        const cfg = spotConfigs[i];
        const frame = torsoSpec.evalSurfaceFrameAt(cfg.z, cfg.ang, -0.001 * S);
        const spot = makeMesh(`newt_magma_spot_${i + 1}`, spotGeo, matMagma, false);
        spot.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
        spot.rotation.set(frame.rotLongitudinal[0], frame.rotLongitudinal[1], frame.rotLongitudinal[2]);
        spot.scale.setScalar(cfg.sc);
        bodyPivot.add(spot);
    }
    spotGeo.dispose();

    if (crestStyle === 'flame_frills') {
        const finGeo = makeBeveledExtrude(
            [[-0.016 * S, 0], [0.018 * S, 0], [0.004 * S, 0.036 * S], [-0.022 * S, 0.044 * S]],
            0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S }
        );
        const zList = [L.halfL * 0.36, L.halfL * 0.08, -L.halfL * 0.22, -L.halfL * 0.50];
        for (let i = 0; i < zList.length; i++) {
            const sl = torsoSpec.evalAtZ(zList[i]);
            const fin = makeMesh(`newt_dorsal_flame_${i + 1}`, finGeo, i % 2 === 0 ? matFrill : matMagma);
            fin.position.set(0, sl.topY - 0.010 * S, zList[i]);
            fin.rotation.set(-0.18 - i * 0.04, 0, (rand() - 0.5) * 0.08);
            const sc = 1.0 - i * 0.12;
            fin.scale.set(1, sc, sc);
            bodyPivot.add(fin);
        }
        finGeo.dispose();
    } else if (crestStyle === 'basalt_ridge') {
        const rawPlate = makeRoundedBox(0.034 * S, 0.026 * S, 0.042 * S, 0.007 * S, 2, 2.1, 0.65);
        const plateGeo = bakeConvexEdgeHighlight(makeFaceted(rawPlate), 0.14, 0.5);
        const zList = [L.halfL * 0.38, L.halfL * 0.06, -L.halfL * 0.26, -L.halfL * 0.56];
        for (let i = 0; i < zList.length; i++) {
            const sl = torsoSpec.evalAtZ(zList[i]);
            const plate = makeMesh(`newt_basalt_plate_${i + 1}`, plateGeo, matBasalt);
            plate.position.set(0, sl.topY - 0.007 * S, zList[i]);
            plate.rotation.set(-0.12, 0, (rand() - 0.5) * 0.06);
            const sc = 1.04 - i * 0.11;
            plate.scale.set(sc, sc, sc);
            bodyPivot.add(plate);
        }
        plateGeo.dispose();
    }

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.42, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.056 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.12, snoutProtrude: 0.11, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('newt_head', headGeo, matSkin));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.145 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`newt_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`newt_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`newt_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 29, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const nostrilGeo = makeSmoothBlob(0.008 * S, { wSeg: 6, hSeg: 6, amp: 0.01, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.65 });
    const nostrilMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nos = makeMesh(`newt_nostril_${side}`, nostrilGeo, matEye, false);
        snapToSurface(nos, headMesh, { parent: headPivot, azimuthDeg: sgn * 8, elevationDeg: -12, normalOffset: 0.001 * S });
        nostrilMeshes[side] = nos;
    }
    nostrilGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.86, scaleZ: 0.76 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`newt_muzzle_${side}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, 0.052 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    const tongueGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.1, scaleY: 0.55, scaleZ: 1.35 });
    const tongueMesh = makeMesh('newt_tongue', tongueGeo, matFrill, false);
    tongueMesh.position.set(0, -0.002 * S, 0.036 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const blushGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.70, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`newt_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -17, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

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

    const frillGeo = makeBeveledExtrude(
        [[-0.015 * S, 0], [0.015 * S, 0], [0.010 * S, 0.056 * S], [0, 0.072 * S], [-0.010 * S, 0.054 * S]],
        0.015 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S }
    );
    const nubGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.72, scaleY: 1.45, scaleZ: 0.78 });
    const rawSpur = makeBeveledExtrude(
        [[-0.014 * S, 0], [0.014 * S, 0], [0.005 * S, 0.068 * S], [-0.006 * S, 0.062 * S]],
        0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S }
    );
    const spurGeo = bakeConvexEdgeHighlight(makeFaceted(rawSpur), 0.12, 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.088 * S, 0.026 * S, -0.018 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: [-28, 28] }
        }));
        const asymTiltZ = side === 'l' ? -0.96 : 0.78;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [-0.14, sgn * -0.18, asymTiltZ], [0, 0, 0], { isPreview: false });

        if (crestStyle === 'flame_frills') {
            const frondAngles = [-0.36, 0.0, 0.34];
            for (let i = 0; i < frondAngles.length; i++) {
                const frond = makeMesh(`newt_gill_frill_${side}_${i + 1}`, frillGeo, i === 1 ? matMagma : matFrill);
                frond.position.set(0, -0.012 * S, (i - 1) * 0.014 * S);
                frond.rotation.set(frondAngles[i], 0, (i - 1) * sgn * 0.14);
                const sc = i === 1 ? 1.12 : 0.88;
                frond.scale.set(sc, sc, sc);
                earOff.add(frond);
            }
        } else if (crestStyle === 'basalt_ridge') {
            const spurMain = makeMesh(`newt_gill_spur_${side}_1`, spurGeo, matBasalt);
            spurMain.position.set(0, -0.014 * S, 0);
            earOff.add(spurMain);
            const spurSub = makeMesh(`newt_gill_spur_${side}_2`, spurGeo, matFrill);
            spurSub.position.set(0, -0.014 * S, -0.018 * S);
            spurSub.rotation.set(-0.34, 0, sgn * 0.18);
            spurSub.scale.set(0.75, 0.72, 0.75);
            earOff.add(spurSub);
        } else {
            for (let i = 0; i < 2; i++) {
                const nub = makeMesh(`newt_gill_nub_${side}_${i + 1}`, nubGeo, matFrill);
                nub.position.set(0, 0.014 * S, (i - 0.5) * 0.022 * S);
                nub.rotation.set((i - 0.5) * 0.35, 0, 0);
                earOff.add(nub);
            }
        }
    }
    frillGeo.dispose();
    nubGeo.dispose();
    spurGeo.dispose();

    if (hasEmberCollar) {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.086 * S,
                0.036 * S - Math.cos(a) * 0.022 * S,
                L.halfL * 0.65 + Math.cos(a) * 0.074 * S
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('newt_collar', collarGeo, matCollar));
        collarGeo.dispose();

        const rRivet = 0.0065 * S;
        const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const rv = makeMesh(`newt_collar_rivet_${i + 1}`, rivetGeo, matBrass);
            rv.position.set(
                Math.sin(ang) * 0.094 * S,
                0.036 * S - Math.cos(ang) * 0.022 * S,
                L.halfL * 0.65 + Math.cos(ang) * 0.082 * S
            );
            bodyPivot.add(rv);
        }
        rivetGeo.dispose();

        const bezelGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.010 * S, 12);
        bezelGeo.rotateX(Math.PI * 0.5);
        const bezelMesh = makeMesh('newt_collar_medallion', bezelGeo, matBrass);
        bezelMesh.position.set(0.018 * S, 0.004 * S, L.halfL * 0.65 + 0.082 * S);
        bezelMesh.rotation.set(0.14, 0.22, -0.08);
        bodyPivot.add(bezelMesh);
        bezelGeo.dispose();

        mountSurfaceDecal('newt_collar_rune', bezelMesh, matRuneDecal, [0.036 * S, 0.036 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.003 * S
        });

        const rGem = 0.010 * S;
        const charmGeo = new THREE.SphereGeometry(rGem, 8, 6);
        const charmMesh = makeMesh('newt_collar_ember_gem', charmGeo, matMagma, false);
        charmMesh.position.set(-0.028 * S, 0.012 * S, L.halfL * 0.65 + 0.078 * S);
        bodyPivot.add(charmMesh);
        charmGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.056 * S, 0.030 * S, 0.062 * S, 0.014 * S, 2, 2.25);
    const rToe = 0.011 * S;
    const toeGeo = makeSmoothBlob(rToe, { wSeg: 6, hSeg: 6, amp: 0.02, scaleX: 0.85, scaleY: 0.72, scaleZ: 1.35 });
    const legPairLens = { f: L.legLen, r: L.legLen };

    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.022 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matSkin, {
                upperLen: pairLegLen * 0.55,
                lowerLen: pairLegLen * 0.45,
                rTop: 0.034 * S,
                rJoint: 0.028 * S,
                rEnd: 0.024 * S,
                chubbyFlare: 0.20,
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.64), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`newt_paw_${prefix}${side}`, pawGeo, matSkin);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.007 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);

            const toeOffsets = [-0.016 * S, 0, 0.016 * S];
            for (let t = 0; t < toeOffsets.length; t++) {
                const toe = makeMesh(`newt_toe_${prefix}${side}_${t + 1}`, toeGeo, matBelly);
                toe.position.set(toeOffsets[t], -0.005 * S, 0.028 * S);
                paw.add(toe);
            }
        }
    }
    pawGeo.dispose();
    toeGeo.dispose();

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matSkin, {
        scale: S,
        style: 'terrestrial',
        zAttach: -L.halfL * 0.80,
        length: L.tailLen,
        droopY: -0.015 * S,
        yOffset: 0.012 * S,
        rBase: 0.044 * S,
        rMid: 0.032 * S,
        rTip: 0.014 * S,
        boneCount: 3,
        bonePrefix: 'tail',
        pivotName: 'tail_pivot',
        name: 'newt_tail'
    });
    if (tailRes) {
        markNamedPart(tailRes.tailPivot);
        for (const b of tailRes.bones) {
            registerJoint(b, {
                role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
                limitsDeg: { x: [-25, 30], y: [-45, 45] }
            });
        }
        const tailFinGeo = makeBeveledExtrude(
            [[-0.042 * S, 0], [0.042 * S, 0], [0.018 * S, 0.032 * S], [-0.026 * S, 0.036 * S]],
            0.008 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.006 * S }
        );
        const tailFin = makeMesh('newt_tail_fin', tailFinGeo, matFrill);
        tailFin.position.set(0, 0.018 * S, -0.016 * S);
        tailRes.bones[1].add(tailFin);
        tailFinGeo.dispose();

        const tailEmberGeo = makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.86, scaleY: 1.05, scaleZ: 1.38 });
        const tailEmber = makeMesh('newt_tail_ember_tip', tailEmberGeo, matMagma, false);
        tailEmber.position.set(
            tailRes.caudalAnchorLocal[0],
            tailRes.caudalAnchorLocal[1] + 0.004 * S,
            tailRes.caudalAnchorLocal[2] + 0.010 * S
        );
        tailRes.tipBone.add(tailEmber);
        tailEmberGeo.dispose();
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.004 * S, 0.046 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_newt_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_newt_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}