// Asset: salamander | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02A pet_companion) | Rig: quadruped_creature
// Vinyl chibi amphibian companion with morphable face, gill/crest variants & 4-bone skinned tail

export const meta = {
    id: 'salamander',
    name: 'Ember Salamander',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['salamander', 'amphibian', 'pet', 'fire_salamander', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fire_salamander', options: ['fire_salamander', 'moss_newt', 'frost_axolotl'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.25, min: 0.23, max: 0.29, step: 0.02 },
        crestStyle: { type: 'select', group: 'structure', default: 'gill_frills', options: ['gill_frills', 'ember_crest', 'smooth'] },
        hasScarfCharm: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ember Salamander', values: { colorway: 'fire_salamander', accentColor: '', bodyLength: 0.25, crestStyle: 'gill_frills', hasScarfCharm: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pebble Newt', values: { colorway: 'moss_newt', accentColor: '', bodyLength: 0.23, crestStyle: 'smooth', hasScarfCharm: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Blaze Sovereign', values: { colorway: 'fire_salamander', accentColor: '#FF6A00', bodyLength: 0.29, crestStyle: 'ember_crest', hasScarfCharm: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Axolotl', values: { colorway: 'frost_axolotl', accentColor: '#00E5FF', bodyLength: 0.26, crestStyle: 'ember_crest', hasScarfCharm: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Glacier Frill', values: { colorway: 'frost_axolotl', accentColor: '#FF8A9E', bodyLength: 0.27, crestStyle: 'gill_frills', hasScarfCharm: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['mossy_terrarium_rock', 'cozy_pet_bed', 'ember_lantern_bowl', 'meadow_frog_companion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeConformedSaddlePad, makeSkinnedLimb, buildCreatureTail,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeRoundedBox,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fire_salamander', 'moss_newt', 'frost_axolotl'], 'fire_salamander');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.29, 0.25);
    const crestStyle = pick(options.crestStyle, ['gill_frills', 'ember_crest', 'smooth'], 'gill_frills');
    const hasScarfCharm = options.hasScarfCharm !== undefined ? Boolean(options.hasScarfCharm) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, crestStyle, hasScarfCharm, nightMode, scale: S });

    const PALETTES = {
        fire_salamander: {
            skin: '#2E323D', belly: '#FFE3AA', spot: '#FF9E2C', frill: '#E85538',
            scarf: '#C93B4B', brass: '#E2B44B', glow: '#FF7A1A', blush: '#FF7C6E'
        },
        moss_newt: {
            skin: '#3B8C5A', belly: '#F4EBC9', spot: '#E8A838', frill: '#64B875',
            scarf: '#8E3E68', brass: '#D4A24C', glow: '#9EFF4A', blush: '#FF9A8B'
        },
        frost_axolotl: {
            skin: '#9BD6F0', belly: '#F6FBFF', spot: '#FF8A9E', frill: '#F26B8A',
            scarf: '#2F6FD6', brass: '#C6D4E2', glow: '#00E5FF', blush: '#FF94B2'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fire_salamander;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.195 * S,
        headLen: 0.205 * S,
        craniumW: 0.232 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.092 * S,
        chestRy: 0.084 * S,
        legLen: 0.095 * S,
        hipY: 0.132 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        tailLen: 0.255 * S
    });

    const matSkin = makeMat('mat_sal_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.38, metalness: 0.04,
        clearcoat: 0.32, clearcoatRoughness: 0.24,
        aoShadowTint: 'plum_vinyl', airbrushGradient: 0.08,
        microKind: 'scales', normalScale: 0.25
    });
    const matBelly = makeMat('mat_sal_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matSpot = makeMat('mat_sal_spot', 'secondary_trim', {
        color: pal.spot, roughness: 0.42, metalness: 0.03,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.05
    });
    const matFrill = makeMat('mat_sal_frill', 'organic_skin', {
        color: pal.frill, roughness: 0.52, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.07
    });
    const matEye = makeMat('mat_sal_eye', 'glass_clear', {
        color: '#161922', roughness: 0.07, metalness: 0.12
    });
    const matCatchlight = makeMat('mat_sal_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.68
    });
    const matBlush = makeMat('mat_sal_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.50, metalness: 0.0
    });
    const matTongue = makeMat('mat_sal_tongue', 'organic_skin', {
        color: '#FF758F', roughness: 0.34, metalness: 0.02
    });
    const matScarf = makeMat('mat_sal_scarf', 'cloth_accent', {
        color: pal.scarf, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_sal_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54
    });
    const matEmber = makeMat('mat_sal_ember', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.25,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fire_salamander;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sal_skin) matByName.mat_sal_skin.color.set(p.skin);
        if (matByName.mat_sal_belly) matByName.mat_sal_belly.color.set(p.belly);
        if (matByName.mat_sal_spot) matByName.mat_sal_spot.color.set(p.spot);
        if (matByName.mat_sal_frill) matByName.mat_sal_frill.color.set(p.frill);
        if (matByName.mat_sal_blush) matByName.mat_sal_blush.color.set(p.blush);
        if (matByName.mat_sal_scarf) matByName.mat_sal_scarf.color.set(p.scarf);
        if (matByName.mat_sal_brass) matByName.mat_sal_brass.color.set(p.brass);
        if (matByName.mat_sal_ember) {
            matByName.mat_sal_ember.color.set(g);
            setDayEmissive(matByName.mat_sal_ember, g, 0.20);
            setNightEmissive(matByName.mat_sal_ember, g, 1.40);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-16, 16] }
    }));

    const torsoSpec = createCreatureTorsoSpec(
        L.torsoLen, L.chestRx, L.chestRy, 0.95, 0.97, 0.012 * S,
        { dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.10 }
    );
    const torsoMesh = markNamedPart(makeMesh('sal_torso', torsoSpec.makeTorsoGeo(), matSkin));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.80);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.42, L.torsoLen * 0.68, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.88 });
    const bellyPatch = makeMesh('sal_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const stripeGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.62, L.halfL * 0.52, {
        segZ: 10, segA: 10, spanAngleDeg: 28, thickness: 0.0024 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('sal_dorsal_stripe', stripeGeo, matSpot));
    stripeGeo.dispose();

    const rSpot = 0.017 * S;
    const spotGeo = makeSmoothBlob(rSpot, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.25, scaleY: 0.24, scaleZ: 1.05 });
    const spotCoords = [
        [L.halfL * 0.34, 0.62, 1.0],
        [L.halfL * 0.30, -0.68, 0.88],
        [-L.halfL * 0.04, 0.72, 1.08],
        [-L.halfL * 0.08, -0.64, 0.94],
        [-L.halfL * 0.44, 0.56, 0.86],
        [-L.halfL * 0.48, -0.60, 0.92]
    ];
    for (let i = 0; i < spotCoords.length; i++) {
        const [zPos, ang, sc] = spotCoords[i];
        const frame = torsoSpec.evalSurfaceFrameAt(zPos, ang, -0.001 * S);
        const sp = makeMesh(`sal_spot_${i + 1}`, spotGeo, matSpot);
        sp.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
        sp.rotation.set(frame.rotLongitudinal[0], frame.rotLongitudinal[1], frame.rotLongitudinal[2]);
        sp.scale.setScalar(sc);
        bodyPivot.add(sp);
    }
    spotGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.34, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 24], y: [-35, 35], z: [-16, 16] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.042 * S, 0.032 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-26, 24], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.12, snoutProtrude: 0.12, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('sal_head', headGeo, matSkin));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.145 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.04, 0.54);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`sal_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`sal_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`sal_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.22, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 30, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const nostrilGeo = makeSmoothBlob(0.0065 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.55 });
    const nostrilMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ns = makeMesh(`sal_nostril_${side}`, nostrilGeo, matEye, false);
        snapToSurface(ns, headMesh, { parent: headPivot, azimuthDeg: sgn * 9, elevationDeg: -12, normalOffset: 0.0008 * S });
        nostrilMeshes[side] = ns;
    }
    nostrilGeo.dispose();

    const puffGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.25, scaleY: 0.82, scaleZ: 0.72 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`sal_muzzle_${side}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 12, elevationDeg: -21, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.72, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`sal_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const browSpotGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.30, scaleY: 0.90, scaleZ: 0.25 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bs = makeMesh(`sal_brow_spot_${side}`, browSpotGeo, matSpot);
        snapToSurface(bs, headMesh, { parent: headPivot, azimuthDeg: sgn * 22, elevationDeg: 26, normalOffset: -0.0012 * S });
    }
    browSpotGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -L.craniumH * 0.26, L.headLen * 0.14], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 30] }
    }));
    const chinGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.45, scaleY: 0.56, scaleZ: 1.05 });
    const chinMesh = makeMesh('sal_jaw_lip', chinGeo, matBelly);
    chinMesh.position.set(0, -0.008 * S, 0.036 * S);
    jawPivot.add(chinMesh);
    chinGeo.dispose();

    const tongueGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.15, scaleY: 0.42, scaleZ: 1.35 });
    const tongueMesh = makeMesh('sal_tongue', tongueGeo, matTongue);
    tongueMesh.position.set(0, 0.004 * S, 0.044 * S);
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

    if (crestStyle === 'gill_frills') {
        const frondGeo = makeBeveledExtrude(
            [[-0.010 * S, 0], [0.010 * S, 0], [0.016 * S, 0.056 * S], [0, 0.072 * S], [-0.016 * S, 0.056 * S]],
            0.014 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S }
        );
        const rTipOrb = 0.0085 * S;
        const tipOrbGeo = new THREE.SphereGeometry(rTipOrb, 8, 6);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.095 * S, 0.018 * S, -0.022 * S], {
                role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
                limitsDeg: { y: [-22, 22], z: [-24, 24] }
            });
            const asymTilt = side === 'l' ? 0.18 : 0.0;
            const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0, -sgn * 0.25, sgn * (-1.18 + asymTilt)], [0, 0, 0], { isPreview: false });
            const fanAngles = [-0.42, 0.0, 0.42];
            const fanScales = [0.84, 1.02, 0.86];
            for (let f = 0; f < 3; f++) {
                const fr = makeMesh(`sal_gill_${side}_${f + 1}`, frondGeo, matFrill);
                fr.position.set(0, -0.012 * S, (f - 1) * 0.006 * S);
                fr.rotation.z = sgn * fanAngles[f];
                fr.scale.setScalar(fanScales[f]);
                const tip = makeMesh(`sal_gill_tip_${side}_${f + 1}`, tipOrbGeo, matEmber, false);
                tip.position.set(0, 0.068 * S, 0);
                fr.add(tip);
                earOff.add(fr);
            }
        }
        frondGeo.dispose();
        tipOrbGeo.dispose();
    } else if (crestStyle === 'ember_crest') {
        const finGeo = makeBeveledExtrude(
            [[-0.016 * S, 0], [0.016 * S, 0], [0.004 * S, 0.044 * S], [-0.010 * S, 0.036 * S]],
            0.012 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S }
        );
        const crestZs = [L.halfL * 0.45, L.halfL * 0.16, -L.halfL * 0.14, -L.halfL * 0.44, -L.halfL * 0.70];
        for (let i = 0; i < crestZs.length; i++) {
            const sC = torsoSpec.evalAtZ(crestZs[i]);
            const fin = makeMesh(`sal_crest_fin_${i + 1}`, finGeo, i % 2 === 0 ? matFrill : matEmber);
            fin.position.set(0, sC.topY - 0.008 * S, crestZs[i]);
            fin.scale.setScalar(1.05 - Math.abs(i - 2) * 0.12);
            bodyPivot.add(fin);
        }
        finGeo.dispose();

        const rNub = 0.013 * S;
        const nubGeo = makeSmoothBlob(rNub, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.82, scaleY: 1.35, scaleZ: 0.95 });
        const crownElevs = [52, 68, 44];
        const crownAzs = [0, 0, 14];
        for (let i = 0; i < 3; i++) {
            const nb = makeMesh(`sal_crown_ember_${i + 1}`, nubGeo, i === 1 ? matEmber : matFrill);
            snapToSurface(nb, headMesh, { parent: headPivot, azimuthDeg: crownAzs[i], elevationDeg: crownElevs[i], normalOffset: -0.003 * S });
        }
        nubGeo.dispose();
    }

    if (hasScarfCharm) {
        const scarfPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            scarfPts.push([
                Math.sin(a) * 0.086 * S,
                0.024 * S - Math.cos(a) * 0.022 * S,
                L.halfL * 0.66 + Math.cos(a) * 0.072 * S
            ]);
        }
        const scarfGeo = makeTaperedTube(scarfPts, 0.016 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('sal_scarf_band', scarfGeo, matScarf));
        scarfGeo.dispose();

        const knotGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.15, scaleY: 0.95, scaleZ: 0.90 });
        const knot = makeMesh('sal_scarf_knot', knotGeo, matScarf);
        knot.position.set(0.056 * S, 0.012 * S, L.halfL * 0.66 + 0.048 * S);
        bodyPivot.add(knot);
        knotGeo.dispose();

        const tailScarfGeo = makeBeveledExtrude(
            [[-0.013 * S, 0], [0.013 * S, 0], [0.018 * S, -0.056 * S], [0, -0.068 * S], [-0.018 * S, -0.056 * S]],
            0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S }
        );
        const scarfTailA = makeMesh('sal_scarf_tail_a', tailScarfGeo, matScarf);
        scarfTailA.position.set(0.064 * S, 0.008 * S, L.halfL * 0.66 + 0.044 * S);
        scarfTailA.rotation.set(0.18, 0.42, 0.34);
        bodyPivot.add(scarfTailA);

        const scarfTailB = makeMesh('sal_scarf_tail_b', tailScarfGeo, matScarf);
        scarfTailB.position.set(0.058 * S, 0.004 * S, L.halfL * 0.66 + 0.032 * S);
        scarfTailB.rotation.set(-0.15, 0.65, 0.56);
        scarfTailB.scale.setScalar(0.82);
        bodyPivot.add(scarfTailB);
        tailScarfGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.015 * S, 0.004 * S, 6, 12);
        const ring = makeMesh('sal_charm_ring', ringGeo, matBrass);
        ring.position.set(0.012 * S, -0.006 * S, L.halfL * 0.66 + 0.078 * S);
        bodyPivot.add(ring);
        ringGeo.dispose();

        const rCharm = 0.017 * S;
        const charmGeo = new THREE.SphereGeometry(rCharm, 10, 8);
        const charm = makeMesh('sal_ember_charm', charmGeo, matEmber, false);
        charm.position.set(0.012 * S, -0.018 * S, L.halfL * 0.66 + 0.084 * S);
        bodyPivot.add(charm);
        charmGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.054 * S, 0.028 * S, 0.060 * S, 0.013 * S, 2, 2.25);
    const rToe = 0.0115 * S;
    const toeGeo = makeSmoothBlob(rToe, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 0.88, scaleY: 0.72, scaleZ: 1.28 });
    const legPairLens = { f: L.legLen, r: L.legLen };

    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.022 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matSkin, {
                upperLen: pairLegLen * 0.54, lowerLen: pairLegLen * 0.46,
                rTop: 0.032 * S, rJoint: 0.026 * S, rEnd: 0.022 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.66), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`sal_paw_${prefix}${side}`, pawGeo, matSkin);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);

            const toeXs = [-0.016 * S, 0, 0.016 * S];
            const toeZs = [0.024 * S, 0.029 * S, 0.024 * S];
            for (let t = 0; t < 3; t++) {
                const toe = makeMesh(`sal_toe_${prefix}${side}_${t + 1}`, toeGeo, matSpot);
                toe.position.set(toeXs[t], -0.004 * S, toeZs[t]);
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
        droopY: -0.012 * S,
        yOffset: 0.008 * S,
        rBase: 0.044 * S,
        rMid: 0.032 * S,
        rTip: 0.016 * S,
        aspect: 1.15,
        boneCount: 4,
        bonePrefix: 'tail',
        pivotName: 'tail_pivot',
        name: 'sal_tail',
        limitsDeg: { x: [-24, 30], y: [-45, 45] }
    });
    if (tailRes) {
        for (const b of tailRes.bones) {
            registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-24, 30], y: [-45, 45] } });
        }
        const tailSpotGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.15, scaleY: 0.30, scaleZ: 1.25 });
        for (let i = 0; i < Math.min(3, tailRes.bones.length); i++) {
            const ts = makeMesh(`sal_tail_spot_${i + 1}`, tailSpotGeo, matSpot);
            ts.position.set(0, (0.036 - i * 0.007) * S, -0.026 * S);
            tailRes.bones[i].add(ts);
        }
        tailSpotGeo.dispose();

        const tipBudGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 0.85, scaleY: 1.15, scaleZ: 1.25 });
        const tipBud = makeMesh('sal_tail_ember_bud', tipBudGeo, matEmber, false);
        tipBud.position.set(tailRes.caudalAnchorLocal[0], tailRes.caudalAnchorLocal[1] + 0.004 * S, tailRes.caudalAnchorLocal[2] - 0.004 * S);
        tailRes.tipBone.add(tipBud);
        tipBudGeo.dispose();
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.002 * S, 0.068 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_salamander_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headPivot, { name: 'col_salamander_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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