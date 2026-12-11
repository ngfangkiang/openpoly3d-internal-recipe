// Asset: warhorse | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Armored Medieval Warhorse (Quadruped Mount · Hybrid Skinned · 3-Tier Barding & Heraldic Caparison)

export const meta = {
    id: 'warhorse',
    name: 'Armored Warhorse',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.22,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['warhorse', 'mount', 'horse', 'destrier', 'knight', 'medieval', 'fantasy', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_destrier', options: ['iron_destrier', 'royal_charger', 'obsidian_dread'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.54, min: 1.36, max: 1.72, step: 0.06 },
        crestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.4, step: 0.1 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Iron Destrier',
            values: { colorway: 'iron_destrier', accentColor: '', bodyLength: 1.54, crestScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Unarmored Courser',
            values: { colorway: 'iron_destrier', accentColor: '', bodyLength: 1.36, crestScale: 0.7, armorTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Tournament Warhorse',
            values: { colorway: 'royal_charger', accentColor: '', bodyLength: 1.72, crestScale: 1.4, armorTier: 3, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Obsidian Dread Steed',
            values: { colorway: 'obsidian_dread', accentColor: '#00E5FF', bodyLength: 1.56, crestScale: 1.1, armorTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Outrider Mount',
            values: { colorway: 'royal_charger', accentColor: '#FF9E2C', bodyLength: 1.48, crestScale: 0.9, armorTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['knight_paladin', 'jousting_lance', 'medieval_stable', 'tournament_banner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset,
        mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, blendSeamNormals, evalCreatureHeadPoint,
        makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeConformedLimbCuff, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeSmoothBlob, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_destrier', 'royal_charger', 'obsidian_dread'], 'iron_destrier');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.36, 1.72, 1.54);
    const crestScale = clamp(options.crestScale, 0.7, 1.4, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, crestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        iron_destrier: {
            coat: '#6B3E26', belly: '#8C5A3C', mane: '#231914', leather: '#5A3A22',
            steel: '#B8C4D0', brass: '#D4A24C', cloth: '#C93B4B', hoof: '#342D2A', gem: '#FF9E2C'
        },
        royal_charger: {
            coat: '#E6DFD2', belly: '#F4EFE4', mane: '#C2AD8D', leather: '#6E4726',
            steel: '#C4CFD9', brass: '#E2B34B', cloth: '#2F6FD6', hoof: '#4A433C', gem: '#FF9E2C'
        },
        obsidian_dread: {
            coat: '#2B303A', belly: '#404754', mane: '#181B22', leather: '#3B2820',
            steel: '#5A6370', brass: '#C89B4F', cloth: '#6E2B45', hoof: '#1F232B', gem: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_destrier;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.32 * S,
        chestRy: 0.36 * S,
        hipY: 0.90 * S,
        frontZ: bodyLength * 0.32 * S,
        rearZ: -bodyLength * 0.32 * S,
        saddleZ: 0.02 * S,
        headLen: 0.50 * S,
        headPitch: 0.84,
        neckH: 0.58 * S,
        neckFwd: 0.36 * S,
        stirrupDrop: 0.38 * S
    });

    const matCoat = makeMat('mat_warhorse_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matBelly = makeMat('mat_warhorse_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matMane = makeMat('mat_warhorse_mane', 'cloth_accent', {
        color: pal.mane, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCloth = makeMat('mat_warhorse_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_warhorse_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matSteel = makeMat('mat_warhorse_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_warhorse_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matHoof = makeMat('mat_warhorse_hoof', 'secondary_trim', {
        color: pal.hoof, roughness: 0.44, metalness: 0.05, microKind: 'horn_bone'
    });
    const matGem = makeMat('mat_warhorse_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matHeraldry = makeCanvasDecal('mat_warhorse_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth,
            primaryColor: pal.brass,
            accentColor: '#FFF6E5',
            transparentBg: true
        });
    }, { width: 256, height: 256, roughness: 0.65, metalness: 0.08, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_destrier;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_warhorse_coat) matByName.mat_warhorse_coat.color.set(p.coat);
        if (matByName.mat_warhorse_belly) matByName.mat_warhorse_belly.color.set(p.belly);
        if (matByName.mat_warhorse_mane) matByName.mat_warhorse_mane.color.set(p.mane);
        if (matByName.mat_warhorse_cloth) matByName.mat_warhorse_cloth.color.set(p.cloth);
        if (matByName.mat_warhorse_leather) matByName.mat_warhorse_leather.color.set(p.leather);
        if (matByName.mat_warhorse_steel) matByName.mat_warhorse_steel.color.set(p.steel);
        if (matByName.mat_warhorse_brass) matByName.mat_warhorse_brass.color.set(p.brass);
        if (matByName.mat_warhorse_hoof) matByName.mat_warhorse_hoof.color.set(p.hoof);
        if (matByName.mat_warhorse_gem) {
            matByName.mat_warhorse_gem.color.set(g);
            setDayEmissive(matByName.mat_warhorse_gem, g, 0.22);
            setNightEmissive(matByName.mat_warhorse_gem, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.86, 0.96, 0.045 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.04,
        sternalKeel: 0.14,
        bellyFlat: 0.05,
        muscleProfile: { pectoralBulge: 0.12, ribFluting: 0.06, flankTuck: 0.08, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('warhorse_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const bellyPatchGeo = makeCurvedPatch(sMid.rx * 1.15, L.len * 0.56, 0.016 * S, 1.45, 0.35, { segX: 6, segY: 3, oval: 0.82 });
    const bellyPatch = makeMesh('warhorse_belly_patch', bellyPatchGeo, matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.014 * S, L.saddleZ);
    bellyPatch.rotation.set(Math.PI * 0.5, 0, 0);
    bodyPivot.add(bellyPatch);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.72, scaleY: 1.18, scaleZ: 1.05, seed: side === 'l' ? 11 : 17 });
        const scapMesh = makeMesh(`warhorse_scapula_${side}`, scapGeo, matCoat);
        scapMesh.position.set(sgn * (sFront.rx * 0.78), sFront.cy - 0.02 * S, L.frontZ + 0.03 * S);
        bodyPivot.add(scapMesh);
        scapMesh.updateMatrixWorld(true);
        torsoMesh.updateMatrixWorld(true);
        blendSeamNormals(scapMesh, scapMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.09 * S);

        const haunchGeo = makeSmoothBlob(0.165 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.78, scaleY: 1.14, scaleZ: 1.18, seed: side === 'l' ? 23 : 29 });
        const haunchMesh = makeMesh(`warhorse_haunch_${side}`, haunchGeo, matCoat);
        haunchMesh.position.set(sgn * (sRear.rx * 0.74), sRear.cy + 0.01 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(haunchMesh);
        haunchMesh.updateMatrixWorld(true);
        blendSeamNormals(haunchMesh, haunchMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.10 * S);
    }

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: 0.22 * S,
        craniumH: 0.24 * S,
        snoutW: 0.118 * S,
        snoutH: 0.125 * S,
        snoutDrop: 0.036 * S,
        browRidge: 0.024 * S,
        cheekboneFlare: 0.02 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        name: 'warhorse_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.175 * S,
        rMid: 0.142 * S,
        rTip: 0.102 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    const maneSteps = [0.16, 0.32, 0.48, 0.64, 0.80];
    for (let i = 0; i < maneSteps.length; i++) {
        const u = maneSteps[i];
        const info = neckRes.evalNeckAt(u, 0.008 * S);
        const lockH = (0.095 + 0.035 * Math.sin(u * Math.PI)) * S * crestScale;
        const lockGeo = makeTaperedTube(
            [[0, -0.015 * S, 0], [0, lockH * 0.55, -0.035 * S], [0.014 * S * (i % 2 === 0 ? 1 : -1), lockH, -0.085 * S]],
            [0.038 * S, 0.032 * S, 0.012 * S],
            6, 6, { profile: 'ribbon', aspect: 1.5, normalHint: [0, 0, -1] }
        );
        const lockMesh = makeMesh(`warhorse_mane_lock_${i + 1}`, lockGeo, matMane);
        lockMesh.position.set(...info.localPos);
        lockMesh.rotation.set(-0.22, (rand() - 0.5) * 0.10, (rand() - 0.5) * 0.08);
        info.bone.add(lockMesh);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-42, 42], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('warhorse_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);
    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, trim: matMane, nostril: matMane
    }, {
        faceHost: headOffset,
        archetypeRole: 'equine_horse',
        pupilShape: 'horizontal',
        hasArticulatedJaw: false
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.14, sgn * 48, 0.002 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_twitch', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 22], z: [-15, 15] }
        });
        const earOff = makeOffsetGroup(earPivot, `ear_${side}_offset`, {
            rot: [-L.headPitch * 0.78, sgn * 0.18, -sgn * 0.14],
            pos: [0, 0, 0]
        });
        const earGeo = makeLatheProfile(
            [[0, 0], [0.024 * S, 0.015 * S], [0.028 * S, 0.062 * S], [0.016 * S, 0.118 * S], [0, 0.142 * S]],
            8, [0.78, 1.0, 0.56]
        );
        const earMesh = makeMesh(`warhorse_ear_${side}`, earGeo, matCoat);
        earMesh.position.set(0, -0.012 * S, 0);
        earOff.add(earMesh);
    }

    const forelockPt = evalCreatureHeadPoint(headSpec, 0.20, 0, 0.008 * S);
    const forelockGeo = makeTaperedTube(
        [[0, 0, 0], [0, 0.022 * S, 0.055 * S], [0.012 * S, -0.010 * S, 0.115 * S]],
        [0.030 * S, 0.024 * S, 0.008 * S],
        6, 6, { profile: 'ribbon', aspect: 1.4 }
    );
    const forelockMesh = makeMesh('warhorse_forelock', forelockGeo, matMane);
    forelockMesh.position.set(...forelockPt);
    headOffset.add(forelockMesh);

    if (armorTier >= 1) {
        const noseRingPts = [];
        for (let i = 0; i <= 12; i++) {
            const ang = (i / 12) * 360 - 180;
            noseRingPts.push(evalCreatureHeadPoint(headSpec, 0.72, ang, 0.008 * S));
        }
        headOffset.add(makeMesh('warhorse_bridle_noseband', makeTaperedTube(noseRingPts, 0.009 * S, 16, 6, { profile: 'strap', closed: true }), matLeather));
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cheekPts = [
                evalCreatureHeadPoint(headSpec, 0.16, sgn * 62, 0.009 * S),
                evalCreatureHeadPoint(headSpec, 0.44, sgn * 76, 0.009 * S),
                evalCreatureHeadPoint(headSpec, 0.72, sgn * 84, 0.009 * S)
            ];
            headOffset.add(makeMesh(`warhorse_bridle_cheek_${side}`, makeTaperedTube(cheekPts, 0.008 * S, 8, 6, { profile: 'strap' }), matLeather));
            const bitPt = evalCreatureHeadPoint(headSpec, 0.74, sgn * 92, 0.015 * S);
            const bitRingGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 12);
            const bitRing = makeMesh(`warhorse_bit_ring_${side}`, bitRingGeo, matBrass);
            bitRing.position.set(...bitPt);
            bitRing.rotation.y = Math.PI * 0.5;
            headOffset.add(bitRing);
        }
    }

    const chamfronClear = 0.013 * S;
    const chamfronThick = 0.012 * S;
    const chamfronCrest = 0.020 * S * crestScale;
    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.16, tEnd: 0.86,
            clearance: chamfronClear,
            thickness: chamfronThick,
            spanAngleDeg: 74,
            crestHeight: chamfronCrest
        });
        headOffset.add(markNamedPart(makeMesh('warhorse_chamfron', chamfronGeo, matSteel)));

        const browGemPt = evalCreatureHeadPoint(headSpec, 0.34, 0, chamfronClear + chamfronThick + chamfronCrest + 0.006 * S);
        const bezelGeo = makeLatheProfile([[0, 0], [0.028 * S, 0.004 * S], [0.026 * S, 0.014 * S], [0, 0.014 * S]], 10);
        const bezelMesh = makeMesh('warhorse_brow_bezel', bezelGeo, matBrass);
        bezelMesh.position.set(...browGemPt);
        headOffset.add(bezelMesh);

        const browGemMesh = makeMesh('warhorse_brow_gem', makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleY: 0.72 }), matGem);
        browGemMesh.position.set(browGemPt[0], browGemPt[1] + 0.010 * S, browGemPt[2] + 0.004 * S);
        headOffset.add(browGemMesh);
    } else {
        const browGemPt = evalCreatureHeadPoint(headSpec, 0.34, 0, 0.010 * S);
        const browGemMesh = makeMesh('warhorse_brow_gem', makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleY: 0.65 }), matGem);
        browGemMesh.position.set(...browGemPt);
        headOffset.add(browGemMesh);
    }

    if (armorTier >= 3) {
        const pollPt = evalCreatureHeadPoint(headSpec, 0.14, 0, 0.028 * S);
        const plumeSocket = makeMesh('warhorse_plume_socket', makeLatheProfile([[0, 0], [0.024 * S, 0.012 * S], [0.028 * S, 0.056 * S], [0, 0.062 * S]], 8), matBrass);
        plumeSocket.position.set(...pollPt);
        plumeSocket.rotation.x = -L.headPitch * 0.75;
        headOffset.add(plumeSocket);

        const plumeLen = 0.24 * S * crestScale;
        const plumeGeo = makeTaperedTube(
            [[0, 0.05 * S, 0], [0, plumeLen * 0.65, -0.05 * S], [0, plumeLen * 0.85, -0.18 * S], [0, plumeLen * 0.45, -0.26 * S]],
            [0.022 * S, 0.046 * S, 0.042 * S, 0.012 * S],
            10, 8, { profile: 'ribbon', aspect: 1.4 }
        );
        const plumeMesh = makeMesh('warhorse_crest_plume', plumeGeo, matCloth);
        plumeSocket.add(plumeMesh);
    }

    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -20;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? -10 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.06 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.118 : 0.132) * S,
                rJoint: 0.074 * S,
                rEnd: 0.056 * S,
                chubbyFlare: 0.20,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.72), originY, zPos],
                restAngleXDeg: restX,
                lowerBendXDeg: lowerX,
                ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', { primary: matCoat, claw: matHoof }, { scale: S });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);

            const fetlockGeo = makeLatheProfile(
                [[0, 0], [0.064 * S, 0.015 * S], [0.072 * S, 0.048 * S], [0.052 * S, 0.088 * S], [0, 0.092 * S]],
                8, [0.95, 1.0, 1.15]
            );
            const fetlock = makeMesh(`warhorse_fetlock_${prefix}${side}`, fetlockGeo, matMane);
            fetlock.position.set(leg.footLocalPos[0], leg.footLocalPos[1] + 0.032 * S, leg.footLocalPos[2] - 0.008 * S);
            fetlock.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(fetlock);

            if (armorTier >= 2) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower',
                    yStartFrac: 0.16,
                    yEndFrac: 0.84,
                    clearance: 0.012 * S,
                    flareTop: 0.008 * S,
                    flareBot: 0.006 * S,
                    radialSeg: 10
                });
                const greave = makeMesh(`warhorse_greave_${prefix}${side}`, greaveGeo, matSteel);
                leg.lowerAttachFrame.add(greave);

                const kneeCap = makeMesh(`warhorse_kneecap_${prefix}${side}`, makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.05, scaleY: 0.92, scaleZ: 0.85 }), matBrass);
                kneeCap.position.set(0, -0.02 * S, 0.058 * S);
                leg.lowerAttachFrame.add(kneeCap);
            }
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matMane, {
        scale: S,
        style: 'terrestrial',
        name: 'warhorse_tail',
        points: [
            [0, 0, 0],
            [0, -0.14 * S, -0.18 * S],
            [0, -0.44 * S, -0.24 * S],
            [0, -0.68 * S, -0.20 * S]
        ],
        radii: [0.054 * S, 0.082 * S, 0.068 * S, 0.022 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    if (armorTier >= 1) {
        const tailClasp = makeMesh('warhorse_tail_clasp', new THREE.TorusGeometry(0.058 * S, 0.011 * S, 6, 12), matBrass);
        tailClasp.position.set(0, -0.06 * S, -0.08 * S);
        tailClasp.rotation.x = 0.62;
        tailRes.bones[0].add(tailClasp);
    }

    if (armorTier >= 1) {
        const blanketGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.28 * S, L.saddleZ + 0.26 * S, {
            thickness: 0.018 * S, clearance: 0.006 * S, spanAngleDeg: 118
        });
        bodyPivot.add(markNamedPart(makeMesh('warhorse_saddle_blanket', blanketGeo, matCloth)));

        const saddleGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.21 * S, L.saddleZ + 0.20 * S, {
            thickness: 0.020 * S, clearance: 0.026 * S, spanAngleDeg: 92
        });
        bodyPivot.add(markNamedPart(makeMesh('warhorse_saddle_seat', saddleGeo, matLeather)));

        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.20 * S, 0, 0.036 * S);
        const pommel = makeMesh('warhorse_saddle_pommel', makeRoundedBox(0.24 * S, 0.14 * S, 0.065 * S, 0.022 * S, 2, 2.4), matLeather);
        pommel.position.set(pommelPt[0], pommelPt[1] + 0.045 * S, pommelPt[2]);
        pommel.rotation.x = 0.22;
        bodyPivot.add(pommel);

        const pommelTrim = makeMesh('warhorse_pommel_trim', makeRoundedBox(0.252 * S, 0.034 * S, 0.072 * S, 0.010 * S, 1, 2.5), matBrass);
        pommelTrim.position.set(pommelPt[0], pommelPt[1] + 0.095 * S, pommelPt[2] + 0.012 * S);
        pommelTrim.rotation.x = 0.22;
        bodyPivot.add(pommelTrim);

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.21 * S, 0, 0.036 * S);
        const cantle = makeMesh('warhorse_saddle_cantle', makeRoundedBox(0.26 * S, 0.15 * S, 0.065 * S, 0.024 * S, 2, 2.4), matLeather);
        cantle.position.set(cantlePt[0], cantlePt[1] + 0.052 * S, cantlePt[2]);
        cantle.rotation.x = -0.26;
        bodyPivot.add(cantle);

        const girthPts = [];
        for (let i = 0; i <= 14; i++) {
            const ang = (i / 14) * Math.PI * 2;
            girthPts.push(torsoSpec.evalSurfaceAt(L.saddleZ + 0.04 * S, ang, 0.012 * S));
        }
        bodyPivot.add(makeMesh('warhorse_girth_strap', makeTaperedTube(girthPts, 0.016 * S, 20, 6, { profile: 'strap', closed: true }), matLeather));

        buildSaddleBedroll('warhorse_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.28 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const bagFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.24 * S, Math.PI * 0.44, 0.034 * S);
        const bagGroup = makeGroup('warhorse_saddlebag_l');
        bagGroup.position.set(...bagFrame.pos);
        bagGroup.rotation.set(0, 0.08, -0.32);
        const bagBody = makeMesh('warhorse_bag_body_l', makeRoundedBox(0.10 * S, 0.20 * S, 0.22 * S, 0.026 * S, 2, 2.4), matLeather);
        const bagFlap = makeMesh('warhorse_bag_flap_l', makeRoundedBox(0.112 * S, 0.095 * S, 0.228 * S, 0.020 * S, 2, 2.4), matLeather);
        bagFlap.position.set(0.008 * S, 0.052 * S, 0);
        const bagClasp = makeMesh('warhorse_bag_clasp_l', makeRoundedBox(0.024 * S, 0.042 * S, 0.036 * S, 0.006 * S, 1, 2.4), matBrass);
        bagClasp.position.set(0.062 * S, 0.002 * S, 0);
        bagGroup.add(bagBody, bagFlap, bagClasp);
        bodyPivot.add(bagGroup);
    }

    if (armorTier >= 2) {
        const chestPt = torsoSpec.evalSurfaceAt(L.halfL * 0.80, 0, 0.012 * S);
        const peytralGroup = makeGroup('warhorse_peytral');
        peytralGroup.position.set(0, sFront.cy - 0.01 * S, L.halfL * 0.82);
        const peytralGeo = makeCurvedPatch(sFront.rx * 2.15, sFront.ry * 1.25, 0.022 * S, 1.55, 0.55, { segX: 8, segY: 5, oval: 0.88 });
        const peytralMesh = markNamedPart(makeMesh('warhorse_peytral_plate', peytralGeo, matSteel));
        peytralGroup.add(peytralMesh);

        const chestBoss = makeMesh('warhorse_peytral_boss', makeLatheProfile([[0, 0], [0.068 * S, 0.010 * S], [0.052 * S, 0.032 * S], [0, 0.038 * S]], 10), matBrass);
        chestBoss.rotation.x = Math.PI * 0.5;
        chestBoss.position.set(0, 0.01 * S, 0.018 * S);
        peytralGroup.add(chestBoss);

        const chestGem = makeMesh('warhorse_peytral_gem', makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleZ: 0.65 }), matGem);
        chestGem.position.set(0, 0.01 * S, 0.050 * S);
        peytralGroup.add(chestGem);
        bodyPivot.add(peytralGroup);

        const crinetSteps = [0.22, 0.42, 0.62, 0.80];
        for (let i = 0; i < crinetSteps.length; i++) {
            const info = neckRes.evalNeckAt(crinetSteps[i], 0.012 * S);
            const lameW = (0.21 - i * 0.016) * S;
            const lameGeo = makeCurvedPatch(lameW, 0.095 * S, 0.014 * S, 2.2, 0.4, { segX: 6, segY: 3, oval: 0.9 });
            const lameMesh = makeMesh(`warhorse_crinet_lame_${i + 1}`, lameGeo, matSteel);
            lameMesh.position.set(...info.localPos);
            lameMesh.rotation.set(-0.62, 0, 0);
            info.bone.add(lameMesh);

            const lameTrim = makeMesh(`warhorse_crinet_trim_${i + 1}`, makeRoundedBox(lameW * 0.82, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.4), matBrass);
            lameTrim.position.set(0, -0.036 * S, 0.010 * S);
            lameMesh.add(lameTrim);
        }

        const crupperGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.78, -L.halfL * 0.26, {
            thickness: 0.016 * S, clearance: 0.016 * S, spanAngleDeg: 112
        });
        bodyPivot.add(markNamedPart(makeMesh('warhorse_crupper_armor', crupperGeo, matSteel)));

        const crupperRidgePt = torsoSpec.evalSurfaceAt(-L.halfL * 0.54, 0, 0.038 * S);
        const crupperTrim = makeMesh('warhorse_crupper_trim', makeRoundedBox(0.044 * S, 0.026 * S, L.halfL * 0.46, 0.008 * S, 1, 2.4), matBrass);
        crupperTrim.position.set(crupperRidgePt[0], crupperRidgePt[1], crupperRidgePt[2]);
        crupperTrim.rotation.x = 0.14;
        bodyPivot.add(crupperTrim);

        if (chestPt) {
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const strapPts = [
                    [sgn * (sFront.rx * 0.94), sFront.cy + 0.04 * S, L.halfL * 0.72],
                    torsoSpec.evalSurfaceAt(L.frontZ, sgn * Math.PI * 0.46, 0.022 * S),
                    torsoSpec.evalSurfaceAt(L.saddleZ + 0.12 * S, sgn * Math.PI * 0.40, 0.024 * S)
                ];
                bodyPivot.add(makeMesh(`warhorse_peytral_strap_${side}`, makeTaperedTube(strapPts, 0.014 * S, 10, 6, { profile: 'strap' }), matLeather));
            }
        }
    }

    if (armorTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const skirtFrame = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.42, sgn * Math.PI * 0.54, 0.034 * S);
            const skirtGeo = makeCurvedPatch(0.46 * S, 0.36 * S, 0.016 * S, 0.65, 0.35, { segX: 6, segY: 4, oval: 0.92 });
            const skirtMesh = makeMesh(`warhorse_caparison_${side}`, skirtGeo, matCloth);
            skirtMesh.position.set(skirtFrame.pos[0], skirtFrame.pos[1] - 0.12 * S, skirtFrame.pos[2]);
            skirtMesh.rotation.set(0, sgn * Math.PI * 0.5, 0);
            bodyPivot.add(skirtMesh);

            const hemTrim = makeMesh(`warhorse_caparison_trim_${side}`, makeRoundedBox(0.44 * S, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.4), matBrass);
            hemTrim.position.set(0, -0.165 * S, 0.010 * S);
            skirtMesh.add(hemTrim);

            mountSurfaceDecal(`warhorse_heraldry_${side}`, skirtMesh, matHeraldry, [0.22 * S, 0.22 * S], {
                face: '+z',
                surfaceOffset: 0.006 * S,
                conformToSurface: 'auto',
                parent: skirtMesh
            });
        }
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, armorTier >= 1 ? 0.052 * S : 0.028 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.032 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.06 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const leatherStrap = makeMesh(`warhorse_stirrup_strap_${side}`, makeRoundedBox(0.020 * S, L.stirrupDrop * 0.78, 0.034 * S, 0.006 * S, 1, 2.4), matLeather);
        leatherStrap.position.set(0, -L.stirrupDrop * 0.39, 0);
        stPivot.add(leatherStrap);

        const buckle = makeMesh(`warhorse_stirrup_buckle_${side}`, makeRoundedBox(0.028 * S, 0.036 * S, 0.042 * S, 0.006 * S, 1, 2.4), matBrass);
        buckle.position.set(0, -L.stirrupDrop * 0.14, 0);
        stPivot.add(buckle);

        const ironArch = makeMesh(`warhorse_stirrup_iron_${side}`, new THREE.TorusGeometry(0.052 * S, 0.011 * S, 6, 12), matSteel);
        ironArch.position.set(0, -L.stirrupDrop * 0.88, 0);
        ironArch.rotation.y = Math.PI * 0.5;
        stPivot.add(ironArch);

        const tread = makeMesh(`warhorse_stirrup_tread_${side}`, makeRoundedBox(0.028 * S, 0.014 * S, 0.095 * S, 0.004 * S, 1, 2.4), matSteel);
        tread.position.set(0, -L.stirrupDrop, 0);
        stPivot.add(tread);

        addSocket(`stirrup_${side}`, stPivot, [0, -L.stirrupDrop, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.078 * S, -0.04 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['reins_anchor'] });
    }

    const bagSocketFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.24 * S, Math.PI * 0.44, 0.06 * S);
    addSocket('saddlebag_l', bodyPivot, bagSocketFrame.pos, [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('head_top', headOffset, [0, 0.15 * S, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.06 * S, L.headLen * 0.86], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_warhorse_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(neckRes.neckPivot, { name: 'col_warhorse_neck', type: 'capsule', parentNode: neckRes.neckPivot, layer: 'creature', axis: 'y' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number(L.stirrupDrop.toFixed(4))
        }
    });
}