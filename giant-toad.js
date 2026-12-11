// Asset: giant_toad | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Vinyl-chibi squat Giant Swamp Toad with inflatable vocal sac, parotoid glands,
// muscular quadruped legs, asymmetric flora/shrine gear tiers, and localized bioluminescent accents.

export const meta = {
    id: 'giant_toad',
    name: 'Giant Toad',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['toad', 'frog', 'amphibian', 'swamp', 'creature', 'fantasy', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_bog', options: ['moss_bog', 'poison_dart', 'golden_shrine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.86, max: 1.18, step: 0.04 },
        vocalSacScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.45, step: 0.1 },
        swampGearTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bog Guardian Toad', values: { colorway: 'moss_bog', accentColor: '', bodyWidth: 1.0, vocalSacScale: 1.0, swampGearTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Swamp Toad', values: { colorway: 'moss_bog', accentColor: '', bodyWidth: 0.88, vocalSacScale: 0.7, swampGearTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Golden Shrine Toad', values: { colorway: 'golden_shrine', accentColor: '', bodyWidth: 1.16, vocalSacScale: 1.35, swampGearTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bioluminescent Dart Toad', values: { colorway: 'poison_dart', accentColor: '#00E5FF', bodyWidth: 1.04, vocalSacScale: 1.25, swampGearTier: 2, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Mossy Elder Toad', values: { colorway: 'poison_dart', accentColor: '#FF9E2C', bodyWidth: 0.94, vocalSacScale: 0.85, swampGearTier: 1, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['swamp_lily_cluster', 'bog_witch_cauldron', 'wooden_swamp_dock', 'glowing_marsh_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof, blendSeamNormals,
        makeSmoothBlob, makeCurvedPatch, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_bog', 'poison_dart', 'golden_shrine'], 'moss_bog');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyWidth = clamp(options.bodyWidth, 0.86, 1.18, 1.0);
    const vocalSacScale = clamp(options.vocalSacScale, 0.65, 1.45, 1.0);
    const swampGearTier = clampInt(options.swampGearTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyWidth, vocalSacScale, swampGearTier, nightMode, scale: S });

    const PALETTES = {
        moss_bog: {
            skin: '#4B7242', wart: '#35542E', belly: '#DFD2A6', sac: '#E8C988',
            iris: '#F4A324', leather: '#5A3A22', cloth: '#6E4C32', leaf: '#3B8C5A',
            metal: '#D4A24C', glow: '#7CFFB2'
        },
        poison_dart: {
            skin: '#2B4C7E', wart: '#1C2842', belly: '#B8D4E8', sac: '#84B8E0',
            iris: '#FF9E2C', leather: '#3B2C28', cloth: '#4C3658', leaf: '#2E6F40',
            metal: '#B8C4D0', glow: '#00E5FF'
        },
        golden_shrine: {
            skin: '#8A6B32', wart: '#5E441E', belly: '#F2E5C2', sac: '#F6D48A',
            iris: '#D93B4B', leather: '#6B3E26', cloth: '#B8323E', leaf: '#4E8C44',
            metal: '#E6B84C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moss_bog;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyWidth,
        vocalSacScale,
        swampGearTier,
        len: 1.06 * S,
        halfL: 0.53 * S,
        chestRx: 0.37 * bodyWidth * S,
        chestRy: 0.28 * S,
        hipY: 0.52 * S,
        frontZ: 0.28 * S,
        rearZ: -0.26 * S,
        seatZ: -0.02 * S,
        headLen: 0.44 * S,
        craniumW: 0.44 * bodyWidth * S,
        craniumH: 0.23 * S,
        snoutW: 0.34 * bodyWidth * S,
        snoutH: 0.14 * S,
        neckH: 0.13 * S,
        neckFwd: 0.16 * S,
        footClearY: 0.048 * S
    });

    const matSkin = makeMat('mat_toad_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.46, metalness: 0.03,
        microKind: 'hide_wrinkle', normalScale: 0.75, aoMode: 'warm'
    });
    const matWart = makeMat('mat_toad_wart', 'organic_skin', {
        color: pal.wart, roughness: 0.54, metalness: 0.02,
        microKind: 'scales', normalScale: 0.65, aoMode: 'warm'
    });
    const matBelly = makeMat('mat_toad_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.56, metalness: 0.02,
        microKind: 'hide_wrinkle', normalScale: 0.35, aoMode: 'warm'
    });
    const matSac = makeMat('mat_toad_sac', 'organic_skin', {
        color: pal.sac, roughness: 0.42, metalness: 0.04,
        microKind: 'hide_wrinkle', normalScale: 0.3, aoMode: 'warm'
    });
    const matMouth = makeMat('mat_toad_mouth', 'organic_skin', {
        color: '#6E2A38', roughness: 0.34, metalness: 0.04
    });
    const matTongue = makeMat('mat_toad_tongue', 'organic_skin', {
        color: '#E0687C', roughness: 0.28, metalness: 0.04
    });
    const matLeaf = makeMat('mat_toad_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.62, metalness: 0.02,
        microKind: 'cloth_fold', normalScale: 0.45
    });
    const matLeather = makeMat('mat_toad_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04,
        microKind: 'leather', normalScale: 0.6
    });
    const matCloth = makeMat('mat_toad_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.80, metalness: 0.02,
        microKind: 'cloth_fold', normalScale: 0.55
    });
    const matMetal = makeMat('mat_toad_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_toad_lantern_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_toad_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const sigilDecalMat = makeCanvasDecal('mat_toad_shrine_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.46;
        ctx.fillStyle = '#2B221C';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.56, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.metal;
        ctx.font = `bold ${Math.round(w * 0.24)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOG', cx, cy, w * 0.52);
    }, {
        size: 256, clipCircle: true, roughness: 0.36, metalness: 0.35,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_bog;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_toad_skin) matByName.mat_toad_skin.color.set(p.skin);
        if (matByName.mat_toad_wart) matByName.mat_toad_wart.color.set(p.wart);
        if (matByName.mat_toad_belly) matByName.mat_toad_belly.color.set(p.belly);
        if (matByName.mat_toad_sac) matByName.mat_toad_sac.color.set(p.sac);
        if (matByName.mat_toad_leaf) matByName.mat_toad_leaf.color.set(p.leaf);
        if (matByName.mat_toad_leather) matByName.mat_toad_leather.color.set(p.leather);
        if (matByName.mat_toad_cloth) matByName.mat_toad_cloth.color.set(p.cloth);
        if (matByName.mat_toad_metal) matByName.mat_toad_metal.color.set(p.metal);
        if (matByName.mat_toad_glow) {
            matByName.mat_toad_glow.color.set(g);
            setDayEmissive(matByName.mat_toad_glow, g, 0.22);
            setNightEmissive(matByName.mat_toad_glow, g, 1.45);
        }
        if (matByName.mat_toad_shrine_sigil) {
            setDayEmissive(matByName.mat_toad_shrine_sigil, g, 0.08);
            setNightEmissive(matByName.mat_toad_shrine_sigil, g, 0.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 20], y: [-35, 35], z: [-16, 16] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 1.08, 0.94, 0.075 * S, {
        proportionMode: 'chibi_steed',
        dorsalRidge: 0.055,
        sternalKeel: 0.04,
        bellyFlat: 0.16,
        muscleProfile: { pectoralBulge: 0.12, ribFluting: 0.04, flankTuck: -0.05, haunchFlare: 0.18 }
    });
    const torsoMesh = markNamedPart(makeMesh('toad_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 20 }), matSkin));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.seatZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.len * 0.62, 0.022 * S, 1.35, 0.45, { segX: 6, segY: 3, oval: 0.85 });
    const bellyMesh = markNamedPart(makeMesh('toad_belly_patch', bellyGeo, matBelly));
    bellyMesh.position.set(0, sMid.botY + 0.012 * S, L.seatZ + 0.02 * S);
    bellyMesh.rotation.set(Math.PI * 0.5, 0, 0);
    bodyPivot.add(bellyMesh);

    const rSac = 0.175 * L.vocalSacScale * S;
    const sacGeo = makeSmoothBlob(rSac, {
        wSeg: 14, hSeg: 10, amp: 0.03, freq: 3.0,
        scaleX: 1.24 * bodyWidth, scaleY: 0.82, scaleZ: 1.05, seed: 11
    });
    const sacMesh = markNamedPart(makeMesh('toad_vocal_sac', sacGeo, matSac));
    sacMesh.position.set(0, sFront.cy - sFront.ry * 0.58, L.frontZ + 0.16 * S);
    bodyPivot.add(sacMesh);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fShoulder = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.02 * S, sgn * 1.15, -0.018 * S);
        const shoulderGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.5, scaleX: 0.9, scaleY: 1.0, scaleZ: 1.15, seed: side === 'l' ? 21 : 22 });
        const shoulderMesh = makeMesh(`toad_shoulder_${side}`, shoulderGeo, matSkin);
        shoulderMesh.position.set(...fShoulder.pos);
        bodyPivot.add(shoulderMesh);
        blendSeamNormals(shoulderMesh, null, torsoMesh, null, 0.06 * S);

        const fHaunch = torsoSpec.evalSurfaceFrameAt(L.rearZ - 0.02 * S, sgn * 1.02, -0.022 * S);
        const haunchGeo = makeSmoothBlob(0.19 * S, { wSeg: 12, hSeg: 10, amp: 0.035, freq: 2.2, scaleX: 0.95, scaleY: 1.08, scaleZ: 1.24, seed: side === 'l' ? 23 : 24 });
        const haunchMesh = makeMesh(`toad_haunch_${side}`, haunchGeo, matSkin);
        haunchMesh.position.set(...fHaunch.pos);
        bodyPivot.add(haunchMesh);
        blendSeamNormals(haunchMesh, null, torsoMesh, null, 0.07 * S);

        const fSacral = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.68, sgn * 0.42, -0.014 * S);
        const sacralGeo = makeSmoothBlob(0.088 * S, { wSeg: 8, hSeg: 6, amp: 0.03, freq: 2.6, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.25, seed: side === 'l' ? 25 : 26 });
        const sacralMesh = makeMesh(`toad_sacral_hump_${side}`, sacralGeo, matWart);
        sacralMesh.position.set(...fSacral.pos);
        bodyPivot.add(sacralMesh);
    }

    const headSpec = {
        headProfile: 'default',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.018 * S,
        browRidge: 0.042 * S,
        cheekboneFlare: 0.055 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matSkin, {
        scale: S, name: 'toad_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.21 * S, rMid: 0.19 * S, rTip: 0.175 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 26], y: [-40, 40], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.08, 0, 0], [0, -0.02 * S, -0.02 * S], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('toad_head', makeCreatureHeadLoft(headSpec), matSkin));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matSkin, trim: matWart, nostril: matWart, gum: matMouth, tongue: matTongue
    }, {
        faceHost: headOffset, archetypeRole: 'default',
        irisColor: pal.iris, pupilShape: 'horizontal',
        browFierceness: 0.35, hasArticulatedJaw: true, jawOpenRatio: 0.08, fangPairs: 0
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const browPt = evalCreatureHeadPoint(headSpec, 0.44, sgn * 44, -0.008 * S);
        const browGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.8, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.38, seed: side === 'l' ? 31 : 32 });
        const browMesh = markNamedPart(makeMesh(`toad_brow_crest_${side}`, browGeo, matWart));
        browMesh.position.set(browPt[0], browPt[1] + 0.014 * S, browPt[2]);
        browMesh.rotation.set(0.12, sgn * 0.16, -sgn * 0.22);
        headOffset.add(browMesh);

        const glandPt = evalCreatureHeadPoint(headSpec, 0.14, sgn * 64, -0.012 * S);
        const glandGeo = makeSmoothBlob(0.092 * S, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.4, scaleX: 0.84, scaleY: 0.68, scaleZ: 1.48, seed: side === 'l' ? 33 : 34 });
        const glandMesh = markNamedPart(makeMesh(`toad_parotoid_gland_${side}`, glandGeo, matWart));
        glandMesh.position.set(glandPt[0], glandPt[1] + 0.008 * S, glandPt[2] - 0.03 * S);
        glandMesh.rotation.set(0.18, sgn * 0.28, -sgn * 0.32);
        headOffset.add(glandMesh);
    }

    const wartDefs = [
        [0.24 * S, 0.56, 0.036 * S], [0.22 * S, -0.52, 0.032 * S],
        [0.16 * S, 0.88, 0.028 * S], [0.15 * S, -0.92, 0.030 * S],
        [-0.22 * S, 0.44, 0.038 * S], [-0.24 * S, -0.48, 0.034 * S],
        [-0.32 * S, 0.74, 0.028 * S], [-0.30 * S, -0.78, 0.031 * S]
    ];
    for (let i = 0; i < wartDefs.length; i++) {
        const [zW, angW, rWart] = wartDefs[i];
        if (Math.abs(zW - L.seatZ) <= 0.15 * S) continue;
        const fW = torsoSpec.evalSurfaceFrameAt(zW, angW, -rWart * 0.38);
        const wGeo = makeSmoothBlob(rWart, { wSeg: 8, hSeg: 6, amp: 0.06, freq: 3.4, scaleX: 1.05, scaleY: 0.62, scaleZ: 1.12, seed: 40 + i });
        const wMesh = makeMesh(`toad_wart_${i}`, wGeo, i % 3 === 0 ? matGlow : matWart);
        wMesh.position.set(...fW.pos);
        wMesh.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.08, -angW * 0.65);
        bodyPivot.add(wMesh);
    }

    const deg = Math.PI / 180;
    const legMetrics = { front: 0, rear: 0 };
    const frontLegs = {};
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 12 : -22;
        const lowerX = isFront ? -16 : 42;
        const ankleX = isFront ? -4 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.40 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.24;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - L.footClearY) / Math.max(0.6, cosSum);
        if (isFront) legMetrics.front = totalDrop;
        else legMetrics.rear = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matSkin, {
                digitigrade: true,
                upperLen: totalDrop * 0.40,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.24,
                rTop: (isFront ? 0.096 : 0.128) * S,
                rJoint: (isFront ? 0.068 : 0.084) * S,
                rEnd: (isFront ? 0.056 : 0.066) * S,
                chubbyFlare: isFront ? 0.18 : 0.24,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * (isFront ? 0.78 : 0.82)), originY, zPos],
                restAngleXDeg: restX,
                lowerBendXDeg: lowerX,
                ankleBendXDeg: ankleX,
                restAngleZDeg: sgn * (isFront ? 6 : 8),
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);
            if (isFront) frontLegs[side] = leg;

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'reptile_talon', {
                primary: matSkin, skin: matBelly, claw: matWart, pad: matBelly
            }, { scale: (isFront ? 1.05 : 1.24) * S });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            const webGeo = makeSmoothBlob((isFront ? 0.068 : 0.088) * S, {
                wSeg: 8, hSeg: 6, amp: 0.02, freq: 2.0, scaleX: 1.25, scaleY: 0.22, scaleZ: 1.35, seed: 55
            });
            const webMesh = makeMesh(`toad_web_pad_${prefix}${side}`, webGeo, matBelly);
            webMesh.position.set(0, -0.012 * S, 0.042 * S);
            paw.add(webMesh);
        }
    }

    if (L.swampGearTier >= 1) {
        const padPts = [];
        for (let i = 0; i < 14; i++) {
            const ang = (i / 14) * Math.PI * 2;
            const notch = Math.abs(ang - Math.PI * 0.25) < 0.28 ? 0.42 : 1.0;
            const rPad = 0.165 * S * notch;
            padPts.push([Math.cos(ang) * rPad, Math.sin(ang) * rPad]);
        }
        const lilyGeo = makeBeveledExtrude(padPts, 0.018 * S, 0.006 * S, { axis: 'y', bevelSegments: 2 });
        const lilyMesh = markNamedPart(makeMesh('toad_lily_crown', lilyGeo, matLeaf));
        const crownPt = evalCreatureHeadPoint(headSpec, 0.36, 18, 0.012 * S);
        lilyMesh.position.set(crownPt[0] + 0.025 * S, crownPt[1] + 0.008 * S, crownPt[2] - 0.02 * S);
        lilyMesh.rotation.set(-0.08, 0.35, 0.14);
        headOffset.add(lilyMesh);

        const mushSpecs = [
            { z: -0.22 * S, ang: -0.68, rCap: 0.068 * S, hStem: 0.072 * S },
            { z: -0.29 * S, ang: -0.82, rCap: 0.048 * S, hStem: 0.056 * S },
            { z: -0.17 * S, ang: -0.92, rCap: 0.038 * S, hStem: 0.044 * S }
        ];
        for (let i = 0; i < mushSpecs.length; i++) {
            const ms = mushSpecs[i];
            const fM = torsoSpec.evalSurfaceFrameAt(ms.z, ms.ang, -0.014 * S);
            const stemGeo = makeLatheProfile([
                [0, 0], [ms.rCap * 0.28, 0], [ms.rCap * 0.22, ms.hStem * 0.6], [ms.rCap * 0.26, ms.hStem], [0, ms.hStem]
            ], 8);
            const stemMesh = makeMesh(`toad_mushroom_stem_${i}`, stemGeo, matBelly);
            stemMesh.position.set(...fM.pos);
            stemMesh.rotation.set(0.14, 0, -ms.ang * 0.58);
            bodyPivot.add(stemMesh);

            const capGeo = makeLatheProfile([
                [0, 0], [ms.rCap * 0.86, 0], [ms.rCap, ms.rCap * 0.22],
                [ms.rCap * 0.72, ms.rCap * 0.58], [ms.rCap * 0.28, ms.rCap * 0.76], [0, ms.rCap * 0.80]
            ], 10);
            const capMesh = makeMesh(`toad_mushroom_cap_${i}`, capGeo, i === 0 ? matGlow : matCloth);
            capMesh.position.set(0, ms.hStem - 0.008 * S, 0);
            stemMesh.add(capMesh);
        }
    }

    if (L.swampGearTier >= 2) {
        const saddlePad = markNamedPart(makeMesh(
            'toad_swamp_harness',
            makeConformedSaddlePad(torsoSpec, L.seatZ - 0.16 * S, L.seatZ + 0.16 * S, { thickness: 0.020 * S, clearance: 0.008 * S }),
            matLeather
        ));
        bodyPivot.add(saddlePad);

        buildSaddleBedroll('toad_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matMetal }, {
            scale: S, zCenter: L.seatZ - 0.19 * S, placement: 'flank_longitudinal', side: 'r',
            radius: 0.056 * S, length: 0.24 * S, parent: bodyPivot
        });

        const fChest = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.06 * S, 0, 0.012 * S);
        const medallionGeo = makeLatheProfile([
            [0, -0.012 * S], [0.062 * S, -0.012 * S], [0.066 * S, 0],
            [0.060 * S, 0.012 * S], [0, 0.012 * S]
        ], 14);
        const medallionMesh = markNamedPart(makeMesh('toad_shrine_medallion', medallionGeo, matMetal));
        medallionMesh.position.set(fChest.pos[0], fChest.pos[1] - 0.01 * S, fChest.pos[2] + 0.015 * S);
        medallionMesh.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(medallionMesh);
        mountSurfaceDecal('toad_shrine_sigil_decal', medallionMesh, sigilDecalMat, [0.105 * S, 0.105 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        const fLantern = torsoSpec.evalSurfaceFrameAt(L.seatZ + 0.08 * S, 1.18, 0.012 * S);
        const hookGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.044 * S, 0.008 * S, 1, 2.4);
        const hookMesh = makeMesh('toad_lantern_bracket_l', hookGeo, matMetal);
        hookMesh.position.set(...fLantern.pos);
        bodyPivot.add(hookMesh);

        const rLantern = 0.048 * S;
        const lanternTopGeo = makeLatheProfile([
            [0, 0], [rLantern * 1.15, 0], [rLantern * 0.72, 0.032 * S], [0, 0.038 * S]
        ], 10);
        const lanternTop = markNamedPart(makeMesh('toad_lantern_cap_l', lanternTopGeo, matMetal));
        lanternTop.position.set(0.036 * S, -0.045 * S, 0);
        hookMesh.add(lanternTop);

        const lanternGlassGeo = makeLatheProfile([
            [0, -0.088 * S], [rLantern * 0.72, -0.088 * S], [rLantern * 0.92, -0.044 * S], [rLantern * 0.76, 0], [0, 0]
        ], 10);
        const lanternGlass = makeMesh('toad_lantern_glass_l', lanternGlassGeo, matGlass);
        lanternTop.add(lanternGlass);

        const lanternCoreGeo = makeSmoothBlob(rLantern * 0.44, { wSeg: 8, hSeg: 6, amp: 0.02, freq: 2.0, seed: 71 });
        const lanternCore = makeMesh('toad_lantern_core_l', lanternCoreGeo, matGlow);
        lanternCore.position.set(0, -0.044 * S, 0);
        lanternTop.add(lanternCore);
    }

    if (L.swampGearTier >= 3) {
        const crestGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.16, tEnd: 0.68, clearance: 0.012 * S, thickness: 0.014 * S, spanAngleDeg: 72, crestHeight: 0.018 * S
        });
        headOffset.add(markNamedPart(makeMesh('toad_shrine_crest', crestGeo, matMetal)));

        const gemPt = evalCreatureHeadPoint(headSpec, 0.42, 0, 0.048 * S);
        const gemGeo = makeRoundedBox(0.042 * S, 0.042 * S, 0.028 * S, 0.010 * S, 1, 2.5);
        const gemMesh = markNamedPart(makeMesh('toad_brow_gem', gemGeo, matGlow));
        gemMesh.position.set(...gemPt);
        headOffset.add(gemMesh);

        for (const side of ['l', 'r']) {
            const leg = frontLegs[side];
            if (!leg) continue;
            const cuffGeo = makeConformedLimbCuff(leg, {
                segment: 'lower', yStartFrac: 0.22, yEndFrac: 0.74,
                clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S, radialSeg: 12
            });
            const cuffMesh = makeMesh(`toad_bracer_${side}`, cuffGeo, matMetal);
            leg.lowerAttachFrame.add(cuffMesh);
        }
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.seatZ, 0, L.swampGearTier >= 2 ? 0.032 * S : 0.012 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    const headTopPt = evalCreatureHeadPoint(headSpec, 0.34, 0, L.swampGearTier >= 3 ? 0.052 * S : 0.018 * S);
    addSocket('head_top', headOffset, headTopPt, [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && faceRes.jawHost) || headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) || [0, -0.04 * S, L.headLen * 0.80];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_toad_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    const avgLeg = (legMetrics.front + legMetrics.rear) * 0.5;
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(avgLeg.toFixed(4)),
            frontLegLength: Number(legMetrics.front.toFixed(4)),
            rearLegLength: Number(legMetrics.rear.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4))
        }
    });
}