// Asset: gecko | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Kawaii vinyl mochi gecko with plump carrot tail, splayed sticky toe pads, and synced facial morphs.

export const meta = {
    id: 'gecko',
    name: 'Vinyl Mochi Gecko',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'gecko', 'reptile', 'lizard', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tangerine_leopard', options: ['tangerine_leopard', 'emerald_day', 'moonlight_pastel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.30, min: 0.26, max: 0.34, step: 0.02 },
        crestStyle: { type: 'select', group: 'structure', default: 'eyelash_crest', options: ['eyelash_crest', 'smooth_leopard', 'spiky_crown'] },
        hasNeckBandana: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tangerine Crested',
            values: { colorway: 'tangerine_leopard', accentColor: '', bodyLength: 0.30, crestStyle: 'eyelash_crest', hasNeckBandana: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Hatchling Leopard',
            values: { colorway: 'tangerine_leopard', accentColor: '', bodyLength: 0.26, crestStyle: 'smooth_leopard', hasNeckBandana: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Royal Day Gecko',
            values: { colorway: 'emerald_day', accentColor: '', bodyLength: 0.34, crestStyle: 'spiky_crown', hasNeckBandana: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Moonlight Glow',
            values: { colorway: 'moonlight_pastel', accentColor: '#00E5FF', bodyLength: 0.32, crestStyle: 'spiky_crown', hasNeckBandana: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Tropical Scout',
            values: { colorway: 'emerald_day', accentColor: '#FF9E2C', bodyLength: 0.28, crestStyle: 'smooth_leopard', hasNeckBandana: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['terrarium_heat_rock', 'tropical_fern_pot', 'ceramic_water_dish', 'bamboo_climbing_branch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeConformedSaddlePad, makeSkinnedLimb, makeSkinnedTube,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeRoundedBox,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tangerine_leopard', 'emerald_day', 'moonlight_pastel'], 'tangerine_leopard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.26, 0.34, 0.30);
    const crestStyle = pick(options.crestStyle, ['eyelash_crest', 'smooth_leopard', 'spiky_crown'], 'eyelash_crest');
    const hasNeckBandana = options.hasNeckBandana !== undefined ? Boolean(options.hasNeckBandana) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, crestStyle, hasNeckBandana, nightMode, scale: S });

    const PALETTES = {
        tangerine_leopard: { skin: '#E89238', belly: '#FFF5DC', spot: '#5B3A4E', bandana: '#3B8C5A', brass: '#E6B84C', glow: '#FF9E2C' },
        emerald_day: { skin: '#3FA85B', belly: '#F4F9E3', spot: '#D94A4A', bandana: '#2F6FD6', brass: '#D4A24C', glow: '#00E5FF' },
        moonlight_pastel: { skin: '#A88AD9', belly: '#F7F3FF', spot: '#42326E', bandana: '#C93B4B', brass: '#E6B84C', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.tangerine_leopard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.195 * S,
        headLen: 0.210 * S,
        craniumW: 0.235 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.096 * S,
        chestRy: 0.088 * S,
        legLen: 0.096 * S,
        hipY: 0.138 * S,
        frontZ: bodyLength * 0.29 * S,
        rearZ: -bodyLength * 0.29 * S
    });

    const matSkin = makeMat('mat_gecko_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.02,
        microTexture: true, microKind: 'scales', normalScale: 0.22,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matBelly = makeMat('mat_gecko_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matSpot = makeMat('mat_gecko_spot', 'organic_skin', {
        color: pal.spot, roughness: 0.46, metalness: 0.02,
        aoShadowTint: 'warm_peach'
    });
    const matEye = makeMat('mat_gecko_eye', 'glass_clear', { color: '#1A1D24', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_gecko_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_gecko_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTongue = makeMat('mat_gecko_tongue', 'organic_skin', { color: '#F26B7A', roughness: 0.36, metalness: 0.02 });
    const matBandana = makeMat('mat_gecko_bandana', 'cloth_accent', {
        color: pal.bandana, roughness: 0.74, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_gecko_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.54 });
    const matGlow = makeMat('mat_gecko_glow', 'emissive_core', {
        color: pal.brass, roughness: 0.20, metalness: 0.46,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tangerine_leopard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gecko_skin) matByName.mat_gecko_skin.color.set(p.skin);
        if (matByName.mat_gecko_belly) matByName.mat_gecko_belly.color.set(p.belly);
        if (matByName.mat_gecko_spot) matByName.mat_gecko_spot.color.set(p.spot);
        if (matByName.mat_gecko_bandana) matByName.mat_gecko_bandana.color.set(p.bandana);
        if (matByName.mat_gecko_brass) matByName.mat_gecko_brass.color.set(p.brass);
        if (matByName.mat_gecko_glow) {
            matByName.mat_gecko_glow.color.set(p.brass);
            setDayEmissive(matByName.mat_gecko_glow, g, 0.14);
            setNightEmissive(matByName.mat_gecko_glow, g, 1.4);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.95, 0.98, 0.012 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.10
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('gecko_torso', torsoGeo, matSkin)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.82);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.84);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.42, L.torsoLen * 0.66, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.88 });
    const bellyPatch = makeMesh('gecko_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const bandSpec = [
        { name: 'gecko_band_front', z0: L.halfL * 0.04, z1: L.halfL * 0.36, span: 112 },
        { name: 'gecko_band_rear', z0: -L.halfL * 0.44, z1: -L.halfL * 0.12, span: 108 }
    ];
    for (const b of bandSpec) {
        const bandGeo = makeConformedSaddlePad(torsoSpec, b.z0, b.z1, {
            segZ: 6, segA: 12, spanAngleDeg: b.span, thickness: 0.0026 * S, clearance: -0.0004 * S
        });
        bodyPivot.add(makeMesh(b.name, bandGeo, matSpot, false));
        bandGeo.dispose();
    }

    const rSpot = 0.014 * S;
    const spotGeo = makeSmoothBlob(rSpot, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.1, scaleY: 0.32, scaleZ: 1.25 });
    const flankSpots = [
        [L.halfL * 0.46, 0.72, 'fl'],
        [-L.halfL * 0.02, -0.78, 'mr'],
        [-L.halfL * 0.52, 0.68, 'rl'],
        [-L.halfL * 0.56, -0.70, 'rr']
    ];
    for (const [zPos, ang, tag] of flankSpots) {
        const fr = torsoSpec.evalSurfaceFrameAt(zPos, ang, -0.0024 * S);
        const sp = makeMesh(`gecko_spot_${tag}`, spotGeo, matSpot, false);
        sp.position.set(fr.pos[0], fr.pos[1], fr.pos[2]);
        sp.rotation.set(fr.rotLongitudinal[0], fr.rotLongitudinal[1], fr.rotLongitudinal[2]);
        bodyPivot.add(sp);
    }
    spotGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.38, L.halfL * 0.68], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.048 * S, 0.032 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.14, faceFlatten: 0.08
    });
    const headMesh = markNamedPart(makeMesh('gecko_head', headGeo, matSkin));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.146 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.54);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const browGeo = makeSmoothBlob(rEye * 0.92, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.05, scaleY: 0.42, scaleZ: 0.55 });
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`gecko_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`gecko_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`gecko_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 30, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;

        const brow = makeMesh(`gecko_eyelid_${side}`, browGeo, matSkin, false);
        snapToSurface(brow, headMesh, { parent: headPivot, azimuthDeg: sgn * 31, elevationDeg: 13, normalOffset: -rEye * 0.22 });
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose(); browGeo.dispose();

    const nostrilGeo = makeSmoothBlob(0.0065 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 1.1, scaleY: 0.85, scaleZ: 0.7 });
    const nostrilMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nos = makeMesh(`gecko_nostril_${side}`, nostrilGeo, matSpot, false);
        snapToSurface(nos, headMesh, { parent: headPivot, azimuthDeg: sgn * 8, elevationDeg: -12, normalOffset: 0.0006 * S });
        nostrilMeshes[side] = nos;
    }
    nostrilGeo.dispose();

    const puffGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.22, scaleY: 0.82, scaleZ: 0.72 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`gecko_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`gecko_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -17, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, 0.056 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    const tongueGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.15, scaleY: 0.36, scaleZ: 1.55 });
    const tongueMesh = makeMesh('gecko_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0.007 * S, -0.004 * S, 0.042 * S);
    tongueMesh.rotation.set(0.22, 0.18, -0.10);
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

    if (crestStyle === 'eyelash_crest') {
        const lobeGeo = makeBeveledExtrude([[-0.012 * S, 0], [0.012 * S, 0], [0, 0.028 * S]], 0.010 * S, 0.004 * S, {
            axis: 'z', cornerRadius: 0.006 * S
        });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            for (let i = 0; i < 4; i++) {
                const lobe = makeMesh(`gecko_crest_${side}_${i}`, lobeGeo, matBelly);
                const sScale = 1.05 - i * 0.14;
                lobe.scale.set(sScale, sScale, sScale);
                const rollExtra = (side === 'l' && i === 0) ? 14 : 0;
                snapToSurface(lobe, headMesh, {
                    parent: headPivot,
                    azimuthDeg: sgn * (42 + i * 16),
                    elevationDeg: 36 - i * 6,
                    normalOffset: -0.008 * S,
                    rollDeg: sgn * (-18 + i * 5) + rollExtra
                });
            }
        }
        lobeGeo.dispose();
    } else if (crestStyle === 'spiky_crown') {
        const spikeGeo = makeBeveledExtrude([[-0.014 * S, 0], [0.014 * S, 0], [0, 0.036 * S]], 0.012 * S, 0.004 * S, {
            axis: 'x', cornerRadius: 0.006 * S
        });
        const crownCoords = [
            [0, 56, 1.05],
            [0, 74, 1.15],
            [180, 76, 1.08],
            [180, 56, 0.96],
            [180, 38, 0.82]
        ];
        crownCoords.forEach(([az, el, sc], idx) => {
            const sp = makeMesh(`gecko_crown_fin_${idx}`, spikeGeo, matSpot);
            sp.scale.set(sc, sc, sc);
            snapToSurface(sp, headMesh, { parent: headPivot, azimuthDeg: az, elevationDeg: el, normalOffset: -0.010 * S });
        });
        spikeGeo.dispose();
    } else {
        const earRimGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.85, scaleY: 1.15, scaleZ: 0.42 });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const ear = makeMesh(`gecko_ear_dimple_${side}`, earRimGeo, matSpot, false);
            snapToSurface(ear, headMesh, { parent: headPivot, azimuthDeg: sgn * 74, elevationDeg: -6, normalOffset: -0.004 * S });
        }
        earRimGeo.dispose();
    }

    if (hasNeckBandana) {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.084 * S,
                0.032 * S - Math.cos(a) * 0.022 * S,
                L.halfL * 0.64 + Math.cos(a) * 0.074 * S
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('gecko_collar_band', collarGeo, matBandana));
        collarGeo.dispose();

        const bibGeo = makeBeveledExtrude([
            [-0.046 * S, 0.014 * S], [0.046 * S, 0.014 * S], [0.008 * S, -0.048 * S]
        ], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S });
        const bib = makeMesh('gecko_bandana_bib', bibGeo, matBandana);
        bib.position.set(0.006 * S, 0.002 * S, L.halfL * 0.64 + 0.074 * S);
        bib.rotation.set(-0.26, 0.08, -0.06);
        bodyPivot.add(bib);
        bibGeo.dispose();

        const rCharm = 0.019 * S;
        const charmRingGeo = new THREE.TorusGeometry(rCharm * 0.45, 0.0032 * S, 6, 10);
        const charmRing = makeMesh('gecko_charm_ring', charmRingGeo, matBrass, false);
        charmRing.position.set(0.016 * S, -0.002 * S, L.halfL * 0.64 + 0.085 * S);
        bodyPivot.add(charmRing);
        charmRingGeo.dispose();

        const charmGeo = new THREE.SphereGeometry(rCharm, 10, 8);
        charmGeo.scale(1.0, 1.0, 0.72);
        const charm = makeMesh('gecko_charm_gem', charmGeo, matGlow, false);
        charm.position.set(0.016 * S, -0.014 * S, L.halfL * 0.64 + 0.088 * S);
        bodyPivot.add(charm);
        charmGeo.dispose();

        const leafGeo = makeBeveledExtrude([
            [0, 0], [0.016 * S, 0.016 * S], [0.004 * S, 0.044 * S], [-0.014 * S, 0.018 * S]
        ], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S });
        const leaf = makeMesh('gecko_collar_leaf', leafGeo, matBandana);
        leaf.position.set(-0.056 * S, 0.036 * S, L.halfL * 0.64 + 0.052 * S);
        leaf.rotation.set(0.18, -0.45, 0.52);
        bodyPivot.add(leaf);
        leafGeo.dispose();
    }

    const pawDomeGeo = makeRoundedBox(0.048 * S, 0.024 * S, 0.050 * S, 0.011 * S, 2, 2.25);
    const rToe = 0.011 * S;
    const toePadGeo = makeSmoothBlob(rToe, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.05, scaleY: 0.78, scaleZ: 1.65 });
    const toeAngles = [-0.88, -0.30, 0.30, 0.88];
    const legPairLens = { f: L.legLen, r: L.legLen };

    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.34;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.022 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matSkin, {
                upperLen: pairLegLen * 0.54,
                lowerLen: pairLegLen * 0.46,
                rTop: 0.032 * S,
                rJoint: 0.026 * S,
                rEnd: 0.022 * S,
                chubbyFlare: 0.20,
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.68), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`gecko_paw_${prefix}${side}`, pawDomeGeo, matBelly);
            paw.position.set(leg.endLocalPos[0] + sgn * 0.005 * S, leg.endLocalPos[1] - 0.010 * S, leg.endLocalPos[2] + 0.008 * S);
            leg.lowerBone.add(paw);

            toeAngles.forEach((ang, ti) => {
                const toe = makeMesh(`gecko_toe_${prefix}${side}_${ti}`, toePadGeo, matBelly);
                const yaw = ang + sgn * 0.16;
                const dist = 0.024 * S;
                toe.position.set(Math.sin(yaw) * dist, -0.002 * S, Math.cos(yaw) * dist);
                toe.rotation.y = yaw;
                paw.add(toe);
            });
        }
    }
    pawDomeGeo.dispose();
    toePadGeo.dispose();

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.008 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-20, 30], y: [-45, 45] }
    }));
    const tailPts = [
        [0, 0, 0.032 * S],
        [0.004 * S, 0.008 * S, -0.048 * S],
        [0.028 * S, 0.020 * S, -0.118 * S],
        [0.052 * S, 0.032 * S, -0.175 * S]
    ];
    const tailRadii = [0.036 * S, 0.050 * S, 0.042 * S, 0.018 * S];
    const tailRes = makeSkinnedTube('gecko_tail', tailPts, tailRadii, matSkin, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 18, radialSeg: 12
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-22, 28], y: [-42, 42] }
        });
    }

    const tailRingGeoA = new THREE.TorusGeometry(0.044 * S, 0.0055 * S, 8, 14);
    const tailRingA = makeMesh('gecko_tail_band_1', tailRingGeoA, matSpot, false);
    tailRingA.position.set(0, 0, 0);
    tailRingA.rotation.y = 0.24;
    if (tailRes.bones[1]) tailRes.bones[1].add(tailRingA);
    tailRingGeoA.dispose();

    const tailRingGeoB = new THREE.TorusGeometry(0.035 * S, 0.0050 * S, 8, 14);
    const tailRingB = makeMesh('gecko_tail_band_2', tailRingGeoB, matSpot, false);
    tailRingB.position.set(0, 0, 0);
    tailRingB.rotation.y = 0.34;
    if (tailRes.bones[2]) tailRes.bones[2].add(tailRingB);
    tailRingGeoB.dispose();

    const tipGlowGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    const tipGlow = makeMesh('gecko_tail_tip_glow', tipGlowGeo, matGlow, false);
    tipGlow.position.set(0.014 * S, 0.008 * S, -0.028 * S);
    if (tailRes.tipBone) tailRes.tipBone.add(tipGlow);
    tipGlowGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.048 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_gecko_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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