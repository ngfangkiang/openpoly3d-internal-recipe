// Asset: baboon | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Savanna Baboon — Quadruped Primate with Layered Mantle, Dog-Like Muzzle, Crooked Tail & Tribal Charm
export const meta = {
    id: 'baboon',
    name: 'Savanna Baboon',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wildlife_creature', 'facial_morphs'],
    sceneTags: ['baboon', 'primate', 'savanna', 'wildlife', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_savanna', options: ['olive_savanna', 'hamadryas_silver', 'mandrill_royal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.68, max: 0.90, step: 0.04 },
        maneTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 2, step: 1 },
        hasCharm: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Alpha', values: { colorway: 'olive_savanna', accentColor: '', bodyLength: 0.78, maneTier: 2, hasCharm: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Forager', values: { colorway: 'olive_savanna', accentColor: '', bodyLength: 0.68, maneTier: 0, hasCharm: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Silverback Elder', values: { colorway: 'hamadryas_silver', accentColor: '', bodyLength: 0.90, maneTier: 2, hasCharm: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Mandrill', values: { colorway: 'mandrill_royal', accentColor: '#FF9E2C', bodyLength: 0.80, maneTier: 2, hasCharm: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Royal Mandrill', values: { colorway: 'mandrill_royal', accentColor: '#00E5FF', bodyLength: 0.84, maneTier: 1, hasCharm: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['savanna_acacia_tree', 'savanna_termite_mound', 'savanna_watering_hole', 'african_warthog'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedSaddlePad, makeConformedLimbCuff,
        makeSkinnedLimb, makeSculptedPawOrHoof, makeCurvedPatch, makeSmoothBlob,
        makeBeveledExtrude, makeTaperedTube, makeRoundedBox, blendSeamNormals,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_savanna', 'hamadryas_silver', 'mandrill_royal'], 'olive_savanna');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.68, 0.90, 0.78);
    const maneTier = clampInt(options.maneTier, 0, 2, 2);
    const hasCharm = options.hasCharm !== undefined ? Boolean(options.hasCharm) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, maneTier, hasCharm, nightMode, scale: S });

    const PALETTES = {
        olive_savanna: {
            fur: '#6A6346', mane: '#857C58', belly: '#B8AD86', face: '#3D3835',
            ridge: '#524A44', callosity: '#C86D68', dark: '#2E2926', iris: '#D48C2A',
            cord: '#6B4423', brass: '#D4A24C', charm: '#FF9E2C'
        },
        hamadryas_silver: {
            fur: '#8E9196', mane: '#C8CCD0', belly: '#DFE2E6', face: '#D4887C',
            ridge: '#C27468', callosity: '#D96B70', dark: '#4A4D52', iris: '#C97B2B',
            cord: '#5A3A22', brass: '#E2B857', charm: '#FF9E2C'
        },
        mandrill_royal: {
            fur: '#4B4E3C', mane: '#E6B84C', belly: '#A8A07E', face: '#33363D',
            ridge: '#2F6FD6', callosity: '#D64550', dark: '#24262B', iris: '#E69A28',
            cord: '#5A3A22', brass: '#D4A24C', charm: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_savanna;
    const charmHex = resolveHex(accentColor, pal.charm);

    const L = strictLayout({
        S, len: bodyLength * S, halfL: bodyLength * 0.5 * S,
        chestRx: 0.205 * S, chestRy: 0.235 * S, hipY: 0.62 * S,
        frontZ: bodyLength * 0.31 * S, rearZ: -bodyLength * 0.31 * S,
        headLen: 0.33 * S, craniumW: 0.215 * S, craniumH: 0.205 * S,
        snoutW: 0.115 * S, snoutH: 0.105 * S,
        neckH: 0.17 * S, neckFwd: 0.15 * S,
        maneTier, hasCharm: hasCharm ? 1 : 0
    });

    const matFur = makeMat('mat_baboon_fur', 'organic_skin', { color: pal.fur, roughness: 0.72, metalness: 0.02, microKind: 'hide_wrinkle', aoShadowTint: 'warm_peach' });
    const matMane = makeMat('mat_baboon_mane', 'cloth_accent', { color: pal.mane, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matBelly = makeMat('mat_baboon_belly', 'organic_skin', { color: pal.belly, roughness: 0.66, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matFace = makeMat('mat_baboon_face', 'organic_skin', { color: pal.face, roughness: 0.46, metalness: 0.03, aoShadowTint: 'warm_peach' });
    const matRidge = makeMat('mat_baboon_ridge', 'organic_skin', { color: pal.ridge, roughness: 0.42, metalness: 0.04 });
    const matCallosity = makeMat('mat_baboon_callosity', 'organic_skin', { color: pal.callosity, roughness: 0.44, metalness: 0.02 });
    const matDark = makeMat('mat_baboon_dark', 'secondary_trim', { color: pal.dark, roughness: 0.58, metalness: 0.03, microKind: 'leather' });
    const matGum = makeMat('mat_baboon_gum', 'organic_skin', { color: '#7A3538', roughness: 0.42, metalness: 0.02 });
    const matTeeth = makeMat('mat_baboon_teeth', 'secondary_trim', { color: '#EFE8D8', roughness: 0.32, metalness: 0.02, microKind: 'horn_bone' });
    const matCord = makeMat('mat_baboon_cord', 'secondary_trim', { color: pal.cord, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_baboon_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matCharm = makeMat('mat_baboon_charm', 'emissive_core', {
        color: charmHex, roughness: 0.14, metalness: 0.12,
        emissive: charmHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
        dayEmissive: charmHex, dayEmissiveIntensity: 0.16, nightEmissive: charmHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_savanna;
        const g = rHex(applied.accentColor, p.charm);
        if (matByName.mat_baboon_fur) matByName.mat_baboon_fur.color.set(p.fur);
        if (matByName.mat_baboon_mane) matByName.mat_baboon_mane.color.set(p.mane);
        if (matByName.mat_baboon_belly) matByName.mat_baboon_belly.color.set(p.belly);
        if (matByName.mat_baboon_face) matByName.mat_baboon_face.color.set(p.face);
        if (matByName.mat_baboon_ridge) matByName.mat_baboon_ridge.color.set(p.ridge);
        if (matByName.mat_baboon_callosity) matByName.mat_baboon_callosity.color.set(p.callosity);
        if (matByName.mat_baboon_dark) matByName.mat_baboon_dark.color.set(p.dark);
        if (matByName.mat_baboon_cord) matByName.mat_baboon_cord.color.set(p.cord);
        if (matByName.mat_baboon_brass) matByName.mat_baboon_brass.color.set(p.brass);
        if (matByName.mat_baboon_charm) {
            matByName.mat_baboon_charm.color.set(g);
            setDayEmissive(matByName.mat_baboon_charm, g, 0.16);
            setNightEmissive(matByName.mat_baboon_charm, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.78, 0.84, 0.055 * S, {
        dorsalRidge: 0.03, sternalKeel: 0.08, bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.04, flankTuck: 0.14, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('baboon_torso', torsoSpec.makeTorsoGeo(), matFur));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.28, L.len * 0.56, 0.010 * S, 1 / (sMid.rx * 1.04), 0, { segX: 6, segY: 3, oval: 0.84 });
    const bellyPatch = makeMesh('baboon_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.004 * S, 0.02 * S);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const scapGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.85, scaleY: 1.12, scaleZ: 1.05 });
    const haunchGeo = makeSmoothBlob(0.105 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.82, scaleY: 1.08, scaleZ: 1.10 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scap = makeMesh(`baboon_scapula_${side}`, scapGeo, matFur);
        scap.position.set(sgn * (sFront.rx * 0.58), sFront.cy + 0.02 * S, L.frontZ - 0.01 * S);
        bodyPivot.add(scap);
        blendSeamNormals(scap, null, torsoMesh, null, 0.04 * S);

        const haunch = makeMesh(`baboon_haunch_${side}`, haunchGeo, matFur);
        haunch.position.set(sgn * (sRear.rx * 0.56), sRear.cy - 0.01 * S, L.rearZ + 0.01 * S);
        bodyPivot.add(haunch);
        blendSeamNormals(haunch, null, torsoMesh, null, 0.04 * S);
    }
    scapGeo.dispose();
    haunchGeo.dispose();

    const sRump = torsoSpec.evalAtZ(-L.halfL * 0.82);
    const padGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 0.92, scaleY: 1.15, scaleZ: 0.62 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pad = makeMesh(`baboon_callosity_${side}`, padGeo, matCallosity);
        pad.position.set(sgn * 0.054 * S, sRump.cy - 0.032 * S, -L.halfL * 0.88);
        pad.rotation.set(0.18, sgn * 0.22, 0);
        bodyPivot.add(pad);
    }
    padGeo.dispose();

    if (maneTier >= 1) {
        const mantleEnd = L.halfL * 0.78;
        const mantleStart = maneTier >= 2 ? -L.halfL * 0.14 : L.halfL * 0.14;
        const mantleSpan = maneTier >= 2 ? 156 : 118;
        const mantleGeo = makeConformedSaddlePad(torsoSpec, mantleStart, mantleEnd, {
            segZ: 8, segA: 12, spanAngleDeg: mantleSpan, thickness: (maneTier >= 2 ? 0.028 : 0.018) * S, clearance: 0.004 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('baboon_shoulder_mantle', mantleGeo, matMane)));
        mantleGeo.dispose();

        const tuftCount = maneTier >= 2 ? 4 : 2;
        const tuftGeo = makeBeveledExtrude([[-0.032 * S, 0], [0.032 * S, 0], [0.012 * S, -0.11 * S], [-0.012 * S, -0.11 * S]], 0.024 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S });
        for (let i = 0; i < tuftCount; i++) {
            const zT = L.halfL * (0.64 - i * 0.20);
            const angDeg = maneTier >= 2 ? 78 + i * 6 : 68 + i * 8;
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const fr = torsoSpec.evalSurfaceFrameAt(zT, sgn * (angDeg * Math.PI / 180), 0.006 * S);
                const tuft = makeMesh(`baboon_mantle_tuft_${i}_${side}`, tuftGeo, matMane);
                tuft.position.set(...fr.pos);
                tuft.rotation.set(0.15, sgn * 0.25, -sgn * 0.28);
                bodyPivot.add(tuft);
            }
        }
        tuftGeo.dispose();
    }

    const headSpec = {
        headProfile: 'canine_fox', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: L.snoutW, snoutH: L.snoutH, snoutDrop: 0.026 * S,
        browRidge: 0.16, orbitIndent: 0.12, cheekboneFlare: 0.14
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, maneTier >= 1 ? matMane : matFur, {
        scale: S, name: 'baboon_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.128 * S, rMid: 0.112 * S, rTip: 0.092 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    if (maneTier >= 1) {
        const ruffInfo = neckRes.evalNeckSurfaceAt(0.45, Math.PI, 0.006 * S);
        const ruffGeo = makeSmoothBlob(0.088 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.25, scaleY: 0.95, scaleZ: 0.72 });
        const chestRuff = makeMesh('baboon_chest_ruff', ruffGeo, matMane);
        chestRuff.position.set(...ruffInfo.localPos);
        chestRuff.rotation.x = ruffInfo.rotX;
        ruffInfo.bone.add(chestRuff);
        ruffGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-48, 48], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.14, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('baboon_head', makeCreatureHeadLoft(headSpec), matFace));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matFace, primary: matFace, trim: matDark, nostril: matDark,
        gum: matGum, teeth: matTeeth, tongue: matCallosity
    }, {
        faceHost: headOffset, archetypeRole: 'canine_fox', irisColor: pal.iris,
        pupilShape: 'round', browFierceness: 0.68, hasArticulatedJaw: true,
        jawOpenRatio: 0.0, fangPairs: 2, attachCorrectives: true
    });

    const crownPt = evalCreatureHeadPoint(headSpec, 0.34, 0, -0.004 * S);
    const browCapGeo = makeSmoothBlob(0.095 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.14, scaleY: 0.62, scaleZ: 1.18 });
    const browCap = makeMesh('baboon_crown_fur', browCapGeo, maneTier >= 1 ? matMane : matFur);
    browCap.position.set(crownPt[0], crownPt[1] - 0.006 * S, crownPt[2] - 0.012 * S);
    headOffset.add(browCap);
    browCapGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rPts = [
            evalCreatureHeadPoint(headSpec, 0.56, sgn * 36, 0.002 * S),
            evalCreatureHeadPoint(headSpec, 0.72, sgn * 34, 0.005 * S),
            evalCreatureHeadPoint(headSpec, 0.88, sgn * 32, 0.001 * S)
        ];
        const ridgeGeo = makeTaperedTube(rPts, [0.014 * S, 0.018 * S, 0.010 * S], 8, 6, { profile: 'round' });
        headOffset.add(makeMesh(`baboon_snout_ridge_${side}`, ridgeGeo, matRidge));
        ridgeGeo.dispose();
    }

    if (maneTier >= 1) {
        const whiskerGeo = makeBeveledExtrude([[-0.022 * S, 0], [0.028 * S, 0], [0.012 * S, -0.075 * S], [-0.018 * S, -0.068 * S]], 0.022 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.009 * S });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const wPt = evalCreatureHeadPoint(headSpec, 0.36, sgn * 96, -0.006 * S);
            const whisker = makeMesh(`baboon_cheek_ruff_${side}`, whiskerGeo, matMane);
            whisker.position.set(...wPt);
            whisker.rotation.set(0.12, sgn * 0.42, sgn * 0.35);
            headOffset.add(whisker);
        }
        whiskerGeo.dispose();
    }

    const earOuterGeo = makeSmoothBlob(0.038 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 0.42, scaleY: 1.05, scaleZ: 0.88 });
    const earInnerGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 0.28, scaleY: 0.82, scaleZ: 0.68 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.24, sgn * 84, -0.008 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-18, 18], z: [-22, 22] }
        });
        const asymTilt = side === 'l' ? 0.24 : -0.08;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [-0.10, sgn * 0.28, asymTilt], [0, 0, 0], { isPreview: false });
        const earOut = makeMesh(`baboon_ear_${side}`, earOuterGeo, matFace);
        earOut.position.set(sgn * 0.012 * S, 0.008 * S, 0);
        const earIn = makeMesh(`baboon_ear_inner_${side}`, earInnerGeo, matDark);
        earIn.position.set(sgn * 0.016 * S, 0.006 * S, 0.006 * S);
        earOff.add(earOut, earIn);
        if (hasCharm && side === 'l') {
            const tagPts = [];
            const rTag = 0.014 * S;
            for (let i = 0; i < 8; i++) {
                const a = (i / 8) * Math.PI * 2;
                tagPts.push([sgn * 0.020 * S + Math.cos(a) * rTag * 0.35, -0.022 * S + Math.sin(a) * rTag, Math.cos(a) * rTag]);
            }
            const tagGeo = makeTaperedTube(tagPts, 0.004 * S, 10, 6, { closed: true });
            earOff.add(makeMesh('baboon_ear_ring_l', tagGeo, matBrass));
            tagGeo.dispose();
        }
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();

    if (hasCharm) {
        const cordPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            const zC = L.halfL * 0.74 + Math.cos(a) * 0.145 * S;
            const yC = sFront.cy + 0.045 * S - Math.cos(a) * 0.105 * S;
            const xC = Math.sin(a) * (sFront.rx * 0.86);
            cordPts.push([xC, yC, zC]);
        }
        const cordGeo = makeTaperedTube(cordPts, 0.012 * S, 18, 6, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('baboon_neck_cord', cordGeo, matCord));
        cordGeo.dispose();

        const charmPos = [-0.048 * S, sFront.cy - 0.068 * S, L.halfL * 0.74 + 0.142 * S];
        const bezelGeo = makeRoundedBox(0.044 * S, 0.044 * S, 0.026 * S, 0.012 * S, 1, 2.4);
        const bezel = makeMesh('baboon_charm_bezel', bezelGeo, matBrass);
        bezel.position.set(...charmPos);
        bezel.rotation.set(0.22, -0.26, 0.15);
        bodyPivot.add(bezel);
        bezelGeo.dispose();

        const rBead = 0.018 * S;
        const beadGeo = new THREE.SphereGeometry(rBead, 10, 8);
        const bead = makeMesh('baboon_charm_bead', beadGeo, matCharm, false);
        bead.position.set(charmPos[0] - 0.004 * S, charmPos[1] - 0.002 * S, charmPos[2] + 0.012 * S);
        bodyPivot.add(bead);
        beadGeo.dispose();
    }

    const deg = Math.PI / 180;
    const legPairLens = { f: 0.56 * S, r: 0.56 * S };
    const thumbGeo = makeRoundedBox(0.022 * S, 0.020 * S, 0.042 * S, 0.008 * S, 1, 2.2);
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.44 + Math.cos(a2) * 0.38 + Math.cos(a3) * 0.18;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.046 * S) / Math.max(0.6, cosSum);
        legPairLens[prefix] = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matFur, {
                digitigrade: true,
                upperLen: totalDrop * 0.44, lowerLen: totalDrop * 0.38, tarsusLen: totalDrop * 0.18,
                rTop: (isFront ? 0.072 : 0.078) * S, rJoint: 0.048 * S, rEnd: 0.036 * S,
                chubbyFlare: 0.16, profile: 'anatomical_leg', isLeg: true,
                origin: [sgn * (sLeg.rx * 0.72), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`, ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const cuffGeo = makeConformedLimbCuff(leg, {
                segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.76,
                clearance: 0.012 * S, flareTop: 0.014 * S, flareBot: 0.005 * S
            });
            leg.lowerAttachFrame.add(makeMesh(`baboon_fur_cuff_${prefix}${side}`, cuffGeo, isFront && maneTier >= 1 ? matMane : matFur));
            cuffGeo.dispose();

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'canine_paw', { primary: matFace, claw: matDark, pad: matDark }, { scale: 0.84 * S });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            const thumb = makeMesh(`baboon_thumb_${prefix}${side}`, thumbGeo, matFace);
            thumb.position.set(-sgn * 0.038 * S, 0.012 * S, 0.016 * S);
            thumb.rotation.y = -sgn * 0.55;
            paw.add(thumb);
            leg.ankleBone.add(paw);
        }
    }
    thumbGeo.dispose();

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matFur, {
        scale: S, style: 'terrestrial', name: 'baboon_tail',
        points: [[0, 0, 0], [0, 0.14 * S, -0.14 * S], [0, 0.15 * S, -0.29 * S], [0, -0.09 * S, -0.37 * S]],
        radii: [0.036 * S, 0.030 * S, 0.024 * S, 0.018 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 32], y: [-40, 40] } });
    }
    const tailTuftGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.88, scaleY: 1.35, scaleZ: 0.88 });
    const tailTuft = makeMesh('baboon_tail_tuft', tailTuftGeo, matDark);
    tailTuft.position.set(0, 0, 0);
    tailRes.tipBone.add(tailTuft);
    tailTuftGeo.dispose();

    const seatPt = torsoSpec.evalSurfaceAt(0.02 * S, 0, 0.025 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.52, 0.02 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', faceRes && faceRes.jawPivot ? faceRes.jawPivot : headOffset, [0, -0.02 * S, L.headLen * 0.52], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_baboon_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_baboon_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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