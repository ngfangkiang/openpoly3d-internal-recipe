// Asset: hellhound | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02b_quadruped_mount) | Rig: quadruped_creature
// 3-Zone Muscular Predator Torso, Articulated Jaw, Swept Demon Horns, Magma Fissures & Tiered Iron Barding

export const meta = {
    id: 'hellhound',
    name: 'Infernal Hellhound',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hostile_creature', 'rideable_mount', 'equippable_sockets'],
    sceneTags: ['hellhound', 'demon', 'hound', 'wolf', 'fire', 'lava', 'fantasy', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ashen_magma', options: ['ashen_magma', 'crimson_brimstone', 'abyssal_soulfire'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.22, min: 1.08, max: 1.38, step: 0.06 },
        hornScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.6, max: 1.45, step: 0.15 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Infernal Hellhound', values: { colorway: 'ashen_magma', accentColor: '', bodyLength: 1.22, hornScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Feral Ember Pup', values: { colorway: 'ashen_magma', accentColor: '', bodyLength: 1.08, hornScale: 0.6, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Alpha Brimstone Hound', values: { colorway: 'crimson_brimstone', accentColor: '', bodyLength: 1.38, hornScale: 1.45, armorTier: 3, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Soulfire Stalker', values: { colorway: 'abyssal_soulfire', accentColor: '#00E5FF', bodyLength: 1.26, hornScale: 1.15, armorTier: 2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Unchained Hound', values: { colorway: 'crimson_brimstone', accentColor: '#FF9E2C', bodyLength: 1.16, hornScale: 1.3, armorTier: 1, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['cerberus_alpha', 'infernal_warhorse', 'obsidian_lava_altar', 'brimstone_hellblade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedHeadArmor, makeConformedLimbCuff,
        makeSkinnedLimb, makeSculptedPawOrHoof, makeCurvedPatch, makeTaperedTube,
        makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        blendSeamNormals, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ashen_magma', 'crimson_brimstone', 'abyssal_soulfire'], 'ashen_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.08, 1.38, 1.22);
    const hornScale = clamp(options.hornScale, 0.6, 1.45, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        ashen_magma: { hide: '#2B262B', belly: '#483E45', bone: '#D9CEB8', iron: '#3A414A', brass: '#C9963B', ember: '#FF4D1A' },
        crimson_brimstone: { hide: '#4A1C24', belly: '#6C3B40', bone: '#E2D7C0', iron: '#343942', brass: '#D4A24C', ember: '#FF9E2C' },
        abyssal_soulfire: { hide: '#22283A', belly: '#3B465F', bone: '#DCE3EC', iron: '#5B6778', brass: '#A8B5C4', ember: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ashen_magma;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.25 * S,
        chestRy: 0.27 * S,
        hipY: 0.68 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.0 * S,
        headLen: 0.38 * S,
        craniumW: 0.20 * S,
        craniumH: 0.19 * S,
        neckH: 0.27 * S,
        neckFwd: 0.28 * S,
        hornLen: 0.30 * S * hornScale,
        spikeScale: hornScale
    });

    const matHide = makeMat('mat_hound_hide', 'organic_skin', {
        color: pal.hide, roughness: 0.78, metalness: 0.04, microKind: 'hide_wrinkle', weathering: 'subtle'
    });
    const matBelly = makeMat('mat_hound_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.86, metalness: 0.02, microKind: 'scales'
    });
    const matBone = makeMat('mat_hound_bone', 'stone_mineral', {
        color: pal.bone, roughness: 0.62, metalness: 0.04, microKind: 'horn_bone'
    });
    const matIron = makeMat('mat_hound_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_hound_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_hound_leather', 'cloth_accent', {
        color: '#3A231B', roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matGum = makeMat('mat_hound_gum', 'organic_skin', {
        color: '#3A181D', roughness: 0.44, metalness: 0.02
    });
    const matMagma = makeMat('mat_hound_magma', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.10,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.42,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_hound_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#1E2026';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = emberHex;
        ctx.lineWidth = w * 0.05;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx + r * 0.42, cy + r * 0.24);
        ctx.lineTo(cx - r * 0.42, cy + r * 0.24);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.34);
        ctx.lineTo(cx, cy + r * 0.54);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.15 : 0.30,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.30,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ashen_magma;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_hound_hide) matByName.mat_hound_hide.color.set(p.hide);
        if (matByName.mat_hound_belly) matByName.mat_hound_belly.color.set(p.belly);
        if (matByName.mat_hound_bone) matByName.mat_hound_bone.color.set(p.bone);
        if (matByName.mat_hound_iron) matByName.mat_hound_iron.color.set(p.iron);
        if (matByName.mat_hound_brass) matByName.mat_hound_brass.color.set(p.brass);
        if (matByName.mat_hound_magma) {
            matByName.mat_hound_magma.color.set(eHex);
            setDayEmissive(matByName.mat_hound_magma, eHex, 0.42);
            setNightEmissive(matByName.mat_hound_magma, eHex, 1.55);
        }
        if (matByName.mat_hound_rune_decal) {
            setDayEmissive(matByName.mat_hound_rune_decal, eHex, 0.30);
            setNightEmissive(matByName.mat_hound_rune_decal, eHex, 1.15);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.72, 0.84, 0.045 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.16, bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.08, flankTuck: 0.12, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('hound_torso', torsoSpec.makeTorsoGeo(), matHide));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    for (let i = 0; i < 4; i++) {
        const zScute = L.halfL * (0.58 - i * 0.38);
        const sl = torsoSpec.evalAtZ(zScute);
        const scGeo = makeCurvedPatch(sl.rx * 1.18, 0.17 * S, 0.016 * S, 1.55 / S, 0.25 / S, { segX: 6, segY: 3, oval: 0.35 });
        const scMesh = makeMesh(`hound_belly_scute_${i}`, scGeo, matBelly);
        scMesh.position.set(0, sl.botY + 0.012 * S, zScute);
        scMesh.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scMesh);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.72, scaleY: 1.15, scaleZ: 1.18, seed: side === 'l' ? 11 : 17 });
        const scap = makeMesh(`hound_scapula_${side}`, scapGeo, matHide);
        scap.position.set(sgn * (sFront.rx * 0.74), sFront.cy + 0.045 * S, L.frontZ - 0.02 * S);
        bodyPivot.add(scap);
        blendSeamNormals(scap, null, torsoMesh, null, 0.05 * S);

        const haunchGeo = makeSmoothBlob(0.12 * S, { wSeg: 10, hSeg: 8, amp: 0.07, scaleX: 0.76, scaleY: 1.18, scaleZ: 1.24, seed: side === 'l' ? 23 : 29 });
        const haunch = makeMesh(`hound_haunch_${side}`, haunchGeo, matHide);
        haunch.position.set(sgn * (sRear.rx * 0.70), sRear.cy + 0.02 * S, L.rearZ + 0.02 * S);
        bodyPivot.add(haunch);
        blendSeamNormals(haunch, null, torsoMesh, null, 0.05 * S);

        for (let v = 0; v < 3; v++) {
            const zV = L.halfL * (0.44 - v * 0.34);
            const angV = sgn * (Math.PI * (0.36 + v * 0.06));
            const fr = torsoSpec.evalSurfaceFrameAt(zV, angV, -0.004 * S);
            const veinPts = [
                [0, 0.055 * S, 0.045 * S],
                [0, 0.005 * S, 0],
                [0, -0.055 * S, -0.038 * S]
            ];
            const veinGeo = makeTaperedTube(veinPts, [0.006 * S, 0.011 * S, 0.005 * S], 6, 5, { profile: 'd_trim' });
            const veinMesh = makeMesh(`hound_magma_vein_${side}_${v}`, veinGeo, matMagma, false);
            veinMesh.position.set(...fr.pos);
            veinMesh.rotation.set(...fr.rotLongitudinal);
            veinMesh.rotation.z += sgn * (0.22 + v * 0.08);
            bodyPivot.add(veinMesh);
        }
    }

    const dorsalZs = [L.halfL * 0.62, L.halfL * 0.38, -L.halfL * 0.36, -L.halfL * 0.58];
    for (let i = 0; i < dorsalZs.length; i++) {
        const zSp = dorsalZs[i];
        const pt = torsoSpec.evalSurfaceAt(zSp, 0, -0.012 * S);
        const hSp = (i < 2 ? 0.115 : 0.088) * S * L.spikeScale;
        const rSp = (i < 2 ? 0.026 : 0.020) * S;
        const spPts = [[0, 0, 0], [0, hSp * 0.55, -hSp * 0.28], [0, hSp, -hSp * 0.72]];
        const spGeo = makeFaceted(makeTaperedTube(spPts, [rSp, rSp * 0.62, 0.004 * S], 5, 5));
        bakeConvexEdgeHighlight(spGeo, 0.12);
        const spMesh = makeMesh(`hound_dorsal_spine_${i}`, spGeo, matBone);
        spMesh.position.set(...pt);
        spMesh.rotation.y = (rand() - 0.5) * 0.08;
        bodyPivot.add(spMesh);
    }

    const headSpec = {
        headProfile: 'canine_fox', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: 0.112 * S, snoutH: 0.102 * S, snoutDrop: 0.018 * S,
        browRidge: 0.14, cheekboneFlare: 0.16
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S, name: 'hound_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: Math.max(0.145 * S, L.chestRy * 0.54), rMid: 0.122 * S, rTip: 0.095 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    for (let i = 0; i < 3; i++) {
        const uN = 0.22 + i * 0.22;
        const nInfo = neckRes.evalNeckAt(uN, -0.01 * S);
        const hN = (0.095 - i * 0.012) * S * L.spikeScale;
        const spGeo = makeFaceted(makeTaperedTube([[0, 0, 0], [0, hN * 0.6, -hN * 0.35], [0, hN, -hN * 0.78]], [0.022 * S, 0.013 * S, 0.004 * S], 5, 5));
        const sp = makeMesh(`hound_neck_spine_${i}`, spGeo, matBone);
        sp.position.set(...nInfo.localPos);
        nInfo.bone.add(sp);
    }

    for (let i = 0; i < 2; i++) {
        const uT = 0.28 + i * 0.28;
        const tInfo = neckRes.evalNeckSurfaceAt(uT, Math.PI, -0.008 * S);
        const thGeo = makeRoundedBox(0.085 * S, 0.042 * S, 0.024 * S, 0.008 * S, 1, 2.3);
        const th = makeMesh(`hound_throat_plate_${i}`, thGeo, matBelly);
        th.position.set(...tInfo.localPos);
        th.rotation.x = tInfo.rotX;
        tInfo.bone.add(th);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('hound_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    const facial = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matHide, primary: matHide, trim: matBelly, horn: matBone,
        nostril: matIron, trimDark: matIron, gum: matGum, teeth: matBone, tongue: matMagma
    }, {
        faceHost: headOffset, archetypeRole: 'canine_fox',
        irisColor: emberHex, pupilShape: 'slit', browFierceness: 0.92,
        hasArticulatedJaw: true, jawOpenRatio: 0.22, fangPairs: 2, attachCorrectives: true
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const isChipped = side === 'r';
        const hornRoot = evalCreatureHeadPoint(headSpec, 0.22, sgn * 36, -0.015 * S);
        const hL = L.hornLen * (isChipped ? 0.78 : 1.0);
        const hornPts = [
            [0, 0, 0],
            [sgn * hL * 0.26, hL * 0.42, -hL * 0.24],
            [sgn * hL * 0.46, hL * 0.64, -hL * 0.66],
            [sgn * hL * 0.34, hL * 0.86, -hL * 0.96]
        ];
        const hornRadii = [0.036 * S * hornScale, 0.026 * S * hornScale, 0.017 * S * hornScale, (isChipped ? 0.011 : 0.004) * S * hornScale];
        const hornGeo = makeFaceted(makeTaperedTube(hornPts, hornRadii, 8, 6));
        bakeConvexEdgeHighlight(hornGeo, 0.14);
        const hornMesh = markNamedPart(makeMesh(`hound_horn_${side}`, hornGeo, matBone));
        hornMesh.position.set(...hornRoot);
        headOffset.add(hornMesh);

        if (isChipped) {
            const crackGeo = makeLatheProfile([
                [0, -0.008 * S], [0.022 * S * hornScale, -0.008 * S],
                [0.024 * S * hornScale, 0.008 * S], [0, 0.008 * S]
            ], 8);
            const crackMesh = makeMesh('hound_horn_scar_r', crackGeo, matMagma, false);
            crackMesh.position.set(hornRoot[0] + sgn * hL * 0.36, hornRoot[1] + hL * 0.56, hornRoot[2] - hL * 0.50);
            crackMesh.rotation.set(0.65, 0, -sgn * 0.45);
            headOffset.add(crackMesh);
        }

        const earRoot = evalCreatureHeadPoint(headSpec, 0.16, sgn * 58, -0.012 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earRoot, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-30, 30] }
        }));
        const earH = 0.13 * S * (side === 'r' ? 0.92 : 1.0);
        const earGeo = makeCurvedPatch(0.068 * S, earH, 0.013 * S, 3.2 / S, 0.4 / S, { segX: 6, segY: 4, oval: 0.65 });
        const earMesh = makeMesh(`hound_ear_${side}`, earGeo, matHide);
        earMesh.position.set(sgn * 0.018 * S, earH * 0.45, -0.01 * S);
        earMesh.rotation.set(-0.26, sgn * 0.42, -sgn * 0.32);
        earPivot.add(earMesh);

        const innerEarGeo = makeCurvedPatch(0.044 * S, earH * 0.72, 0.006 * S, 2.8 / S, 0.3 / S, { segX: 5, segY: 3, oval: 0.65 });
        const innerEar = makeMesh(`hound_ear_inner_${side}`, innerEarGeo, matBelly);
        innerEar.position.set(sgn * 0.018 * S, earH * 0.42, -0.002 * S);
        innerEar.rotation.copy(earMesh.rotation);
        earPivot.add(innerEar);
    }

    if (armorTier >= 3) {
        const chamfronClear = 0.012 * S;
        const chamfronThick = 0.016 * S;
        const chamfronCrest = 0.016 * S;
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.14, tEnd: 0.80, clearance: chamfronClear,
            spanAngleDeg: 72, thickness: chamfronThick, crestHeight: chamfronCrest
        });
        headOffset.add(markNamedPart(makeMesh('hound_chamfron', chamfronGeo, matIron)));

        const browPt = evalCreatureHeadPoint(headSpec, 0.36, 0, chamfronClear + chamfronThick + chamfronCrest + 0.006 * S);
        const gemGeo = makeFaceted(makeSmoothBlob(0.022 * S, { wSeg: 6, hSeg: 5, scaleX: 0.75, scaleY: 1.25, scaleZ: 0.65, seed: 7 }));
        const browGem = makeMesh('hound_brow_ember', gemGeo, matMagma, false);
        browGem.position.set(...browPt);
        headOffset.add(browGem);
    }

    const deg = Math.PI / 180;
    let frontLegLenMetric = 0;
    let rearLegLenMetric = 0;
    let hockHeightMetric = 0;
    let rightFrontLegRef = null;
    let leftFrontLegRef = null;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -20;
        const lowerX = isFront ? -15 : 40;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.35 + Math.cos(a3) * 0.23;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const footClearY = 0.055 * S;
        const totalDrop = (L.hipY + originY - footClearY) / Math.max(0.6, cosSum);

        if (isFront) frontLegLenMetric = totalDrop;
        else {
            rearLegLenMetric = totalDrop;
            hockHeightMetric = footClearY + totalDrop * 0.23 * Math.cos(a3);
        }

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matHide, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.35,
                tarsusLen: totalDrop * 0.23,
                rTop: (isFront ? 0.094 : 0.106) * S,
                rJoint: 0.060 * S,
                rEnd: 0.042 * S,
                chubbyFlare: 0.18,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.74), originY, zPos],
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

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'canine_paw', {
                primary: matHide, claw: matBone, pad: matBelly
            }, { scale: S * 0.90 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (isFront && side === 'r') rightFrontLegRef = leg;
            if (isFront && side === 'l') leftFrontLegRef = leg;
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S, style: 'terrestrial', name: 'hound_tail',
        points: [
            [0, 0, 0],
            [0, -0.05 * S, -0.22 * S],
            [0, 0.06 * S, -0.44 * S],
            [0, 0.18 * S, -0.60 * S]
        ],
        radii: [0.044 * S, 0.036 * S, 0.025 * S, 0.015 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-28, 32], y: [-38, 38] }
        });
    }

    const spadeGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.036 * S, 0.038 * S], [0.024 * S, 0.088 * S], [0, 0.145 * S]
    ], 6, [0.55, 1.0, 1.0]));
    bakeConvexEdgeHighlight(spadeGeo, 0.14);
    const spadeMesh = makeMesh('hound_tail_spade', spadeGeo, matBone);
    spadeMesh.position.set(0, 0, 0);
    spadeMesh.rotation.x = -Math.PI * 0.42;
    tailRes.tipBone.add(spadeMesh);

    const tailEmberGeo = makeFaceted(makeSmoothBlob(0.022 * S, { wSeg: 6, hSeg: 5, scaleX: 0.65, scaleY: 1.5, scaleZ: 0.65, seed: 41 }));
    const tailEmber = makeMesh('hound_tail_ember', tailEmberGeo, matMagma, false);
    tailEmber.position.set(0, 0.042 * S, -0.012 * S);
    spadeMesh.add(tailEmber);

    if (armorTier >= 1) {
        const collarInfo = neckRes.evalNeckAt(0.24, 0);
        const rCollar = collarInfo.radius + 0.024 * S;
        const collarPts = [];
        const cSegs = 12;
        for (let i = 0; i < cSegs; i++) {
            const ang = (i / cSegs) * Math.PI * 2;
            collarPts.push([Math.sin(ang) * rCollar, Math.cos(ang) * rCollar * 1.04, 0]);
        }
        const collarGrp = makeGroup('hound_collar_group');
        collarGrp.position.set(...collarInfo.localPos);
        collarGrp.rotation.x = -0.52;
        collarInfo.bone.add(collarGrp);

        const collarBandGeo = makeTaperedTube(collarPts, 0.026 * S, 20, 8, { closed: true, profile: 'strap', aspect: 1.45 });
        const collarBand = markNamedPart(makeMesh('hound_iron_collar', collarBandGeo, matIron));
        collarGrp.add(collarBand);

        const spikeAngles = [-1.15, -0.58, 0, 0.58, 1.15];
        for (let i = 0; i < spikeAngles.length; i++) {
            const a = spikeAngles[i];
            const spGeo = makeFaceted(makeLatheProfile([
                [0, 0], [0.018 * S, 0], [0.011 * S, 0.028 * S], [0, 0.058 * S]
            ], 6));
            const sp = makeMesh(`hound_collar_spike_${i}`, spGeo, matBrass);
            sp.position.set(Math.sin(a) * (rCollar + 0.010 * S), Math.cos(a) * (rCollar * 1.04 + 0.010 * S), 0);
            sp.rotation.z = -a;
            collarGrp.add(sp);
        }

        const rMedallion = 0.048 * S;
        const medGeo = makeLatheProfile([
            [0, -0.012 * S], [rMedallion, -0.012 * S],
            [rMedallion * 1.04, 0], [rMedallion * 0.94, 0.014 * S], [0, 0.014 * S]
        ], 14);
        const medMesh = markNamedPart(makeMesh('hound_collar_medallion', medGeo, matBrass));
        medMesh.position.set(0, -(rCollar * 1.04 + 0.018 * S), 0.032 * S);
        medMesh.rotation.x = Math.PI * 0.5 + 0.42;
        collarGrp.add(medMesh);

        mountSurfaceDecal('hound_collar_rune', medMesh, matRuneDecal, [rMedallion * 1.65, rMedallion * 1.65], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        for (let k = 0; k < 3; k++) {
            const linkGeo = makeRoundedBox(0.032 * S, 0.056 * S, 0.014 * S, 0.006 * S, 1, 2.4);
            const link = makeMesh(`hound_collar_chain_${k}`, linkGeo, matIron);
            link.position.set(0.012 * S * k, -(rCollar * 1.04 + 0.068 * S + k * 0.044 * S), 0.048 * S - k * 0.010 * S);
            link.rotation.set(0.45 + k * 0.14, k % 2 === 0 ? 0.15 : Math.PI * 0.48, -0.18 * k);
            collarGrp.add(link);
        }
    }

    if (armorTier >= 2) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.03 * S, sgn * Math.PI * 0.34, 0.008 * S);
            const pauldronGeo = makeCurvedPatch(0.18 * S, 0.16 * S, 0.020 * S, 2.1 / S, 1.4 / S, { segX: 6, segY: 4, oval: 0.35 });
            bakeConvexEdgeHighlight(pauldronGeo, 0.16);
            const pauldron = markNamedPart(makeMesh(`hound_shoulder_plate_${side}`, pauldronGeo, matIron));
            pauldron.position.set(...shFrame.pos);
            pauldron.rotation.set(...shFrame.rotLongitudinal);
            pauldron.rotation.y += sgn * 0.16;
            bodyPivot.add(pauldron);

            const trimGeo = makeRoundedBox(0.14 * S, 0.018 * S, 0.028 * S, 0.006 * S, 1, 2.2);
            const trim = makeMesh(`hound_shoulder_trim_${side}`, trimGeo, matBrass);
            trim.position.set(0, 0.055 * S, 0.010 * S);
            pauldron.add(trim);
        }

        if (rightFrontLegRef) {
            const cuffGeo = makeConformedLimbCuff(rightFrontLegRef, {
                segment: 'lower', yStartFrac: 0.34, yEndFrac: 0.78,
                clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S, radialSeg: 10
            });
            const cuffR = markNamedPart(makeMesh('hound_shackle_cuff_fr', cuffGeo, matIron));
            rightFrontLegRef.lowerAttachFrame.add(cuffR);

            for (let k = 0; k < 2; k++) {
                const lGeo = makeRoundedBox(0.026 * S, 0.044 * S, 0.012 * S, 0.005 * S, 1, 2.3);
                const lnk = makeMesh(`hound_shackle_link_fr_${k}`, lGeo, matIron);
                lnk.position.set(-0.068 * S - k * 0.014 * S, -rightFrontLegRef.limbSpec.lowerLen * 0.56 - k * 0.036 * S, -0.01 * S);
                lnk.rotation.set(0.15, k === 0 ? 0.2 : 1.4, -0.35);
                rightFrontLegRef.lowerAttachFrame.add(lnk);
            }
        }
    }

    if (armorTier >= 3) {
        if (leftFrontLegRef) {
            const cuffLGeo = makeConformedLimbCuff(leftFrontLegRef, {
                segment: 'lower', yStartFrac: 0.34, yEndFrac: 0.78,
                clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S, radialSeg: 10
            });
            leftFrontLegRef.lowerAttachFrame.add(markNamedPart(makeMesh('hound_greave_fl', cuffLGeo, matIron)));
        }

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hFrame = torsoSpec.evalSurfaceFrameAt(L.rearZ + 0.02 * S, sgn * Math.PI * 0.38, 0.008 * S);
            const hPlateGeo = makeCurvedPatch(0.16 * S, 0.14 * S, 0.018 * S, 2.2 / S, 1.3 / S, { segX: 6, segY: 4, oval: 0.4 });
            const hPlate = makeMesh(`hound_haunch_plate_${side}`, hPlateGeo, matIron);
            hPlate.position.set(...hFrame.pos);
            hPlate.rotation.set(...hFrame.rotLongitudinal);
            bodyPivot.add(hPlate);
        }

        const crestZs = [L.halfL * 0.50, -L.halfL * 0.46];
        for (let i = 0; i < crestZs.length; i++) {
            const cPt = torsoSpec.evalSurfaceAt(crestZs[i], 0, -0.008 * S);
            const cGeo = makeFaceted(makeLatheProfile([
                [0, 0], [0.024 * S, 0.018 * S], [0.016 * S, 0.068 * S], [0, 0.098 * S]
            ], 5));
            const crystal = makeMesh(`hound_magma_crest_${i}`, cGeo, matMagma, false);
            crystal.position.set(...cPt);
            crystal.rotation.x = -0.35;
            bodyPivot.add(crystal);
        }
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.022 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.62, 0.02 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthParent = (facial && facial.jawPivot) ? facial.jawPivot : headOffset;
    const mouthPos = (facial && facial.jawMouthAnchorLocal) ? facial.jawMouthAnchorLocal : [0, -0.02 * S, L.headLen * 0.56];
    addSocket('mouth_fx', mouthParent, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_hound_torso', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_hound_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    const avgLegLen = (frontLegLenMetric + rearLegLenMetric) * 0.5;
    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(avgLegLen.toFixed(4)),
            frontLegLength: Number(frontLegLenMetric.toFixed(4)),
            rearLegLength: Number(rearLegLenMetric.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number(hockHeightMetric.toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4))
        }
    });
}