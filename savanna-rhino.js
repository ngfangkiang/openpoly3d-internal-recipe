// Asset: savanna_rhino | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_mount) | Rig: quadruped_creature
// Vinyl-stylized heavy savanna rhinoceros with dermal armor folds, twin horns & tiered barding

export const meta = {
    id: 'savanna_rhino',
    name: 'Savanna Rhino',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wild_creature', 'rideable_mount', 'equippable_sockets'],
    sceneTags: ['rhino', 'rhinoceros', 'savanna', 'wildlife', 'quadruped', 'pachyderm'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'slate_savanna', options: ['slate_savanna', 'red_earth_bull', 'albino_titan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.56, min: 1.38, max: 1.74, step: 0.06 },
        hornScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.45, step: 0.1 },
        armorTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Savanna Bull', values: { colorway: 'slate_savanna', accentColor: '', bodyLength: 1.56, hornScale: 1.0, armorTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Calf', values: { colorway: 'slate_savanna', accentColor: '', bodyLength: 1.38, hornScale: 0.75, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Siege Behemoth', values: { colorway: 'red_earth_bull', accentColor: '', bodyLength: 1.74, hornScale: 1.35, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Spirit Titan', values: { colorway: 'albino_titan', accentColor: '#00E5FF', bodyLength: 1.58, hornScale: 1.15, armorTier: 2, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Red Earth Charger', values: { colorway: 'red_earth_bull', accentColor: '#FF9E2C', bodyLength: 1.62, hornScale: 1.25, armorTier: 2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['savanna_acacia_tree', 'savanna_elephant', 'safari_ranger', 'savanna_watering_hole'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, blendSeamNormals,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['slate_savanna', 'red_earth_bull', 'albino_titan'], 'slate_savanna');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.38, 1.74, 1.56);
    const hornScale = clamp(options.hornScale, 0.65, 1.45, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        slate_savanna: {
            hide: '#69707A', belly: '#8C8980', fold: '#4E545E', horn: '#DDD2BC',
            leather: '#6A4428', cloth: '#C45B3B', armor: '#4B525C', metal: '#D4A24C', glow: '#FF9E2C'
        },
        red_earth_bull: {
            hide: '#7B5F52', belly: '#A38B7A', fold: '#584239', horn: '#E6D8BE',
            leather: '#52341F', cloth: '#3B7A57', armor: '#3E434C', metal: '#DFAA4E', glow: '#FF9E2C'
        },
        albino_titan: {
            hide: '#CFCBC2', belly: '#E5E0D5', fold: '#A8A298', horn: '#F2EBD9',
            leather: '#5D402C', cloth: '#2F6FD6', armor: '#687382', metal: '#E0B85A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.slate_savanna;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.38 * S,
        chestRy: 0.41 * S,
        hipY: 0.78 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        saddleZ: 0.02 * S,
        headLen: 0.60 * S,
        craniumW: 0.30 * S,
        craniumH: 0.31 * S,
        snoutW: 0.19 * S,
        snoutH: 0.18 * S,
        neckH: 0.22 * S,
        neckFwd: 0.28 * S,
        headPitch: 0.36,
        hornMainLen: 0.38 * hornScale * S,
        hornBackLen: 0.15 * hornScale * S,
        rHornBase: 0.068 * S,
        rHornBackBase: 0.044 * S,
        rLegTop: 0.145 * S,
        rLegJoint: 0.106 * S,
        rLegEnd: 0.090 * S
    });

    const matHide = makeMat('mat_rhino_hide', 'organic_skin', {
        color: pal.hide, roughness: 0.78, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_rhino_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.82, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matFold = makeMat('mat_rhino_fold', 'secondary_trim', {
        color: pal.fold, roughness: 0.86, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matHorn = makeMat('mat_rhino_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_rhino_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather', aoMode: 'warm'
    });
    const matCloth = makeMat('mat_rhino_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matArmor = makeMat('mat_rhino_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matMetal = makeMat('mat_rhino_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matGlow = makeMat('mat_rhino_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_savanna_crest', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = '#342A24';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.metal;
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang - 0.14) * r * 0.36, cy + Math.sin(ang - 0.14) * r * 0.36);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.76, cy + Math.sin(ang) * r * 0.76);
            ctx.lineTo(cx + Math.cos(ang + 0.14) * r * 0.36, cy + Math.sin(ang + 0.14) * r * 0.36);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.slate_savanna;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rhino_hide) matByName.mat_rhino_hide.color.set(p.hide);
        if (matByName.mat_rhino_belly) matByName.mat_rhino_belly.color.set(p.belly);
        if (matByName.mat_rhino_fold) matByName.mat_rhino_fold.color.set(p.fold);
        if (matByName.mat_rhino_horn) matByName.mat_rhino_horn.color.set(p.horn);
        if (matByName.mat_rhino_leather) matByName.mat_rhino_leather.color.set(p.leather);
        if (matByName.mat_rhino_cloth) matByName.mat_rhino_cloth.color.set(p.cloth);
        if (matByName.mat_rhino_armor) matByName.mat_rhino_armor.color.set(p.armor);
        if (matByName.mat_rhino_metal) matByName.mat_rhino_metal.color.set(p.metal);
        if (matByName.mat_rhino_glow) {
            matByName.mat_rhino_glow.color.set(g);
            setDayEmissive(matByName.mat_rhino_glow, g, 0.18);
            setNightEmissive(matByName.mat_rhino_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-30, 30], z: [-12, 12] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.94, 0.92, 0.03 * S, {
        dorsalRidge: 0.07, sternalKeel: 0.08, bellyFlat: 0.12,
        muscleProfile: { pectoralBulge: 0.18, ribFluting: 0.06, flankTuck: 0.06, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('rhino_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matHide));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Muscular shoulder hump & static scapula/haunch masses blended into torso
    const humpGeo = makeSmoothBlob(0.22 * S, { wSeg: 12, hSeg: 10, amp: 0.05, scaleX: 1.18, scaleY: 0.72, scaleZ: 1.25, seed: 11 });
    const humpMesh = makeMesh('rhino_shoulder_hump', humpGeo, matHide);
    humpMesh.position.set(0, sFront.topY - 0.055 * S, L.frontZ + 0.03 * S);
    bodyPivot.add(humpMesh);
    blendSeamNormals(humpMesh, null, torsoMesh, null, 0.08 * S);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.72, scaleY: 1.15, scaleZ: 1.10, seed: side === 'l' ? 21 : 22 });
        const scapMesh = makeMesh(`rhino_scapula_${side}`, scapGeo, matHide);
        scapMesh.position.set(sgn * (sFront.rx * 0.74), sFront.cy + 0.04 * S, L.frontZ);
        bodyPivot.add(scapMesh);
        blendSeamNormals(scapMesh, null, torsoMesh, null, 0.07 * S);

        const haunchGeo = makeSmoothBlob(0.17 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.74, scaleY: 1.10, scaleZ: 1.16, seed: side === 'l' ? 31 : 32 });
        const haunchMesh = makeMesh(`rhino_haunch_${side}`, haunchGeo, matHide);
        haunchMesh.position.set(sgn * (sRear.rx * 0.74), sRear.cy + 0.03 * S, L.rearZ);
        bodyPivot.add(haunchMesh);
        blendSeamNormals(haunchMesh, null, torsoMesh, null, 0.07 * S);
    }

    // Countershaded lighter ventral belly patch
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.18, L.len * 0.62, 0.016 * S, 1.45 / S, 0.35 / S, { segX: 6, segY: 3, oval: 0.85 });
    const bellyMesh = makeMesh('rhino_belly_patch', bellyGeo, matBelly);
    bellyMesh.position.set(0, sMid.botY + 0.014 * S, 0);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyMesh);

    // Signature rhino dermal armor folds (shoulder plate, flank crease & rump plate)
    const foldShoulder = makeMesh('rhino_dermal_shoulder', makeConformedSaddlePad(torsoSpec, L.frontZ - 0.16 * S, L.frontZ + 0.18 * S, {
        segZ: 8, segA: 14, spanAngleDeg: 142, thickness: 0.016 * S, clearance: 0.008 * S
    }), matFold);
    bodyPivot.add(foldShoulder);

    const foldRump = makeMesh('rhino_dermal_rump', makeConformedSaddlePad(torsoSpec, L.rearZ - 0.18 * S, L.rearZ + 0.14 * S, {
        segZ: 8, segA: 14, spanAngleDeg: 138, thickness: 0.016 * S, clearance: 0.008 * S
    }), matFold);
    bodyPivot.add(foldRump);

    for (const [tag, zFold] of [['front', L.frontZ - 0.15 * S], ['rear', L.rearZ + 0.13 * S]]) {
        const ribPts = [];
        for (let i = 0; i <= 8; i++) {
            const ang = -Math.PI * 0.68 + (i / 8) * Math.PI * 1.36;
            ribPts.push(torsoSpec.evalSurfaceAt(zFold, ang, 0.011 * S));
        }
        const ribGeo = makeTaperedTube(ribPts, [0.012 * S, 0.022 * S, 0.012 * S], 14, 7);
        bodyPivot.add(makeMesh(`rhino_skin_crease_${tag}`, ribGeo, matFold));
    }

    // Neck & heavy low-slung rhino head
    const headSpec = {
        headProfile: 'default', headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: L.snoutW, snoutH: L.snoutH, snoutDrop: 0.042 * S, browRidge: 0.036 * S, cheekboneFlare: 0.028 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S, name: 'rhino_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.23 * S, rMid: 0.20 * S, rTip: 0.175 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    // Ventral neck dewlap folds via evalNeckSurfaceAt
    for (let i = 0; i < 2; i++) {
        const u = 0.28 + i * 0.34;
        const info = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.008 * S);
        const dewGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.35, scaleY: 0.55, scaleZ: 0.85, seed: 41 + i });
        const dewMesh = makeMesh(`rhino_dewlap_${i}`, dewGeo, matFold);
        dewMesh.position.set(...info.localPos);
        dewMesh.rotation.x = info.rotX;
        info.bone.add(dewMesh);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 28], y: [-35, 35], z: [-15, 15] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('rhino_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matHide, primary: matHide, trim: matFold, nostril: matFold, horn: matHorn
    }, {
        faceHost: headOffset, archetypeRole: 'default', pupilShape: 'round',
        browFierceness: 0.55, hasArticulatedJaw: true, fangPairs: 0, skipNose: true
    });

    // Sculpted prehensile rhino upper lip & flared nostrils
    const lipPt = evalCreatureHeadPoint(headSpec, 0.94, 0, -0.010 * S);
    const lipGeo = makeSmoothBlob(0.072 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.92, seed: 51 });
    const lipMesh = makeMesh('rhino_upper_lip', lipGeo, matFold);
    lipMesh.position.set(lipPt[0], lipPt[1] - 0.025 * S, lipPt[2] + 0.015 * S);
    headOffset.add(lipMesh);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nosPt = evalCreatureHeadPoint(headSpec, 0.88, sgn * 36, -0.008 * S);
        const nosGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.85, scaleY: 0.75, scaleZ: 1.2, seed: side === 'l' ? 52 : 53 });
        const nosMesh = makeMesh(`rhino_nostril_${side}`, nosGeo, matFold);
        nosMesh.position.set(...nosPt);
        headOffset.add(nosMesh);
    }

    // Iconic twin curved keratin horns
    const mainBase = evalCreatureHeadPoint(headSpec, 0.80, 0, -0.016 * S);
    const mainHornPts = [
        [mainBase[0], mainBase[1] - 0.022 * S, mainBase[2] - 0.008 * S],
        [mainBase[0], mainBase[1] + L.hornMainLen * 0.34, mainBase[2] + L.hornMainLen * 0.22],
        [mainBase[0], mainBase[1] + L.hornMainLen * 0.72, mainBase[2] + L.hornMainLen * 0.24],
        [mainBase[0], mainBase[1] + L.hornMainLen, mainBase[2] + L.hornMainLen * 0.08]
    ];
    const mainHornMesh = markNamedPart(makeMesh('rhino_horn_main', makeTaperedTube(
        mainHornPts, [L.rHornBase * 1.08, L.rHornBase * 0.76, L.rHornBase * 0.42, 0.008 * S], 14, 10
    ), matHorn));
    headOffset.add(mainHornMesh);

    const hornCollarGeo = makeLatheProfile([
        [0, 0], [L.rHornBase * 1.16, 0.004 * S], [L.rHornBase * 1.24, 0.022 * S],
        [L.rHornBase * 1.04, 0.042 * S], [0, 0.044 * S]
    ], 12);
    const hornCollar = makeMesh('rhino_horn_collar', hornCollarGeo, matFold);
    hornCollar.position.set(mainBase[0], mainBase[1] - 0.012 * S, mainBase[2]);
    hornCollar.rotation.x = 0.24;
    headOffset.add(hornCollar);

    // Hero Asymmetric Accent #1: battle-scarred brass horn band (tilted slightly)
    const scarBandGeo = makeLatheProfile([
        [0, 0], [L.rHornBase * 0.90, 0.002 * S], [L.rHornBase * 0.94, 0.016 * S],
        [L.rHornBase * 0.86, 0.028 * S], [0, 0.030 * S]
    ], 12);
    const scarBand = makeMesh('rhino_horn_scar_band', scarBandGeo, matMetal);
    scarBand.position.set(mainBase[0] + 0.003 * S, mainBase[1] + L.hornMainLen * 0.26, mainBase[2] + L.hornMainLen * 0.16);
    scarBand.rotation.set(0.32, 0, 0.09);
    headOffset.add(scarBand);

    const backBase = evalCreatureHeadPoint(headSpec, 0.54, 0, -0.016 * S);
    const backHornPts = [
        [backBase[0], backBase[1] - 0.018 * S, backBase[2]],
        [backBase[0], backBase[1] + L.hornBackLen * 0.55, backBase[2] + L.hornBackLen * 0.14],
        [backBase[0], backBase[1] + L.hornBackLen, backBase[2] - L.hornBackLen * 0.06]
    ];
    const backHornMesh = markNamedPart(makeMesh('rhino_horn_rear', makeTaperedTube(
        backHornPts, [L.rHornBackBase * 1.06, L.rHornBackBase * 0.66, 0.007 * S], 10, 8
    ), matHorn));
    headOffset.add(backHornMesh);

    // Tubular cupped rhino ears with counter-pitch so they stand alert
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.16, sgn * 56, -0.014 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-18, 22], z: [-20, 20] }
        }));
        const earOff = makeBoneOffset(earPivot, `ear_${side}_offset`, [-L.headPitch * 0.68, sgn * 0.22, -sgn * 0.36], [0, 0, 0], { isPreview: false });
        const earGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0.006 * S], [0.044 * S, 0.065 * S], [0.040 * S, 0.115 * S], [0.016 * S, 0.142 * S], [0, 0.146 * S]
        ], 10, [1.0, 1.0, 0.62]);
        earOff.add(makeMesh(`rhino_ear_${side}`, earGeo, matHide));
        const innerEarGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 0.9, scaleY: 1.75, scaleZ: 0.35, seed: side === 'l' ? 61 : 62 });
        const innerEar = makeMesh(`rhino_ear_inner_${side}`, innerEarGeo, matFold);
        innerEar.position.set(0, 0.072 * S, 0.016 * S);
        earOff.add(innerEar);
        if (side === 'l') {
            const tagMesh = makeMesh('rhino_ear_tag_l', makeRoundedBox(0.022 * S, 0.030 * S, 0.008 * S, 0.003 * S, 1, 2.2), matMetal);
            tagMesh.position.set(0.030 * S, 0.088 * S, 0.012 * S);
            tagMesh.rotation.z = -0.25;
            earOff.add(tagMesh);
        }
    }

    // Four heavy skinned quadruped legs obeying exact +X rotation sign law
    const deg = Math.PI / 180;
    const legAnkleRefs = [];
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 8 : -16;
        const lowerX = isFront ? -10 : 34;
        const ankleX = isFront ? 2 : -18;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.44 + Math.cos(a2) * 0.34 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.068 * S) / Math.max(0.6, cosSum);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matHide, {
                digitigrade: true,
                upperLen: totalDrop * 0.44,
                lowerLen: totalDrop * 0.34,
                tarsusLen: totalDrop * 0.22,
                rTop: L.rLegTop,
                rJoint: L.rLegJoint,
                rEnd: L.rLegEnd,
                chubbyFlare: 0.18,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.68), originY, zPos],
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

            // Heavy pachyderm knee skin-fold cuff
            const foldCuffGeo = makeConformedLimbCuff(leg, {
                segment: 'lower', yStartFrac: 0.04, yEndFrac: 0.32,
                clearance: 0.010 * S, flareTop: 0.014 * S, flareBot: 0.008 * S, radialSeg: 10
            });
            leg.lowerAttachFrame.add(makeMesh(`rhino_knee_fold_${prefix}${side}`, foldCuffGeo, matFold));

            if (armorTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.34, yEndFrac: 0.86,
                    clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.012 * S, radialSeg: 10
                });
                leg.lowerAttachFrame.add(makeMesh(`rhino_greave_${prefix}${side}`, greaveGeo, matArmor));
            }

            const foot = makeSculptedPawOrHoof(`foot_${prefix}${side}`, 'dino_three_toe', {
                primary: matHide, skin: matFold, claw: matHorn, pad: matFold
            }, { scale: S * 1.18 });
            foot.position.set(...leg.footLocalPos);
            foot.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(foot);
            legAnkleRefs.push({ prefix, side, totalDrop });
        }
    }

    // Skinned rhino tail with terminal hair tuft
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S, style: 'terrestrial', name: 'rhino_tail',
        points: [[0, 0, 0], [0, -0.14 * S, -0.11 * S], [0, -0.34 * S, -0.14 * S]],
        radii: [0.046 * S, 0.032 * S, 0.020 * S], boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tuftGeo = makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.82, scaleY: 1.55, scaleZ: 0.72, seed: 71 });
    const tuftMesh = makeMesh('rhino_tail_tuft', tuftGeo, matFold);
    tuftMesh.position.set(0, -0.028 * S, 0);
    tailRes.tipBone.add(tuftMesh);

    // Tiered expedition tack, asymmetric flank gear & barding (armorTier 1..3)
    if (armorTier >= 1) {
        const saddlePad = markNamedPart(makeMesh('rhino_saddle_pad', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.22 * S, L.saddleZ + 0.20 * S, {
            segZ: 8, segA: 14, spanAngleDeg: 118, thickness: 0.022 * S, clearance: 0.016 * S
        }), matLeather));
        bodyPivot.add(saddlePad);

        const clothBlanket = makeMesh('rhino_saddle_blanket', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.25 * S, L.saddleZ + 0.23 * S, {
            segZ: 8, segA: 14, spanAngleDeg: 132, thickness: 0.010 * S, clearance: 0.006 * S
        }), matCloth);
        bodyPivot.add(clothBlanket);

        // Hero Asymmetric Accent #2: right-flank expedition bedroll + left-flank ranger satchel
        buildSaddleBedroll('rhino_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matMetal }, {
            scale: S, zCenter: L.saddleZ - 0.22 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const satFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.06 * S, Math.PI * 0.44, 0.036 * S);
        const satGeo = makeRoundedBox(0.085 * S, 0.16 * S, 0.18 * S, 0.018 * S, 2, 2.3);
        const satMesh = makeMesh('rhino_satchel_l', satGeo, matLeather);
        satMesh.position.set(...satFrame.pos);
        satMesh.rotation.set(satFrame.rotLongitudinal[0], satFrame.rotLongitudinal[1], satFrame.rotLongitudinal[2] + (rand() - 0.5) * 0.04);
        bodyPivot.add(satMesh);

        const claspMesh = makeMesh('rhino_satchel_clasp_l', makeRoundedBox(0.018 * S, 0.038 * S, 0.042 * S, 0.005 * S, 1, 2.2), matMetal);
        claspMesh.position.set(0.042 * S, -0.012 * S, 0);
        satMesh.add(claspMesh);

        // Brass bridle rings on snout sides
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const ringPt = evalCreatureHeadPoint(headSpec, 0.72, sgn * 72, 0.006 * S);
            const ringMesh = makeMesh(`rhino_bridle_ring_${side}`, makeRoundedBox(0.018 * S, 0.044 * S, 0.044 * S, 0.008 * S, 1, 2.4), matMetal);
            ringMesh.position.set(...ringPt);
            headOffset.add(ringMesh);
        }
    }

    if (armorTier >= 2) {
        // Conformed forehead chamfron starting cleanly behind the rear horn
        const chamfronMesh = markNamedPart(makeMesh('rhino_chamfron', makeConformedHeadArmor(headSpec, {
            tStart: 0.08, tEnd: 0.44, segZ: 6, segA: 10, spanAngleDeg: 72, thickness: 0.016 * S, clearance: 0.014 * S, crestHeight: 0.012 * S
        }), matArmor));
        headOffset.add(chamfronMesh);

        // Localized glowing brow rune gem cleared above the chamfron
        const browPt = evalCreatureHeadPoint(headSpec, 0.28, 0, 0.046 * S);
        const browBezel = makeMesh('rhino_brow_bezel', makeRoundedBox(0.056 * S, 0.056 * S, 0.022 * S, 0.010 * S, 1, 2.4), matMetal);
        browBezel.position.set(...browPt);
        browBezel.rotation.x = -0.35;
        headOffset.add(browBezel);

        const browGem = makeMesh('rhino_brow_gem', makeRoundedBox(0.034 * S, 0.034 * S, 0.022 * S, 0.008 * S, 1, 2.5), matGlow);
        browGem.position.set(0, 0, 0.008 * S);
        browBezel.add(browGem);

        // Forged shoulder barding plates + circular savanna crest decals
        const shPlate = markNamedPart(makeMesh('rhino_barding_shoulder', makeConformedSaddlePad(torsoSpec, L.frontZ - 0.14 * S, L.frontZ + 0.16 * S, {
            segZ: 6, segA: 14, spanAngleDeg: 132, thickness: 0.018 * S, clearance: 0.024 * S
        }), matArmor));
        bodyPivot.add(shPlate);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const bossFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.02 * S, sgn * Math.PI * 0.44, 0.044 * S);
            const bossGeo = makeLatheProfile([
                [0, 0], [0.068 * S, 0.002 * S], [0.062 * S, 0.016 * S], [0, 0.018 * S]
            ], 14);
            const bossMesh = makeMesh(`rhino_shoulder_boss_${side}`, bossGeo, matMetal);
            bossMesh.position.set(...bossFrame.pos);
            bossMesh.rotation.z = -sgn * Math.PI * 0.5;
            bodyPivot.add(bossMesh);
            mountSurfaceDecal(`rhino_crest_decal_${side}`, bossMesh, decalCrest, [0.105 * S, 0.105 * S], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045
            });
        }
    }

    if (armorTier >= 3) {
        const rumpPlate = markNamedPart(makeMesh('rhino_barding_rump', makeConformedSaddlePad(torsoSpec, L.rearZ - 0.16 * S, L.rearZ + 0.12 * S, {
            segZ: 6, segA: 14, spanAngleDeg: 128, thickness: 0.018 * S, clearance: 0.024 * S
        }), matArmor));
        bodyPivot.add(rumpPlate);

        // Horn rune ring & glowing inlay
        const hornRuneGeo = makeLatheProfile([
            [0, 0], [L.rHornBase * 0.68, 0.002 * S], [L.rHornBase * 0.72, 0.014 * S], [L.rHornBase * 0.64, 0.024 * S], [0, 0.026 * S]
        ], 12);
        const hornRune = makeMesh('rhino_horn_rune_ring', hornRuneGeo, matGlow);
        hornRune.position.set(mainBase[0], mainBase[1] + L.hornMainLen * 0.52, mainBase[2] + L.hornMainLen * 0.23);
        hornRune.rotation.x = 0.22;
        headOffset.add(hornRune);

        // Rear cantle savanna lantern positioned well behind rider seat (|z - saddleZ| = 0.32*S > 0.14*S)
        const postPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.32 * S, 0, 0.028 * S);
        const postMesh = makeMesh('rhino_cantle_post', makeRoundedBox(0.044 * S, 0.18 * S, 0.044 * S, 0.008 * S, 1, 2.2), matMetal);
        postMesh.position.set(postPt[0], postPt[1] + 0.075 * S, postPt[2]);
        bodyPivot.add(postMesh);

        const lanternCore = makeMesh('rhino_cantle_lantern', makeSmoothBlob(0.046 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.0, scaleY: 1.2, scaleZ: 1.0, seed: 81 }), matGlow);
        lanternCore.position.set(0, 0.115 * S, 0);
        postMesh.add(lanternCore);

        const lanternCap = makeMesh('rhino_cantle_cap', makeLatheProfile([
            [0, 0], [0.062 * S, 0.004 * S], [0.042 * S, 0.028 * S], [0, 0.042 * S]
        ], 10), matMetal);
        lanternCap.position.set(0, 0.155 * S, 0);
        postMesh.add(lanternCap);
    }

    // Standard quadruped_creature sockets & dynamic stirrups
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (armorTier >= 1 ? 0.044 : 0.018) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.025 * S), sMid.cy + 0.06 * S, L.saddleZ + 0.04 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        if (armorTier >= 1) {
            const strapMesh = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.022 * S, 0.28 * S, 0.032 * S, 0.006 * S, 1, 2.2), matLeather);
            strapMesh.position.set(0, -0.14 * S, 0);
            stPivot.add(strapMesh);
            const ironMesh = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.030 * S, 0.095 * S, 0.088 * S, 0.010 * S, 1, 2.6), matMetal);
            ironMesh.position.set(0, -0.29 * S, 0);
            stPivot.add(ironMesh);
        }
        addSocket(`stirrup_${side}`, stPivot, [0, -0.30 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, evalCreatureHeadPoint(headSpec, 0.72, sgn * 72, 0.014 * S), [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, torsoSpec.evalSurfaceAt(L.saddleZ - 0.14 * S, sgn * Math.PI * 0.45, 0.04 * S), [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    const crownPt = evalCreatureHeadPoint(headSpec, 0.22, 0, 0.025 * S);
    addSocket('head_top', headOffset, crownPt, [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && faceRes.jawHost) ? faceRes.jawHost : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.06 * S, L.headLen * 0.84];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(bodyPivot, { name: 'col_rhino_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_rhino_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    const frontDrop = legAnkleRefs.find((r) => r.prefix === 'f')?.totalDrop ?? (L.hipY - 0.07 * S);
    const rearDrop = legAnkleRefs.find((r) => r.prefix === 'r')?.totalDrop ?? (L.hipY - 0.07 * S);

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontDrop + rearDrop) * 0.5).toFixed(4)),
            frontLegLength: Number(frontDrop.toFixed(4)),
            rearLegLength: Number(rearDrop.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.30 * S).toFixed(4))
        }
    });
}