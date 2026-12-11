// Asset: brachiosaurus | Pack: dinosaur | OpenPoly3D V1.0 Recipe
// Towering vinyl-chibi Brachiosaurus with sloping shoulders, domed nasal crest, S-curved skinned neck,
// 3-zone countershaded hide, columnar digitigrade legs, and tiered explorer howdah/harness.

export const meta = {
    id: 'brachiosaurus',
    name: 'Brachiosaurus',
    pack: 'dinosaur',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'animated_tail'],
    sceneTags: ['dinosaur', 'sauropod', 'brachiosaurus', 'prehistoric', 'creature', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jungle_olive', options: ['jungle_olive', 'savanna_ochre', 'volcanic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        neckLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        crestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        harnessTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Jungle Explorer',
            values: { colorway: 'jungle_olive', accentColor: '', neckLength: 1.0, crestScale: 1.0, harnessTier: 1, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Juvenile',
            values: { colorway: 'savanna_ochre', accentColor: '', neckLength: 0.85, crestScale: 0.8, harnessTier: 0, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Titan Howdah',
            values: { colorway: 'jungle_olive', accentColor: '#FF9E2C', neckLength: 1.2, crestScale: 1.3, harnessTier: 3, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Volcanic Nightwatch',
            values: { colorway: 'volcanic_slate', accentColor: '#00E5FF', neckLength: 1.05, crestScale: 1.1, harnessTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Savanna Caravan',
            values: { colorway: 'savanna_ochre', accentColor: '#FF9E2C', neckLength: 1.15, crestScale: 1.2, harnessTier: 2, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['triceratops_charger', 'stegosaurus_grazer', 'prehistoric_fern_tree', 'expedition_camp_tent'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, blendSeamNormals,
        makeConformedSaddlePad, buildSaddleBedroll, makeConformedLimbCuff,
        makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeSmoothBlob, makeCurvedPatch, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jungle_olive', 'savanna_ochre', 'volcanic_slate'], 'jungle_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const neckLength = clamp(options.neckLength, 0.85, 1.2, 1.0);
    const crestScale = clamp(options.crestScale, 0.8, 1.3, 1.0);
    const harnessTier = clampInt(options.harnessTier, 0, 3, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, neckLength, crestScale, harnessTier, nightMode, scale: S });

    const PALETTES = {
        jungle_olive: {
            hide: '#5C8250', belly: '#DFD2A8', ridge: '#3B5736', horn: '#C9B58C',
            wood: '#8F6038', leather: '#5A3A22', cloth: '#C93B4B', brass: '#D4A24C',
            iris: '#D98A2B', glow: '#FF9E2C', leaf: '#4E9A3F'
        },
        savanna_ochre: {
            hide: '#B5854B', belly: '#EFE2C0', ridge: '#7B542C', horn: '#D8C69C',
            wood: '#7E5330', leather: '#52341E', cloth: '#2F6FD6', brass: '#D4A24C',
            iris: '#5B8C3B', glow: '#FF9E2C', leaf: '#6AA148'
        },
        volcanic_slate: {
            hide: '#4E5866', belly: '#B8BFC7', ridge: '#313842', horn: '#9EA6B0',
            wood: '#6E4726', leather: '#3B2820', cloth: '#B83B4A', brass: '#B8C4D0',
            iris: '#FF9E2C', glow: '#00E5FF', leaf: '#3B8C5A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.jungle_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: 2.18 * S,
        halfL: 1.09 * S,
        chestRx: 0.48 * S,
        chestRy: 0.56 * S,
        hipY: 1.44 * S,
        frontZ: 0.64 * S,
        rearZ: -0.68 * S,
        saddleZ: 0.08 * S,
        neckH: 1.72 * S * neckLength,
        neckFwd: 0.86 * S * neckLength,
        headLen: 0.50 * S,
        craniumW: 0.24 * S,
        craniumH: 0.25 * S,
        snoutW: 0.16 * S,
        snoutH: 0.13 * S,
        crestScale,
        tailLen: 1.85 * S,
        harnessTier
    });

    const matHide = makeMat('mat_brachio_hide', 'organic_skin', {
        color: pal.hide, roughness: 0.58, metalness: 0.02, microKind: 'scales', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_brachio_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.54, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matRidge = makeMat('mat_brachio_ridge', 'secondary_trim', {
        color: pal.ridge, roughness: 0.68, metalness: 0.03, microKind: 'horn_bone'
    });
    const matHorn = makeMat('mat_brachio_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.62, metalness: 0.04, microKind: 'horn_bone'
    });
    const matLeaf = makeMat('mat_brachio_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.66, metalness: 0.02
    });
    const matLeather = makeMat('mat_brachio_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matWood = makeMat('mat_brachio_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matCloth = makeMat('mat_brachio_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_brachio_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_brachio_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matScarDecal = makeCanvasDecal('mat_brachio_scar', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(235, 214, 186, 0.82)';
        ctx.lineCap = 'round';
        for (let i = 0; i < 3; i++) {
            ctx.lineWidth = w * (0.042 - i * 0.006);
            ctx.beginPath();
            ctx.moveTo(w * (0.20 + i * 0.16), h * 0.18);
            ctx.quadraticCurveTo(w * (0.34 + i * 0.14), h * 0.52, w * (0.26 + i * 0.18), h * 0.84);
            ctx.stroke();
        }
    }, { size: 256, roughness: 0.68, metalness: 0.02 });

    const matEmblemDecal = makeCanvasDecal('mat_brachio_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.44;
        ctx.fillStyle = '#3B2820';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.fillStyle = '#EFE2C0';
        ctx.font = `bold ${Math.round(w * 0.24)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('J-04', cx, cy + h * 0.02, w * 0.68);
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jungle_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_brachio_hide) matByName.mat_brachio_hide.color.set(p.hide);
        if (matByName.mat_brachio_belly) matByName.mat_brachio_belly.color.set(p.belly);
        if (matByName.mat_brachio_ridge) matByName.mat_brachio_ridge.color.set(p.ridge);
        if (matByName.mat_brachio_horn) matByName.mat_brachio_horn.color.set(p.horn);
        if (matByName.mat_brachio_cloth) matByName.mat_brachio_cloth.color.set(p.cloth);
        if (matByName.mat_brachio_brass) matByName.mat_brachio_brass.color.set(p.brass);
        if (matByName.mat_brachio_glow) {
            matByName.mat_brachio_glow.color.set(g);
            setDayEmissive(matByName.mat_brachio_glow, g, 0.18);
            setNightEmissive(matByName.mat_brachio_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-28, 28], z: [-12, 12] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.90, 0.74, 0.10 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.06,
        sternalKeel: 0.10,
        bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.16, ribFluting: 0.06, flankTuck: 0.08, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('brachio_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 14 }), matHide));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Muscular shoulder hump & haunch mounds blended seamlessly onto torso
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, scaleX: 0.72, scaleY: 1.24, scaleZ: 1.08, amp: 0.04, seed: side === 'l' ? 11 : 17 });
        const scapMesh = makeMesh(`brachio_scapula_${side}`, scapGeo, matHide);
        scapMesh.position.set(sgn * (sFront.rx * 0.72), sFront.cy + 0.08 * S, L.frontZ - 0.04 * S);
        bodyPivot.add(scapMesh);
        blendSeamNormals(scapMesh, null, torsoMesh, null, 0.12 * S);

        const haunchGeo = makeSmoothBlob(0.21 * S, { wSeg: 10, hSeg: 8, scaleX: 0.74, scaleY: 1.12, scaleZ: 1.15, amp: 0.04, seed: side === 'l' ? 23 : 29 });
        const haunchMesh = makeMesh(`brachio_haunch_${side}`, haunchGeo, matHide);
        haunchMesh.position.set(sgn * (sRear.rx * 0.70), sRear.cy - 0.02 * S, L.rearZ + 0.02 * S);
        bodyPivot.add(haunchMesh);
        blendSeamNormals(haunchMesh, null, torsoMesh, null, 0.10 * S);
    }

    // Ventral belly scutes strictly inside [-halfL * 0.76, +halfL * 0.76]
    const bellyZList = [-0.74, -0.38, 0.0, 0.38, 0.72];
    for (const [idx, zFrac] of bellyZList.entries()) {
        const zVal = zFrac * L.halfL;
        const sl = torsoSpec.evalAtZ(zVal);
        const scuteW = sl.rx * 1.28;
        const scuteL = L.len * 0.16;
        const scuteGeo = makeCurvedPatch(scuteW, scuteL, 0.022 * S, 1.35 / S, 0.18 / S, { segX: 6, segY: 3, oval: 0.85 });
        const scuteMesh = makeMesh(`brachio_belly_scute_${idx}`, scuteGeo, matBelly);
        scuteMesh.position.set(0, sl.botY + 0.014 * S, zVal);
        scuteMesh.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(scuteMesh);
    }

    // Dorsal back osteoderms (strictly excluding |z - L.saddleZ| <= 0.22 * S for seat clearance)
    const backRidgeFracs = [-0.78, -0.58, -0.38, 0.42, 0.62, 0.78];
    for (const [idx, zFrac] of backRidgeFracs.entries()) {
        const zVal = zFrac * L.halfL;
        if (Math.abs(zVal - L.saddleZ) <= 0.22 * S) continue;
        const sl = torsoSpec.evalAtZ(zVal);
        const isChipped = idx === 3;
        const rPlate = (isChipped ? 0.068 : 0.088) * S * (0.85 + 0.15 * Math.cos(zFrac * 1.4));
        const plateGeo = makeSmoothBlob(rPlate, { wSeg: 8, hSeg: 6, scaleX: 0.52, scaleY: isChipped ? 0.68 : 1.05, scaleZ: 1.35, amp: 0.06, seed: 40 + idx });
        const plateMesh = makeMesh(`brachio_back_osteoderm_${idx}`, plateGeo, matRidge);
        plateMesh.position.set(0, sl.topY - 0.012 * S, zVal);
        plateMesh.rotation.set(-0.08 + (rand() - 0.5) * 0.06, 0, isChipped ? 0.16 : 0);
        bodyPivot.add(plateMesh);
    }

    // Asymmetric healed claw scar decal on left flank
    mountSurfaceDecal('brachio_flank_scar_l', torsoMesh, matScarDecal, [0.34 * S, 0.28 * S], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [-0.14 * S, 0.02 * S], parent: bodyPivot
    });

    // Towering S-curved skinned sauropod neck
    const headSpec = {
        headProfile: 'theropod',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.032 * S,
        browRidge: 0.055 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S,
        name: 'brachio_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.28 * S,
        rMid: 0.19 * S,
        rTip: 0.125 * S,
        aspect: 1.18,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3,
        limitsDeg: { x: [-28, 34], y: [-38, 38], z: [-18, 18] }
    });

    // Dorsal neck osteoderms via evalNeckAt (u in 0.16..0.80, never on tipBone)
    for (let i = 0; i < 6; i++) {
        const u = 0.16 + i * 0.125;
        const info = neckRes.evalNeckAt(u, -0.014 * S);
        const rNode = (0.068 - i * 0.005) * S;
        const ostGeo = makeSmoothBlob(rNode, { wSeg: 8, hSeg: 6, scaleX: 0.46, scaleY: 0.96, scaleZ: 1.32, amp: 0.05, seed: 80 + i });
        const ostMesh = makeMesh(`brachio_neck_osteoderm_${i}`, ostGeo, matRidge);
        ostMesh.position.set(...info.localPos);
        ostMesh.rotation.set(-0.28, 0, (rand() - 0.5) * 0.06);
        info.bone.add(ostMesh);
    }

    // Ventral throat scutes via evalNeckSurfaceAt(u, Math.PI, ...)
    for (let i = 0; i < 5; i++) {
        const u = 0.18 + i * 0.15;
        const info = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.012 * S);
        const scuteW = info.radius * 1.18;
        const scuteH = L.neckH * 0.14;
        const scGeo = makeCurvedPatch(scuteW, scuteH, 0.016 * S, 2.2 / S, 0.12 / S, { segX: 6, segY: 3, oval: 0.82 });
        const scMesh = makeMesh(`brachio_throat_scute_${i}`, scGeo, matBelly);
        scMesh.position.set(...info.localPos);
        scMesh.rotation.set(info.rotX + Math.PI * 0.5, 0, 0);
        info.bone.add(scMesh);
    }

    // Head, facial features, iconic Brachiosaurus domed nasal crest, and mouth fern sprig
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.22, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('brachio_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matHide, trim: matRidge, horn: matHorn, nostril: matRidge
    }, {
        faceHost: headOffset,
        archetypeRole: 'theropod',
        irisColor: pal.iris,
        pupilShape: 'round',
        hasArticulatedJaw: true,
        fangPairs: 0,
        browFierceness: 0.12
    });

    // Iconic high domed nasal crest above the eyes/snout
    const crestPt = evalCreatureHeadPoint(headSpec, 0.48, 0, 0.012 * S);
    const rCrest = 0.095 * S * L.crestScale;
    const crestGeo = makeSmoothBlob(rCrest, {
        wSeg: 12, hSeg: 10, scaleX: 0.62, scaleY: 1.28, scaleZ: 1.48, amp: 0.04, seed: 101
    });
    const crestMesh = markNamedPart(makeMesh('brachio_nasal_crest', crestGeo, matHide));
    crestMesh.position.set(0, crestPt[1] + 0.022 * S * L.crestScale, crestPt[2] + 0.01 * S);
    crestMesh.rotation.set(0.24, 0, 0);
    headOffset.add(crestMesh);

    const crestRidgeGeo = makeSmoothBlob(rCrest * 0.56, {
        wSeg: 8, hSeg: 6, scaleX: 0.36, scaleY: 0.85, scaleZ: 1.55, amp: 0.03, seed: 109
    });
    const crestRidge = makeMesh('brachio_crest_ridge', crestRidgeGeo, matRidge);
    crestRidge.position.set(0, crestPt[1] + rCrest * 0.92, crestPt[2] - 0.01 * S);
    crestRidge.rotation.set(0.28, 0, 0);
    headOffset.add(crestRidge);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rNostril = 0.022 * S * L.crestScale;
        const nosGeo = makeRoundedBox(rNostril * 0.7, rNostril * 1.1, rNostril * 1.4, rNostril * 0.35, 1, 2.4);
        const nosMesh = makeMesh(`brachio_crest_nostril_${side}`, nosGeo, matRidge);
        nosMesh.position.set(sgn * (rCrest * 0.54), crestPt[1] + rCrest * 0.42, crestPt[2] + rCrest * 0.46);
        nosMesh.rotation.set(0.18, sgn * 0.25, 0);
        headOffset.add(nosMesh);
    }

    // Subtle bioluminescent/painted crest jewel node (localized night accent)
    const crestGemGeo = makeRoundedBox(0.028 * S, 0.042 * S, 0.028 * S, 0.008 * S, 1, 2.4);
    const crestGem = makeMesh('brachio_crest_gem', crestGemGeo, matGlow);
    crestGem.position.set(0, crestPt[1] + rCrest * 0.62, crestPt[2] + rCrest * 1.16);
    crestGem.rotation.set(0.32, 0, 0);
    headOffset.add(crestGem);

    // Hero asymmetry: prehistoric fern sprig clenched on right corner of jaw
    const jawHost = (faceRes && faceRes.jawHost) || headOffset;
    const sprigGroup = K.makeGroup('brachio_fern_sprig');
    sprigGroup.position.set(-L.snoutW * 0.38, -0.025 * S, L.headLen * 0.56);
    sprigGroup.rotation.set(0.12, -0.58, -0.22);
    const stemGeo = makeRoundedBox(0.012 * S, 0.012 * S, 0.22 * S, 0.004 * S, 1, 2.2);
    const stemMesh = makeMesh('brachio_fern_stem', stemGeo, matLeaf);
    stemMesh.position.set(0, 0, 0.09 * S);
    sprigGroup.add(stemMesh);
    for (let i = 0; i < 3; i++) {
        const frondGeo = makeRoundedBox(0.068 * S, 0.012 * S, 0.036 * S, 0.005 * S, 1, 2.3);
        const frondL = makeMesh(`brachio_fern_leaf_l_${i}`, frondGeo, matLeaf);
        frondL.position.set(0.032 * S, 0.004 * S, (0.07 + i * 0.052) * S);
        frondL.rotation.set(0, 0.42, 0.14);
        sprigGroup.add(frondL);
        const frondR = makeMesh(`brachio_fern_leaf_r_${i}`, frondGeo, matLeaf);
        frondR.position.set(-0.032 * S, 0.004 * S, (0.07 + i * 0.052) * S);
        frondR.rotation.set(0, -0.42, -0.14);
        sprigGroup.add(frondR);
    }
    jawHost.add(sprigGroup);

    // 4 columnar digitigrade sauropod legs (Front +X/-X, Rear -X/+X/-X sign law)
    const deg = Math.PI / 180;
    const legDropMap = { f: 0, r: 0 };
    const legCuffTargets = [];
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 9 : -18;
        const lowerX = isFront ? -12 : 36;
        const ankleX = isFront ? 3 : -18;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.44 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.20;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.20;
        const footClearY = 0.08 * S;
        const totalDrop = (L.hipY + originY - footClearY) / Math.max(0.6, cosSum);
        legDropMap[prefix] = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matHide, {
                digitigrade: true,
                upperLen: totalDrop * 0.44,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.20,
                rTop: (isFront ? 0.185 : 0.17) * S,
                rJoint: (isFront ? 0.145 : 0.13) * S,
                rEnd: (isFront ? 0.125 : 0.115) * S,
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
            legCuffTargets.push({ prefix, side, leg });

            const foot = makeSculptedPawOrHoof(`foot_${prefix}${side}`, 'dino_three_toe', {
                primary: matHide, claw: matHorn, pad: matBelly
            }, { scale: S * 1.48 });
            foot.position.set(...leg.footLocalPos);
            foot.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(foot);
        }
    }

    // Long counterbalancing sauropod tail with dorsal osteoderms
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S,
        style: 'terrestrial',
        name: 'brachio_tail',
        zAttach: -L.halfL * 0.80,
        points: [
            [0, 0, 0],
            [0, -0.08 * S, -L.tailLen * 0.34],
            [0, -0.14 * S, -L.tailLen * 0.68],
            [0, -0.06 * S, -L.tailLen]
        ],
        radii: [0.24 * S, 0.16 * S, 0.095 * S, 0.036 * S],
        boneCount: 3,
        bonePrefix: 'tail',
        tubularSeg: 18,
        radialSeg: 10
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-22, 26], y: [-34, 34] }
        });
    }
    for (let i = 0; i < 4; i++) {
        const boneIdx = Math.min(tailRes.bones.length - 2, Math.floor(i / 2));
        const hostBone = tailRes.bones[boneIdx];
        const rTailOst = (0.064 - i * 0.011) * S;
        const tOstGeo = makeSmoothBlob(rTailOst, { wSeg: 8, hSeg: 6, scaleX: 0.44, scaleY: 0.88, scaleZ: 1.4, amp: 0.05, seed: 130 + i });
        const tOst = makeMesh(`brachio_tail_osteoderm_${i}`, tOstGeo, matRidge);
        tOst.position.set(0, (0.16 - i * 0.025) * S, -(0.12 + (i % 2) * 0.24) * S);
        hostBone.add(tOst);
    }

    // Structure tiers: 0 = Wild, 1 = Explorer Saddle & Bedroll, 2 = Timber Howdah + Lantern, 3 = Armored Platform + Leg Cuffs
    if (L.harnessTier >= 1) {
        const saddlePadGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.32 * S, L.saddleZ + 0.32 * S, {
            thickness: 0.030 * S, clearance: 0.010 * S, spanAngleDeg: 106
        });
        bodyPivot.add(markNamedPart(makeMesh('brachio_saddle_pad', saddlePadGeo, matLeather)));

        // Girth strap belt wrapping under belly at saddleZ
        const girthGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.07 * S, L.saddleZ + 0.07 * S, {
            thickness: 0.024 * S, clearance: 0.018 * S, spanAngleDeg: 165
        });
        bodyPivot.add(makeMesh('brachio_girth_strap', girthGeo, matBrass));

        // Right-side conformed expedition bedroll behind saddle
        buildSaddleBedroll('brachio_bedroll_r', torsoSpec, {
            cloth: matCloth, strap: matLeather, buckle: matBrass
        }, {
            scale: S * 1.15, zCenter: L.saddleZ - 0.36 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Left-side leather expedition satchel with circular emblem decal
        const satchelFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.30 * S, 1.05, 0.048 * S);
        const satchelGeo = makeRoundedBox(0.11 * S, 0.22 * S, 0.26 * S, 0.022 * S, 1, 2.3);
        const satchelMesh = markNamedPart(makeMesh('brachio_satchel_l', satchelGeo, matLeather));
        satchelMesh.position.set(...satchelFrame.pos);
        satchelMesh.rotation.set(...satchelFrame.rotLongitudinal);
        bodyPivot.add(satchelMesh);
        mountSurfaceDecal('brachio_satchel_emblem', satchelMesh, matEmblemDecal, [0.15 * S, 0.15 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045, parent: satchelMesh
        });

        // Swinging stirrups
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [
                sgn * (sMid.rx + 0.025 * S), sMid.cy + 0.08 * S, L.saddleZ + 0.08 * S
            ], {
                role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
            });
            const strapMesh = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.032 * S, 0.42 * S, 0.045 * S, 0.008 * S, 1, 2.2), matLeather);
            strapMesh.position.set(0, -0.21 * S, 0);
            stPivot.add(strapMesh);
            const ironMesh = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.042 * S, 0.11 * S, 0.12 * S, 0.012 * S, 1, 2.4), matBrass);
            ironMesh.position.set(0, -0.44 * S, 0);
            stPivot.add(ironMesh);
            addSocket(`stirrup_${side}`, stPivot, [0, -0.46 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        }
    }

    if (L.harnessTier >= 2) {
        const deckY = sMid.topY + 0.055 * S;
        const deckW = sMid.rx * 1.48;
        const deckL = 0.64 * S;
        const deckMesh = markNamedPart(makeMesh('brachio_howdah_deck', makeRoundedBox(deckW, 0.055 * S, deckL, 0.014 * S, 1, 2.2), matWood));
        deckMesh.position.set(0, deckY, L.saddleZ);
        bodyPivot.add(deckMesh);

        // 4 timber corner posts + perimeter rails (stepped >= 10mm from deck edge)
        const postX = deckW * 0.43;
        const postZ = deckL * 0.42;
        const postH = 0.34 * S;
        for (const [sx, sTag] of [[1, 'l'], [-1, 'r']]) {
            for (const [sz, zTag] of [[1, 'f'], [-1, 'b']]) {
                const post = makeMesh(`brachio_howdah_post_${sTag}${zTag}`, makeRoundedBox(0.052 * S, postH, 0.052 * S, 0.010 * S, 1, 2.2), matWood);
                post.position.set(sx * postX, deckY + postH * 0.5 + 0.018 * S, L.saddleZ + sz * postZ);
                bodyPivot.add(post);
            }
            const sideRail = makeMesh(`brachio_howdah_rail_${sTag}`, makeRoundedBox(0.040 * S, 0.044 * S, deckL * 0.90, 0.008 * S, 1, 2.2), matWood);
            sideRail.position.set(sx * postX, deckY + postH * 0.86, L.saddleZ);
            bodyPivot.add(sideRail);
        }
        const rearRail = makeMesh('brachio_howdah_rail_rear', makeRoundedBox(deckW * 0.90, 0.048 * S, 0.042 * S, 0.008 * S, 1, 2.2), matBrass);
        rearRail.position.set(0, deckY + postH * 0.88, L.saddleZ - postZ);
        bodyPivot.add(rearRail);

        // Asymmetric hanging bronze expedition lantern on front-left post
        const lanternX = postX + 0.09 * S;
        const lanternY = deckY + postH * 0.78;
        const lanternZ = L.saddleZ + postZ + 0.05 * S;
        makeStrutBetween('brachio_lantern_arm', [postX, lanternY + 0.06 * S, L.saddleZ + postZ], [lanternX, lanternY + 0.06 * S, lanternZ], 0.014 * S, matBrass, {
            embed: 0.015 * S, parent: bodyPivot
        });
        const lanternCapGeo = makeLatheProfile([[0, 0.065 * S], [0.055 * S, 0.03 * S], [0.062 * S, 0], [0, 0]], 10);
        const lanternCap = makeMesh('brachio_lantern_cap', lanternCapGeo, matBrass);
        lanternCap.position.set(lanternX, lanternY + 0.015 * S, lanternZ);
        bodyPivot.add(lanternCap);
        const lanternCore = makeMesh('brachio_lantern_core', makeRoundedBox(0.068 * S, 0.095 * S, 0.068 * S, 0.018 * S, 1, 2.4), matGlow);
        lanternCore.position.set(lanternX, lanternY - 0.035 * S, lanternZ);
        bodyPivot.add(lanternCore);
        const lanternBase = makeMesh('brachio_lantern_base', makeRoundedBox(0.088 * S, 0.024 * S, 0.088 * S, 0.006 * S, 1, 2.2), matBrass);
        lanternBase.position.set(lanternX, lanternY - 0.092 * S, lanternZ);
        bodyPivot.add(lanternBase);
    }

    if (L.harnessTier >= 3) {
        const deckY = sMid.topY + 0.055 * S;
        const deckW = sMid.rx * 1.48;
        const deckL = 0.64 * S;
        // Side armor skirts + cloth expedition banners
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const skirt = makeMesh(`brachio_howdah_armor_${side}`, makeRoundedBox(0.036 * S, 0.18 * S, deckL * 0.84, 0.008 * S, 1, 2.2), matBrass);
            skirt.position.set(sgn * (deckW * 0.48), deckY + 0.14 * S, L.saddleZ);
            bodyPivot.add(skirt);

            const banner = makeMesh(`brachio_banner_${side}`, makeRoundedBox(0.018 * S, 0.34 * S, 0.24 * S, 0.006 * S, 1, 2.2), matCloth);
            banner.position.set(sgn * (deckW * 0.51), deckY - 0.12 * S, L.saddleZ + 0.04 * S);
            banner.rotation.set(0, 0, sgn * 0.14);
            bodyPivot.add(banner);
        }

        // Conformed brass ankle cuffs on front legs
        for (const item of legCuffTargets) {
            if (item.prefix !== 'f') continue;
            const cuffGeo = makeConformedLimbCuff(item.leg, {
                segment: 'lower', yStartFrac: 0.25, yEndFrac: 0.72, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.010 * S
            });
            const cuffMesh = makeMesh(`brachio_leg_cuff_${item.prefix}${item.side}`, cuffGeo, matBrass);
            item.leg.lowerAttachFrame.add(cuffMesh);
        }

        // Brass neck collar ring on lower neck bone
        const collarInfo = neckRes.evalNeckAt(0.24, 0);
        const collarGeo = makeLatheProfile([
            [0.24 * S, -0.04 * S], [0.275 * S, -0.03 * S], [0.285 * S, 0], [0.275 * S, 0.03 * S], [0.24 * S, 0.04 * S], [0.24 * S, -0.04 * S]
        ], 14);
        const collarMesh = makeMesh('brachio_neck_collar', collarGeo, matBrass);
        collarMesh.position.set(0, collarInfo.localPos[1] - 0.18 * S, collarInfo.localPos[2]);
        collarMesh.rotation.set(0.45, 0, 0);
        neckRes.bones[0].add(collarMesh);
    }

    // Standard quadruped_creature sockets
    const seatSurfaceOffset = L.harnessTier >= 2 ? 0.09 * S : (L.harnessTier >= 1 ? 0.042 * S : 0.025 * S);
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, seatSurfaceOffset);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, crestPt[1] + rCrest * 1.32, crestPt[2]], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawHost, [0, -0.02 * S, L.headLen * 0.76], [0, 0, 0], { accepts: ['vfx_breath'] });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bagPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.28 * S, sgn * 1.15, 0.04 * S);
        addSocket(`saddlebag_${side}`, bodyPivot, bagPt, [0, sgn * Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    }

    // Analytical colliders (4 primitives)
    addAutoCollider(torsoMesh, { name: 'col_brachio_torso', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(neckRes.neckRig.mesh, { name: 'col_brachio_neck', type: 'capsule', parentNode: neckRes.neckPivot, layer: 'creature', axis: 'y' });
    addAutoCollider(headMesh, { name: 'col_brachio_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });
    addAutoCollider(tailRes.mesh, { name: 'col_brachio_tail', type: 'capsule', parentNode: tailRes.tailPivot, layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((legDropMap.f + legDropMap.r) * 0.5).toFixed(4)),
            frontLegLength: Number(legDropMap.f.toFixed(4)),
            rearLegLength: Number(legDropMap.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.46 * S).toFixed(4))
        }
    });
}