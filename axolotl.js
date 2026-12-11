// Asset: axolotl | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl Chibi Mochi Axolotl with 3-pair feathery gills, stubby webbed paws, and ribbon swimming tail.
// Rig: quadruped_creature (bottom-only), unified hybrid skeleton + synced facial morphs.

export const meta = {
    id: 'axolotl',
    name: 'Mochi Axolotl',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'axolotl', 'amphibian', 'salamander', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'leucistic_pink', options: ['leucistic_pink', 'golden_albino', 'wild_melanoid'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.24, max: 0.32, step: 0.02 },
        gillStyle: { type: 'select', group: 'structure', default: 'feathery_plume', options: ['feathery_plume', 'compact_frill', 'royal_crown'] },
        hasWaterCharm: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Blossom Axolotl',
            values: { colorway: 'leucistic_pink', accentColor: '', bodyLength: 0.28, gillStyle: 'feathery_plume', hasWaterCharm: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Teacup Tadpole',
            values: { colorway: 'leucistic_pink', accentColor: '', bodyLength: 0.24, gillStyle: 'compact_frill', hasWaterCharm: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Royal Golden Lotl',
            values: { colorway: 'golden_albino', accentColor: '', bodyLength: 0.32, gillStyle: 'royal_crown', hasWaterCharm: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Abyssal Glow Lotl',
            values: { colorway: 'wild_melanoid', accentColor: '#00E5FF', bodyLength: 0.30, gillStyle: 'feathery_plume', hasWaterCharm: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sunny Frill Lotl',
            values: { colorway: 'golden_albino', accentColor: '#FF9E2C', bodyLength: 0.26, gillStyle: 'compact_frill', hasWaterCharm: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['aquarium_terrarium', 'lilypad_stepping_stone', 'cozy_pet_bed', 'bubble_water_bowl'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeConformedSaddlePad, buildCreatureTail, makeSkinnedLimb,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeRoundedBox,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['leucistic_pink', 'golden_albino', 'wild_melanoid'], 'leucistic_pink');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.24, 0.32, 0.28);
    const gillStyle = pick(options.gillStyle, ['feathery_plume', 'compact_frill', 'royal_crown'], 'feathery_plume');
    const hasWaterCharm = options.hasWaterCharm !== undefined ? Boolean(options.hasWaterCharm) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, gillStyle, hasWaterCharm, nightMode, scale: S });

    const PALETTES = {
        leucistic_pink: {
            skin: '#F8C8D4', belly: '#FFF5F7', fin: '#F4A6BC', gill: '#E35D82',
            spot: '#EA9AB2', blush: '#FF7D8E', collar: '#3E9BA8', leaf: '#56A846',
            metal: '#D4A24C', glow: '#FF6B9D'
        },
        golden_albino: {
            skin: '#F6D87E', belly: '#FFF8E1', fin: '#F2BC57', gill: '#E86F45',
            spot: '#E5AE49', blush: '#FF8A65', collar: '#2F6FD6', leaf: '#4E9F50',
            metal: '#E2B452', glow: '#FF9E2C'
        },
        wild_melanoid: {
            skin: '#4B445C', belly: '#B8B0C8', fin: '#6A5D85', gill: '#B84A7E',
            spot: '#342E42', blush: '#D96B90', collar: '#2E7D87', leaf: '#3B8C5A',
            metal: '#B8C4D0', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.leucistic_pink;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.176 * S,
        headLen: 0.192 * S,
        craniumW: 0.236 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.092 * S,
        chestRy: 0.084 * S,
        legLen: 0.092 * S,
        hipY: 0.132 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        tailLen: 0.275 * S,
        gillLenScale: gillStyle === 'compact_frill' ? 0.72 : (gillStyle === 'royal_crown' ? 1.16 : 1.0)
    });

    const matSkin = makeMat('mat_axo_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.42, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matBelly = makeMat('mat_axo_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matFin = makeMat('mat_axo_fin', 'organic_skin', {
        color: pal.fin, roughness: 0.34, metalness: 0.04, aoShadowTint: 'warm_peach'
    });
    const matGill = makeMat('mat_axo_gill', 'organic_skin', {
        color: pal.gill, roughness: 0.56, metalness: 0.02, aoShadowTint: 'plum_vinyl'
    });
    const matSpot = makeMat('mat_axo_spot', 'organic_skin', {
        color: pal.spot, roughness: 0.44, metalness: 0.02
    });
    const matEye = makeMat('mat_axo_eye', 'glass_clear', {
        color: '#171A22', roughness: 0.07, metalness: 0.12
    });
    const matCatchlight = makeMat('mat_axo_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_axo_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.50, metalness: 0.0
    });
    const matCollar = makeMat('mat_axo_collar', 'cloth_accent', {
        color: pal.collar, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeaf = makeMat('mat_axo_leaf', 'organic_skin', {
        color: pal.leaf, roughness: 0.58, metalness: 0.02
    });
    const matMetal = makeMat('mat_axo_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.54
    });
    const matGlow = makeMat('mat_axo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.16,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.leucistic_pink;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axo_skin) matByName.mat_axo_skin.color.set(p.skin);
        if (matByName.mat_axo_belly) matByName.mat_axo_belly.color.set(p.belly);
        if (matByName.mat_axo_fin) matByName.mat_axo_fin.color.set(p.fin);
        if (matByName.mat_axo_gill) matByName.mat_axo_gill.color.set(p.gill);
        if (matByName.mat_axo_spot) matByName.mat_axo_spot.color.set(p.spot);
        if (matByName.mat_axo_blush) matByName.mat_axo_blush.color.set(p.blush);
        if (matByName.mat_axo_collar) matByName.mat_axo_collar.color.set(p.collar);
        if (matByName.mat_axo_leaf) matByName.mat_axo_leaf.color.set(p.leaf);
        if (matByName.mat_axo_metal) matByName.mat_axo_metal.color.set(p.metal);
        if (matByName.mat_axo_glow) {
            matByName.mat_axo_glow.color.set(g);
            setDayEmissive(matByName.mat_axo_glow, g, 0.14);
            setNightEmissive(matByName.mat_axo_glow, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.94, 0.94, 0.012 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.10
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('axo_torso', torsoGeo, matSkin)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.80);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.66, 0.007 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('axo_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const dorsalStripeGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.82, L.halfL * 0.55, {
        segZ: 10, segA: 8, spanAngleDeg: 32, thickness: 0.0026 * S, clearance: -0.0003 * S
    });
    bodyPivot.add(makeMesh('axo_dorsal_stripe', dorsalStripeGeo, matFin));
    dorsalStripeGeo.dispose();

    const crestH = gillStyle === 'royal_crown' ? 0.036 * S : (gillStyle === 'compact_frill' ? 0.018 * S : 0.026 * S);
    const crestPts = [
        [-L.halfL * 0.86, 0],
        [-L.halfL * 0.45, crestH * 0.92],
        [0, crestH],
        [L.halfL * 0.36, crestH * 0.72],
        [L.halfL * 0.58, 0]
    ];
    const dorsalCrestGeo = makeBeveledExtrude(crestPts, 0.011 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.010 * S });
    const dorsalCrest = makeMesh('axo_dorsal_crest', dorsalCrestGeo, matFin);
    dorsalCrest.position.set(0, sMid.topY - 0.012 * S, 0);
    bodyPivot.add(dorsalCrest);
    dorsalCrestGeo.dispose();

    const spotDefs = [
        { z: 0.03 * S, ang: 0.52, r: 0.014 * S },
        { z: -0.04 * S, ang: -0.62, r: 0.012 * S },
        { z: -0.08 * S, ang: 0.44, r: 0.010 * S }
    ];
    for (const [idx, sp] of spotDefs.entries()) {
        const frame = torsoSpec.evalSurfaceFrameAt(sp.z, sp.ang, -0.001 * S);
        const spGeo = makeSmoothBlob(sp.r, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.15, scaleY: 0.25, scaleZ: 1.25 });
        const spMesh = makeMesh(`axo_spot_${idx}`, spGeo, matSpot, false);
        spMesh.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
        spMesh.rotation.set(frame.rotLongitudinal[0], frame.rotLongitudinal[1], frame.rotLongitudinal[2]);
        bodyPivot.add(spMesh);
        spGeo.dispose();
    }

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.32, L.halfL * 0.74], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 22], y: [-34, 34], z: [-14, 14] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.032 * S, 0.034 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-42, 42], z: [-18, 18] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true,
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        cheekFullness: 0.12,
        snoutProtrude: 0.08,
        faceFlatten: 0.12
    });
    const headMesh = markNamedPart(makeMesh('axo_head', headGeo, matSkin));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.145 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.04, 0.54);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`axo_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`axo_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.22, rEye * 0.26, rEye * 0.43);
        const clB = makeMesh(`axo_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.20, rEye * 0.43);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 30, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const rNostril = 0.0065 * S;
    const nostrilGeo = new THREE.SphereGeometry(rNostril, 8, 6);
    nostrilGeo.scale(1.1, 0.85, 0.55);
    const nostrilMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nMesh = makeMesh(`axo_nostril_${side}`, nostrilGeo, matEye, false);
        snapToSurface(nMesh, headMesh, { parent: headPivot, azimuthDeg: sgn * 9, elevationDeg: -12, normalOffset: 0.0005 * S });
        nostrilMeshes[side] = nMesh;
    }
    nostrilGeo.dispose();

    const smilePts = [
        [-0.032 * S, 0.006 * S, -0.004 * S],
        [-0.015 * S, -0.003 * S, 0.001 * S],
        [0, -0.005 * S, 0.002 * S],
        [0.015 * S, -0.003 * S, 0.001 * S],
        [0.032 * S, 0.006 * S, -0.004 * S]
    ];
    const smileGeo = makeTaperedTube(smilePts, [0.0024 * S, 0.0034 * S, 0.0036 * S, 0.0034 * S, 0.0024 * S], 10, 6);
    const smileMesh = makeMesh('axo_smile', smileGeo, matEye, false);
    snapToSurface(smileMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -21, normalOffset: 0.001 * S });
    smileGeo.dispose();

    const blushGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.72, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`axo_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 42, elevationDeg: -17, normalOffset: -0.001 * S });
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
            { mesh: smileMesh, partRole: 'mouth_line' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    const frondGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.35, scaleY: 0.82, scaleZ: 0.78 });
    const tipBudGeo = makeSmoothBlob(0.009 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.15, scaleY: 0.9, scaleZ: 0.9 });
    const stalkConfigs = [
        { yOff: 0.038 * S, zOff: -0.012 * S, len: 0.088 * S * L.gillLenScale, pitchY: 0.052 * S * L.gillLenScale, sweepZ: -0.022 * S },
        { yOff: 0.006 * S, zOff: -0.018 * S, len: 0.098 * S * L.gillLenScale, pitchY: 0.012 * S * L.gillLenScale, sweepZ: -0.028 * S },
        { yOff: -0.024 * S, zOff: -0.014 * S, len: 0.082 * S * L.gillLenScale, pitchY: -0.024 * S * L.gillLenScale, sweepZ: -0.022 * S }
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gillPivot = markNamedPart(makeBonePivot(`gill_${side}_pivot`, headPivot, [sgn * 0.082 * S, 0.008 * S, -0.016 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-24, 24], z: [-22, 22] }
        }));
        const asymTiltZ = side === 'l' ? 0.16 : 0.0;
        const gillOff = makeBoneOffset(gillPivot, `gill_${side}_off`, [0, 0, asymTiltZ], [0, 0, 0], { isPreview: false });

        for (const [idx, cfg] of stalkConfigs.entries()) {
            const p0 = [-sgn * 0.018 * S, cfg.yOff, cfg.zOff];
            const p1 = [sgn * cfg.len * 0.52, cfg.yOff + cfg.pitchY * 0.58, cfg.zOff + cfg.sweepZ * 0.5];
            const p2 = [sgn * cfg.len, cfg.yOff + cfg.pitchY, cfg.zOff + cfg.sweepZ];
            const stalkGeo = makeTaperedTube([p0, p1, p2], [0.012 * S, 0.010 * S, 0.0065 * S], 8, 7);
            gillOff.add(makeMesh(`axo_gill_stalk_${side}_${idx}`, stalkGeo, matGill));
            stalkGeo.dispose();

            const frondCount = gillStyle === 'compact_frill' ? 1 : 2;
            for (let f = 0; f < frondCount; f++) {
                const t = frondCount === 1 ? 0.65 : (0.48 + f * 0.30);
                const fx = p0[0] + (p2[0] - p0[0]) * t;
                const fy = p0[1] + (p2[1] - p0[1]) * t + 0.012 * S;
                const fz = p0[2] + (p2[2] - p0[2]) * t - 0.004 * S;
                const fr = makeMesh(`axo_gill_frond_${side}_${idx}_${f}`, frondGeo, matGill);
                fr.position.set(fx, fy, fz);
                fr.rotation.set(0.18, sgn * 0.25, sgn * (0.35 - idx * 0.22));
                gillOff.add(fr);
            }

            if (gillStyle !== 'compact_frill') {
                const bud = makeMesh(`axo_gill_tip_${side}_${idx}`, tipBudGeo, matGlow, false);
                bud.position.set(p2[0], p2[1], p2[2]);
                gillOff.add(bud);
            }
        }
    }
    frondGeo.dispose(); tipBudGeo.dispose();

    if (hasWaterCharm) {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.084 * S,
                sFront.cy + 0.014 * S - Math.cos(a) * 0.018 * S,
                L.halfL * 0.64 + Math.cos(a) * 0.068 * S
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.011 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('axo_collar', collarGeo, matCollar));
        collarGeo.dispose();

        const claspGeo = makeRoundedBox(0.022 * S, 0.016 * S, 0.016 * S, 0.006 * S, 2, 2.2);
        const clasp = makeMesh('axo_charm_clasp', claspGeo, matMetal);
        clasp.position.set(0.020 * S, sFront.cy - 0.006 * S, L.halfL * 0.64 + 0.072 * S);
        bodyPivot.add(clasp);
        claspGeo.dispose();

        const rPearl = 0.019 * S;
        const pearlGeo = new THREE.SphereGeometry(rPearl, 10, 8);
        const pearl = makeMesh('axo_charm_pearl', pearlGeo, matGlow, false);
        pearl.position.set(0.022 * S, sFront.cy - 0.024 * S, L.halfL * 0.64 + 0.078 * S);
        bodyPivot.add(pearl);
        pearlGeo.dispose();

        const leafPts = [[0, 0], [0.022 * S, 0.014 * S], [0.032 * S, 0.034 * S], [0.008 * S, 0.038 * S], [-0.010 * S, 0.018 * S]];
        const leafGeo = makeBeveledExtrude(leafPts, 0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.006 * S });
        const leaf = makeMesh('axo_charm_leaf', leafGeo, matLeaf);
        leaf.position.set(0.030 * S, sFront.cy - 0.004 * S, L.halfL * 0.64 + 0.066 * S);
        leaf.rotation.set(0.18, 0.35, -0.45);
        bodyPivot.add(leaf);
        leafGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.052 * S, 0.026 * S, 0.058 * S, 0.012 * S, 2, 2.25);
    const rToe = 0.010 * S;
    const toeGeo = makeSmoothBlob(rToe, { wSeg: 7, hSeg: 6, amp: 0.02, scaleX: 0.9, scaleY: 0.8, scaleZ: 1.45 });
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.021 * S);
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
                origin: [sgn * (sLeg.rx * 0.66), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`axo_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.006 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);

            for (const [tIdx, tOffX] of [-0.016 * S, 0, 0.016 * S].entries()) {
                const toe = makeMesh(`axo_toe_${prefix}${side}_${tIdx}`, toeGeo, matSkin);
                toe.position.set(tOffX, -0.003 * S, 0.026 * S);
                toe.rotation.y = tOffX * 5.0;
                paw.add(toe);
            }
        }
    }
    pawGeo.dispose(); toeGeo.dispose();

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matSkin, {
        scale: S,
        style: 'ribbon_vertical',
        zAttach: -L.halfL * 0.78,
        length: L.tailLen,
        droopY: 0.008 * S,
        yOffset: sRear.cy * 0.15,
        rBase: 0.044 * S,
        rMid: 0.034 * S,
        rTip: 0.012 * S,
        aspect: 1.55,
        boneCount: 3,
        bonePrefix: 'tail',
        pivotName: 'tail_pivot',
        name: 'axo_tail'
    });

    if (tailRes && tailRes.bones && tailRes.bones.length >= 2) {
        const finMidPts = [[0, -0.024 * S], [-0.095 * S, -0.034 * S], [-0.145 * S, 0.010 * S], [-0.085 * S, 0.056 * S], [0, 0.038 * S]];
        const tailFinGeo = makeBeveledExtrude(finMidPts, 0.010 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.014 * S });
        const tailFin = makeMesh('axo_tail_fin', tailFinGeo, matFin);
        tailFin.position.set(0, 0.004 * S, 0.012 * S);
        tailRes.bones[1].add(tailFin);
        tailFinGeo.dispose();

        const tipFinPts = [[0, -0.026 * S], [-0.072 * S, -0.014 * S], [-0.092 * S, 0.008 * S], [-0.055 * S, 0.034 * S], [0, 0.028 * S]];
        const tipFinGeo = makeBeveledExtrude(tipFinPts, 0.008 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.012 * S });
        const tipFin = makeMesh('axo_tail_tip_fin', tipFinGeo, matFin);
        tipFin.position.set(0, 0, 0.016 * S);
        tailRes.tipBone.add(tipFin);
        tipFinGeo.dispose();
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.034 * S, L.headLen * 0.50], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_axo_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_axo_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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