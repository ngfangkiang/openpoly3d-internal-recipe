// Asset: jungle_wolf | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 2B quadruped_mount (Wild Quadruped) | Rig: quadruped_creature
// Vinyl-stylized Jungle Wolf Alpha with countershaded musculature, articulated jaw/ears/tail, and tiered tribal jungle gear.

export const meta = {
    id: 'jungle_wolf',
    name: 'Jungle Wolf',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ai_companion', 'equippable_sockets'],
    sceneTags: ['wolf', 'jungle', 'canine', 'predator', 'wildlife', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_slate', options: ['moss_slate', 'obsidian_shadow', 'amber_fern'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.12, min: 0.98, max: 1.28, step: 0.06 },
        maneScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moss Slate Alpha', values: { colorway: 'moss_slate', accentColor: '', bodyLength: 1.12, maneScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Young Wolf', values: { colorway: 'amber_fern', accentColor: '', bodyLength: 0.98, maneScale: 0.8, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'War-Clad Alpha', values: { colorway: 'moss_slate', accentColor: '', bodyLength: 1.28, maneScale: 1.25, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Nocturnal Stalker', values: { colorway: 'obsidian_shadow', accentColor: '#00E5FF', bodyLength: 1.14, maneScale: 1.1, armorTier: 2, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Vine-Collared Scout', values: { colorway: 'amber_fern', accentColor: '#FF9E2C', bodyLength: 1.18, maneScale: 1.15, armorTier: 1, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['jungle_wolf_scout', 'jungle_wolf_pup', 'jungle_wolf_den', 'jungle_tribal_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof, blendSeamNormals,
        makeRoundedBox, makeBeveledExtrude, makeCurvedPatch, makeSmoothBlob, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_slate', 'obsidian_shadow', 'amber_fern'], 'moss_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.98, 1.28, 1.12);
    const maneScale = clamp(options.maneScale, 0.75, 1.3, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, maneScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        moss_slate: {
            coat: '#4A574D', belly: '#C8C2AE', dark: '#29322C', vine: '#3B6E3E',
            leather: '#5A3A22', bone: '#E6DCC8', brass: '#C99846', gem: '#38E58B'
        },
        obsidian_shadow: {
            coat: '#2E343E', belly: '#8C94A0', dark: '#1A1E26', vine: '#2D5948',
            leather: '#3E2B22', bone: '#D8D4CC', brass: '#8E99A8', gem: '#00E5FF'
        },
        amber_fern: {
            coat: '#785A3A', belly: '#DFCFAF', dark: '#42301E', vine: '#4F7E3A',
            leather: '#664024', bone: '#EFE5D0', brass: '#D4A24C', gem: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moss_slate;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.215 * S,
        chestRy: 0.245 * S,
        hipY: 0.64 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.01 * S,
        headLen: 0.37 * S,
        craniumW: 0.185 * S,
        craniumH: 0.178 * S,
        snoutW: 0.092 * S,
        snoutH: 0.086 * S,
        neckH: 0.29 * S,
        neckFwd: 0.24 * S,
        maneS: maneScale * S,
        tailLen: 0.56 * S
    });

    const matCoat = makeMat('mat_wolf_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.82, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_wolf_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.86, metalness: 0.01, aoMode: 'warm'
    });
    const matDark = makeMat('mat_wolf_dark', 'cloth_accent', {
        color: pal.dark, roughness: 0.84, metalness: 0.02
    });
    const matVine = makeMat('mat_wolf_vine', 'wood_natural', {
        color: pal.vine, roughness: 0.76, metalness: 0.02, microKind: 'bark'
    });
    const matLeather = makeMat('mat_wolf_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matBone = makeMat('mat_wolf_bone', 'stone_mineral', {
        color: pal.bone, roughness: 0.56, metalness: 0.04, microKind: 'horn_bone'
    });
    const matBrass = makeMat('mat_wolf_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matNose = makeMat('mat_wolf_nose', 'secondary_trim', {
        color: '#221E20', roughness: 0.34, metalness: 0.04
    });
    const matTongue = makeMat('mat_wolf_tongue', 'organic_skin', {
        color: '#C9686B', roughness: 0.44, metalness: 0.02
    });
    const matGem = makeMat('mat_wolf_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const matTotemDecal = makeCanvasDecal('mat_wolf_totem_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.leather;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.bone;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.20);
        ctx.lineTo(w * 0.72, h * 0.52);
        ctx.lineTo(w * 0.5, h * 0.80);
        ctx.lineTo(w * 0.28, h * 0.52);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pal.dark;
        ctx.lineWidth = w * 0.03;
        ctx.beginPath();
        ctx.moveTo(w * 0.36, h * 0.44);
        ctx.lineTo(w * 0.5, h * 0.32);
        ctx.lineTo(w * 0.64, h * 0.44);
        ctx.moveTo(w * 0.38, h * 0.60);
        ctx.lineTo(w * 0.5, h * 0.48);
        ctx.lineTo(w * 0.62, h * 0.60);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.58, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_slate;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_wolf_coat) matByName.mat_wolf_coat.color.set(p.coat);
        if (matByName.mat_wolf_belly) matByName.mat_wolf_belly.color.set(p.belly);
        if (matByName.mat_wolf_dark) matByName.mat_wolf_dark.color.set(p.dark);
        if (matByName.mat_wolf_vine) matByName.mat_wolf_vine.color.set(p.vine);
        if (matByName.mat_wolf_leather) matByName.mat_wolf_leather.color.set(p.leather);
        if (matByName.mat_wolf_bone) matByName.mat_wolf_bone.color.set(p.bone);
        if (matByName.mat_wolf_brass) matByName.mat_wolf_brass.color.set(p.brass);
        if (matByName.mat_wolf_gem) {
            matByName.mat_wolf_gem.color.set(g);
            setDayEmissive(matByName.mat_wolf_gem, g, 0.25);
            setNightEmissive(matByName.mat_wolf_gem, g, 1.4);
        }
    });

    // ---- 1. Root & 3-Zone Anatomical Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.78, 0.88, 0.032 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.05,
        sternalKeel: 0.14,
        bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.06, flankTuck: 0.14, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('wolf_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matCoat));
    bodyPivot.add(torsoMesh);

    // Ventral countershaded belly fur patches (strictly inside [-0.76*halfL, +0.76*halfL])
    const bellyZList = [-0.55, -0.18, 0.20, 0.56];
    for (let i = 0; i < bellyZList.length; i++) {
        const bz = bellyZList[i] * L.halfL;
        const sl = torsoSpec.evalAtZ(bz);
        const patchGeo = makeCurvedPatch(sl.rx * 1.18, L.halfL * 0.42, 0.016 * S, 1.8 / S, 0.35 / S, { segX: 6, segY: 3, oval: 0.85 });
        const patch = makeMesh(`wolf_belly_patch_${i}`, patchGeo, matBelly);
        patch.position.set(0, sl.botY + 0.008 * S, bz);
        patch.rotation.x = Math.PI * 0.5;
        bodyPivot.add(patch);
    }

    // Sculpted static scapula & haunch muscle masses blended into torso
    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, scaleX: 0.72, scaleY: 1.12, scaleZ: 1.08, amp: 0.05, seed: 11 + sgn });
        const scap = makeMesh(`wolf_scapula_${side}`, scapGeo, matCoat);
        scap.position.set(sgn * (sFront.rx * 0.68), sFront.cy - 0.01 * S, L.frontZ - 0.02 * S);
        bodyPivot.add(scap);
        blendSeamNormals(scap, null, torsoMesh, null, 0.05 * S);

        const haunchGeo = makeSmoothBlob(0.12 * S, { wSeg: 10, hSeg: 8, scaleX: 0.74, scaleY: 1.15, scaleZ: 1.14, amp: 0.05, seed: 23 + sgn });
        const haunch = makeMesh(`wolf_haunch_${side}`, haunchGeo, matCoat);
        haunch.position.set(sgn * (sRear.rx * 0.66), sRear.cy - 0.015 * S, L.rearZ + 0.02 * S);
        bodyPivot.add(haunch);
        blendSeamNormals(haunch, null, torsoMesh, null, 0.05 * S);
    }

    // Dorsal dark fur ridge tufts (keep |z - saddleZ| > 0.14*S clear for rider_seat)
    const ridgeSpecs = [
        { zFrac: 0.68, w: 0.11, h: 0.068, d: 0.15, rx: -0.25 },
        { zFrac: 0.44, w: 0.10, h: 0.058, d: 0.14, rx: -0.18 },
        { zFrac: -0.44, w: 0.085, h: 0.044, d: 0.13, rx: 0.12 },
        { zFrac: -0.68, w: 0.075, h: 0.038, d: 0.12, rx: 0.18 }
    ];
    for (let i = 0; i < ridgeSpecs.length; i++) {
        const rs = ridgeSpecs[i];
        const rz = rs.zFrac * L.halfL;
        const surf = torsoSpec.evalSurfaceAt(rz, 0, -0.012 * S);
        const tuftGeo = makeSmoothBlob(rs.h * L.maneS, { wSeg: 8, hSeg: 6, scaleX: rs.w / rs.h, scaleY: 0.85, scaleZ: rs.d / rs.h, amp: 0.08, seed: 40 + i });
        const tuft = makeMesh(`wolf_dorsal_tuft_${i}`, tuftGeo, matDark);
        tuft.position.set(surf[0], surf[1], surf[2]);
        tuft.rotation.set(rs.rx, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.06);
        bodyPivot.add(tuft);
    }

    // Hero Asymmetry #1 (always present): mossy jungle fern/leaf tuft on left shoulder
    const mossFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.03 * S, 0.58, -0.012 * S);
    for (let i = 0; i < 3; i++) {
        const leafPts = [[0, 0], [0.022 * S, 0.035 * S], [0.014 * S, 0.085 * S], [0, 0.115 * S], [-0.014 * S, 0.085 * S], [-0.022 * S, 0.035 * S]];
        const leafGeo = makeBeveledExtrude(leafPts, 0.008 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
        const leaf = makeMesh(`wolf_shoulder_fern_${i}`, leafGeo, matVine);
        leaf.position.set(mossFrame.pos[0], mossFrame.pos[1], mossFrame.pos[2] - i * 0.025 * S);
        leaf.rotation.set(-0.45 - i * 0.15, 0.55 + i * 0.25, -0.75 + i * 0.12);
        bodyPivot.add(leaf);
    }

    // ---- 2. Skinned Neck, Ruff & Craniofacial Head ----
    const headSpec = {
        headProfile: 'canine_fox',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.018 * S,
        browRidge: 0.022 * S,
        cheekboneFlare: 0.018 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        name: 'wolf_neck',
        zNeck: L.halfL * 0.82,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.135 * S,
        rMid: 0.112 * S,
        rTip: 0.088 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    // Dorsal neck mane & ventral chest ruff along neck bones[0..1]
    for (let i = 0; i < 3; i++) {
        const u = 0.22 + i * 0.24;
        const dorsalInfo = neckRes.evalNeckAt(u, -0.008 * S);
        const maneGeo = makeSmoothBlob(0.055 * L.maneS, { wSeg: 8, hSeg: 6, scaleX: 1.35, scaleY: 0.85, scaleZ: 1.25, amp: 0.09, seed: 70 + i });
        const mane = makeMesh(`wolf_neck_mane_${i}`, maneGeo, matDark);
        mane.position.set(...dorsalInfo.localPos);
        mane.rotation.set(-0.32, 0, (rand() - 0.5) * 0.06);
        dorsalInfo.bone.add(mane);
    }
    for (let i = 0; i < 2; i++) {
        const u = 0.18 + i * 0.30;
        const throatInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.008 * S);
        const ruffGeo = makeSmoothBlob(0.068 * L.maneS, { wSeg: 8, hSeg: 6, scaleX: 1.45, scaleY: 0.88, scaleZ: 1.15, amp: 0.08, seed: 85 + i });
        const ruff = makeMesh(`wolf_chest_ruff_${i}`, ruffGeo, matBelly);
        ruff.position.set(...throatInfo.localPos);
        ruff.rotation.set(throatInfo.rotX, 0, 0);
        throatInfo.bone.add(ruff);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 34], y: [-48, 48], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.14, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('wolf_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    const facial = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, primary: matCoat, trim: matDark, horn: matBone,
        nostril: matNose, trimDark: matNose, teeth: matBone, tongue: matTongue
    }, {
        faceHost: headOffset,
        archetypeRole: 'canine_fox',
        irisColor: gemHex,
        pupilShape: 'slit',
        hasArticulatedJaw: true,
        fangPairs: 2,
        jawOpenRatio: 0.0
    });

    // Sculpted thin cupped canine ears (Hero Asymmetry #2: battle-notched right ear)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.22, sgn * 44, -0.010 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_emote', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-20, 20] }
        }));
        const earH = 0.135 * L.maneS;
        const earW = 0.058 * L.maneS;
        const earPts = side === 'r'
            ? [[-earW * 0.55, 0], [earW * 0.55, 0], [earW * 0.36, earH * 0.48], [earW * 0.14, earH * 0.56], [earW * 0.26, earH * 0.68], [0, earH], [-earW * 0.42, earH * 0.55]]
            : [[-earW * 0.55, 0], [earW * 0.55, 0], [earW * 0.42, earH * 0.55], [0, earH], [-earW * 0.42, earH * 0.55]];
        const earOuterGeo = makeBeveledExtrude(earPts, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
        const earOuter = makeMesh(`wolf_ear_${side}`, earOuterGeo, matDark);
        earOuter.rotation.set(-0.18, sgn * 0.24, -sgn * 0.22);
        earPivot.add(earOuter);

        const earInnerPts = [[-earW * 0.32, earH * 0.10], [earW * 0.32, earH * 0.10], [earW * 0.20, earH * 0.52], [0, earH * 0.80], [-earW * 0.20, earH * 0.52]];
        const earInnerGeo = makeBeveledExtrude(earInnerPts, 0.007 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
        const earInner = makeMesh(`wolf_ear_inner_${side}`, earInnerGeo, matBelly);
        earInner.position.set(0, 0, 0.006 * S);
        earInner.rotation.set(-0.18, sgn * 0.24, -sgn * 0.22);
        earPivot.add(earInner);

        // Cheek fur tufts
        const cheekPos = evalCreatureHeadPoint(headSpec, 0.30, sgn * 84, -0.006 * S);
        const cheekGeo = makeSmoothBlob(0.044 * L.maneS, { wSeg: 8, hSeg: 6, scaleX: 0.9, scaleY: 0.72, scaleZ: 1.35, amp: 0.08, seed: 95 + sgn });
        const cheek = makeMesh(`wolf_cheek_tuft_${side}`, cheekGeo, matBelly);
        cheek.position.set(...cheekPos);
        cheek.rotation.set(0.10, -sgn * 0.35, 0);
        headOffset.add(cheek);
    }

    // ---- 3. Digitigrade Quadruped Legs (+X Sign Law & Equal Ground Plant) ----
    const deg = Math.PI / 180;
    const legRefs = {};
    let frontDropTotal = 0;
    let rearDropTotal = 0;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -20;
        const lowerX = isFront ? -15 : 40;
        const ankleX = isFront ? -4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.40 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.24;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.052 * S) / Math.max(0.6, cosSum);
        if (isFront) frontDropTotal = totalDrop; else rearDropTotal = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.40,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.24,
                rTop: (isFront ? 0.082 : 0.092) * S,
                rJoint: 0.054 * S,
                rEnd: 0.042 * S,
                chubbyFlare: 0.18,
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
            legRefs[`${prefix}${side}`] = leg;

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'canine_paw', {
                primary: matBelly, claw: matBone, pad: matNose
            }, { scale: S * 0.90 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);
        }
    }

    // ---- 4. Bushy Skinned Tail ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        style: 'terrestrial',
        name: 'wolf_tail',
        points: [
            [0, 0, 0],
            [0, -0.05 * S, -L.tailLen * 0.36],
            [0, -0.02 * S, -L.tailLen * 0.72],
            [0, 0.04 * S, -L.tailLen]
        ],
        radii: [0.048 * S, 0.072 * S, 0.062 * S, 0.022 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-28, 32], y: [-40, 40] }
        });
    }
    const tailTipGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, scaleX: 0.82, scaleY: 0.82, scaleZ: 1.55, amp: 0.07, seed: 121 });
    const tailTip = makeMesh('wolf_tail_tip', tailTipGeo, matBelly);
    tailTip.position.set(0, 0, -0.02 * S);
    tailRes.tipBone.add(tailTip);

    // ---- 5. Tiered Jungle Tribal Gear (armorTier 1..3) ----
    if (armorTier >= 1) {
        // Braided jungle vine neck collar + hanging bone fang & jade bead talisman
        const collarInfo = neckRes.evalNeckSurfaceAt(0.32, Math.PI, 0.008 * S);
        const collarRingGeo = makeLatheProfile([
            [0.098 * S, -0.024 * S], [0.126 * S, -0.018 * S],
            [0.130 * S, 0.018 * S], [0.098 * S, 0.024 * S], [0.098 * S, -0.024 * S]
        ], 14);
        const collarMesh = markNamedPart(makeMesh('wolf_vine_collar', collarRingGeo, matVine));
        collarMesh.position.set(0, 0, 0.01 * S);
        collarMesh.rotation.set(Math.PI * 0.34, 0, 0);
        collarInfo.bone.add(collarMesh);

        const fangGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0.012 * S], [0.011 * S, 0.048 * S], [0, 0.074 * S]
        ], 8);
        const fangMesh = makeMesh('wolf_talisman_fang', fangGeo, matBone);
        fangMesh.position.set(collarInfo.localPos[0], collarInfo.localPos[1] - 0.025 * S, collarInfo.localPos[2] + 0.018 * S);
        fangMesh.rotation.set(Math.PI * 0.92, 0, 0.14);
        collarInfo.bone.add(fangMesh);

        const beadGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.03 });
        const beadMesh = makeMesh('wolf_talisman_bead', beadGeo, matGem);
        beadMesh.position.set(collarInfo.localPos[0], collarInfo.localPos[1] - 0.012 * S, collarInfo.localPos[2] + 0.024 * S);
        collarInfo.bone.add(beadMesh);

        // Conformed vine-leather foreleg wraps
        for (const side of ['l', 'r']) {
            const fLeg = legRefs[`f${side}`];
            const wrapGeo = makeConformedLimbCuff(fLeg, {
                segment: 'lower', yStartFrac: 0.34, yEndFrac: 0.78,
                clearance: 0.011 * S, flareTop: 0.008 * S, flareBot: 0.006 * S, radialSeg: 10
            });
            const wrap = makeMesh(`wolf_foreleg_wrap_${side}`, wrapGeo, matLeather);
            fLeg.lowerAttachFrame.add(wrap);
        }
    }

    if (armorTier >= 2) {
        // Conformed carved-bone jungle brow guard + glowing runic jade brow gem
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.16, tEnd: 0.68, clearance: 0.012 * S, spanAngleDeg: 68, thickness: 0.014 * S, crestHeight: 0.008 * S
        });
        headOffset.add(markNamedPart(makeMesh('wolf_brow_guard', chamfronGeo, matBone)));

        const browGemPos = evalCreatureHeadPoint(headSpec, 0.34, 0, 0.036 * S);
        const browGemGeo = makeRoundedBox(0.030 * S, 0.024 * S, 0.036 * S, 0.008 * S, 1, 2.4);
        const browGem = makeMesh('wolf_brow_gem', browGemGeo, matGem);
        browGem.position.set(...browGemPos);
        headOffset.add(browGem);

        // Hero Asymmetry #3: conformed flank expedition roll on right flank behind saddle
        buildSaddleBedroll('wolf_flank_roll_r', torsoSpec, {
            cloth: matVine, strap: matLeather, buckle: matBrass
        }, {
            scale: S * 0.85, zCenter: L.saddleZ - 0.18 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Sculpted tribal totem medallion on left flank with canvas decal
        const medalFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.16 * S, 1.05, 0.006 * S);
        const medalGeo = makeLatheProfile([
            [0, -0.012 * S], [0.056 * S, -0.012 * S], [0.060 * S, 0.006 * S], [0.050 * S, 0.012 * S], [0, 0.012 * S]
        ], 14);
        const medalMesh = makeMesh('wolf_totem_medallion_l', medalGeo, matBrass);
        medalMesh.position.set(...medalFrame.pos);
        medalMesh.rotation.set(0, 0, -Math.PI * 0.36);
        bodyPivot.add(medalMesh);
        mountSurfaceDecal('wolf_totem_decal', medalMesh, matTotemDecal, [0.092 * S, 0.092 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });
    }

    if (armorTier >= 3) {
        // Conformed jungle-hide & brass alpha harness + carved shoulder pauldrons + rear leg greaves
        const harnessGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.19 * S, L.saddleZ + 0.19 * S, {
            thickness: 0.018 * S, clearance: 0.010 * S, spanAngleDeg: 118
        });
        bodyPivot.add(markNamedPart(makeMesh('wolf_alpha_harness', harnessGeo, matLeather)));

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ - 0.02 * S, sgn * 0.96, 0.010 * S);
            const pauldronGeo = makeCurvedPatch(0.14 * S, 0.16 * S, 0.018 * S, 2.2 / S, 1.4 / S, { segX: 6, segY: 4, oval: 0.82 });
            const pauldron = markNamedPart(makeMesh(`wolf_shoulder_plate_${side}`, pauldronGeo, matBone));
            pauldron.position.set(...shFrame.pos);
            pauldron.rotation.set(0, sgn * Math.PI * 0.46, -sgn * 0.24);
            bodyPivot.add(pauldron);

            const gemGeo = makeRoundedBox(0.022 * S, 0.036 * S, 0.022 * S, 0.007 * S, 1, 2.3);
            const shGem = makeMesh(`wolf_shoulder_gem_${side}`, gemGeo, matGem);
            shGem.position.set(shFrame.pos[0] + shFrame.normal[0] * 0.016 * S, shFrame.pos[1] + shFrame.normal[1] * 0.016 * S, shFrame.pos[2] + shFrame.normal[2] * 0.016 * S);
            bodyPivot.add(shGem);

            const rLeg = legRefs[`r${side}`];
            const greaveGeo = makeConformedLimbCuff(rLeg, {
                segment: 'lower', yStartFrac: 0.28, yEndFrac: 0.76,
                clearance: 0.012 * S, flareTop: 0.009 * S, flareBot: 0.006 * S, radialSeg: 10
            });
            const greave = makeMesh(`wolf_rear_greave_${side}`, greaveGeo, matBrass);
            rLeg.lowerAttachFrame.add(greave);
        }
    }

    // ---- 6. Sockets & Analytical Colliders ----
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.026 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.56, 0.03 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', facial?.jawHost || headOffset, [0, -0.02 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddlebag_r', bodyPivot, [-(sMid.rx + 0.03 * S), sMid.cy + 0.04 * S, L.saddleZ - 0.16 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_wolf_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_wolf_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontDropTotal + rearDropTotal) * 0.5).toFixed(4)),
            frontLegLength: Number(frontDropTotal.toFixed(4)),
            rearLegLength: Number(rearDropTotal.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number((rearDropTotal * 0.24 + 0.052 * S).toFixed(4))
        }
    });
}