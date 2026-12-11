// Asset: andean_llama | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Andean Pack Llama — Fluffy highland camelid with banana ears, woven aguayo blanket, pannier bags, asymmetric bedroll & trail lantern.
export const meta = {
    id: 'andean_llama',
    name: 'Andean Pack Llama',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'pack_carrier'],
    sceneTags: ['llama', 'alpaca', 'andean', 'camelid', 'quadruped', 'pack_animal', 'animal'],
    region: ['andes', 'highland'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cream_alpaca', options: ['cream_alpaca', 'cinnamon_highland', 'obsidian_mist'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        neckLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.50, max: 0.74, step: 0.04 },
        woolFluff: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        packTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Andean Caravan Llama', values: { colorway: 'cream_alpaca', accentColor: '', neckLength: 0.62, woolFluff: 1.0, packTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Highland Llama', values: { colorway: 'cream_alpaca', accentColor: '', neckLength: 0.50, woolFluff: 0.88, packTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Festival Caravan', values: { colorway: 'cinnamon_highland', accentColor: '#FF9E2C', neckLength: 0.74, woolFluff: 1.18, packTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Trail Llama', values: { colorway: 'obsidian_mist', accentColor: '#00E5FF', neckLength: 0.64, woolFluff: 1.04, packTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Woven Blanket Llama', values: { colorway: 'cinnamon_highland', accentColor: '#E84A5F', neckLength: 0.58, woolFluff: 1.06, packTier: 1, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['highland_shepherd', 'wooden_pack_crate', 'andean_stone_cairn', 'woven_market_tent'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, blendSeamNormals,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cream_alpaca', 'cinnamon_highland', 'obsidian_mist'], 'cream_alpaca');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const neckLength = clamp(options.neckLength, 0.50, 0.74, 0.62);
    const woolFluff = clamp(options.woolFluff, 0.88, 1.18, 1.0);
    const packTier = clampInt(options.packTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, neckLength, woolFluff, packTier, nightMode, scale: S });

    const PALETTES = {
        cream_alpaca: {
            wool: '#F2E8D5', face: '#D9C3A3', earInner: '#E8A598', hoof: '#3A312B',
            blanket: '#C93B4B', trimCloth: '#2B8C82', leather: '#6B4423', brass: '#D4A24C',
            tasselA: '#E84A5F', tasselB: '#F4B942', glow: '#FF9E2C'
        },
        cinnamon_highland: {
            wool: '#B57343', face: '#7A4928', earInner: '#D9937E', hoof: '#2D241E',
            blanket: '#266B7A', trimCloth: '#D96B27', leather: '#52321A', brass: '#DFAD52',
            tasselA: '#F2C14E', tasselB: '#C93B4B', glow: '#FF9E2C'
        },
        obsidian_mist: {
            wool: '#3B3F4A', face: '#282B33', earInner: '#9E747C', hoof: '#1B1D22',
            blanket: '#5E3B8C', trimCloth: '#2A8A9E', leather: '#3D2B22', brass: '#B8C4D0',
            tasselA: '#00C8E0', tasselB: '#FF5E8A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cream_alpaca;
    const glowHex = resolveHex(accentColor, pal.glow);
    const accentClothHex = resolveHex(accentColor, pal.tasselA);

    const L = strictLayout({
        S,
        woolFluff,
        packTier,
        len: 1.18 * S,
        halfL: 0.59 * S,
        chestRx: 0.255 * woolFluff * S,
        chestRy: 0.285 * woolFluff * S,
        hipY: 0.78 * S,
        frontZ: 0.35 * S,
        rearZ: -0.35 * S,
        saddleZ: 0.01 * S,
        neckH: neckLength * S,
        neckFwd: 0.16 * S,
        headLen: 0.34 * S,
        headPitch: 0.30
    });

    const matWool = makeMat('mat_llama_wool', 'primary_surface', {
        color: pal.wool, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', normalScale: 0.75
    });
    const matFace = makeMat('mat_llama_face', 'organic_skin', {
        color: pal.face, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matEarInner = makeMat('mat_llama_ear_inner', 'organic_skin', {
        color: pal.earInner, roughness: 0.54, metalness: 0.02
    });
    const matHoof = makeMat('mat_llama_hoof', 'secondary_trim', {
        color: pal.hoof, roughness: 0.52, metalness: 0.06, microKind: 'horn_bone'
    });
    const matBlanket = makeMat('mat_llama_blanket', 'cloth_accent', {
        color: pal.blanket, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTrimCloth = makeMat('mat_llama_trim_cloth', 'cloth_accent', {
        color: pal.trimCloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTasselA = makeMat('mat_llama_tassel_a', 'cloth_accent', {
        color: accentClothHex, roughness: 0.82, metalness: 0.02
    });
    const matTasselB = makeMat('mat_llama_tassel_b', 'cloth_accent', {
        color: pal.tasselB, roughness: 0.82, metalness: 0.02
    });
    const matLeather = makeMat('mat_llama_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_llama_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_llama_lantern_glass', 'glass_clear', {
        color: '#D8F2FF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_llama_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matAguayoDecal = makeCanvasDecal('mat_llama_aguayo_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.blanket;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.trimCloth;
        ctx2d.fillRect(0, h * 0.12, w, h * 0.14);
        ctx2d.fillRect(0, h * 0.74, w, h * 0.14);
        ctx2d.fillStyle = pal.tasselB;
        ctx2d.fillRect(0, h * 0.28, w, h * 0.06);
        ctx2d.fillRect(0, h * 0.66, w, h * 0.06);
        ctx2d.fillStyle = '#FFF6E5';
        const count = 4;
        const step = w / count;
        for (let i = 0; i < count; i++) {
            const cx = step * (i + 0.5);
            const cy = h * 0.5;
            const rx = step * 0.34;
            const ry = h * 0.14;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy - ry);
            ctx2d.lineTo(cx + rx, cy);
            ctx2d.lineTo(cx, cy + ry);
            ctx2d.lineTo(cx - rx, cy);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillStyle = pal.tasselA;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy - ry * 0.45);
            ctx2d.lineTo(cx + rx * 0.45, cy);
            ctx2d.lineTo(cx, cy + ry * 0.45);
            ctx2d.lineTo(cx - rx * 0.45, cy);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillStyle = '#FFF6E5';
        }
    }, { size: 256, roughness: 0.80, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cream_alpaca;
        const g = rHex(applied.accentColor, p.glow);
        const ta = rHex(applied.accentColor, p.tasselA);
        if (matByName.mat_llama_wool) matByName.mat_llama_wool.color.set(p.wool);
        if (matByName.mat_llama_face) matByName.mat_llama_face.color.set(p.face);
        if (matByName.mat_llama_ear_inner) matByName.mat_llama_ear_inner.color.set(p.earInner);
        if (matByName.mat_llama_hoof) matByName.mat_llama_hoof.color.set(p.hoof);
        if (matByName.mat_llama_blanket) matByName.mat_llama_blanket.color.set(p.blanket);
        if (matByName.mat_llama_trim_cloth) matByName.mat_llama_trim_cloth.color.set(p.trimCloth);
        if (matByName.mat_llama_tassel_a) matByName.mat_llama_tassel_a.color.set(ta);
        if (matByName.mat_llama_tassel_b) matByName.mat_llama_tassel_b.color.set(p.tasselB);
        if (matByName.mat_llama_leather) matByName.mat_llama_leather.color.set(p.leather);
        if (matByName.mat_llama_brass) matByName.mat_llama_brass.color.set(p.brass);
        if (matByName.mat_llama_lantern_glow) {
            matByName.mat_llama_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_llama_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_llama_lantern_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.94, 0.98, 0.025 * S, {
        proportionMode: 'chibi_steed',
        dorsalRidge: 0.02,
        sternalKeel: 0.08,
        bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.08, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('llama_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 22, radialSeg: 18 }), matWool));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const chestBibGeo = makeSmoothBlob(0.18 * L.woolFluff * S, {
        wSeg: 12, hSeg: 10, amp: 0.08, freq: 3.4, scaleX: 1.08, scaleY: 1.12, scaleZ: 0.92, seed: 17
    });
    const chestBib = markNamedPart(makeMesh('llama_chest_wool', chestBibGeo, matWool));
    chestBib.position.set(0, sFront.cy - 0.04 * S, L.halfL * 0.78);
    bodyPivot.add(chestBib);
    blendSeamNormals(chestBib, null, torsoMesh, null, 0.08 * S);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const haunchGeo = makeSmoothBlob(0.165 * L.woolFluff * S, {
            wSeg: 10, hSeg: 8, amp: 0.07, freq: 3.2, scaleX: 0.85, scaleY: 1.15, scaleZ: 1.12, seed: side === 'l' ? 31 : 47
        });
        const haunch = makeMesh(`llama_haunch_wool_${side}`, haunchGeo, matWool);
        haunch.position.set(sgn * (sRear.rx * 0.64), sRear.cy - 0.05 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(haunch);
        blendSeamNormals(haunch, null, torsoMesh, null, 0.07 * S);
    }

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: 0.175 * S,
        craniumH: 0.185 * S,
        snoutW: 0.084 * S,
        snoutH: 0.092 * S,
        snoutDrop: 0.022 * S,
        cheekboneFlare: 0.06
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matWool, {
        scale: S,
        name: 'llama_neck',
        zNeck: L.halfL * 0.82,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.145 * L.woolFluff * S,
        rMid: 0.115 * L.woolFluff * S,
        rTip: 0.088 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    for (let i = 0; i < 3; i++) {
        const u = 0.22 + i * 0.26;
        const nInfo = neckRes.evalNeckAt(u, 0.012 * S);
        const tuftGeo = makeSmoothBlob((0.062 - i * 0.008) * L.woolFluff * S, {
            wSeg: 8, hSeg: 6, amp: 0.09, freq: 3.6, scaleX: 1.15, scaleY: 0.95, scaleZ: 1.1, seed: 60 + i * 7
        });
        const tuft = makeMesh(`llama_neck_tuft_${i}`, tuftGeo, matWool);
        tuft.position.set(...nInfo.localPos);
        tuft.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.08);
        nInfo.bone.add(tuft);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-50, 50], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });

    const headMesh = markNamedPart(makeMesh('llama_head', makeCreatureHeadLoft(headSpec), matFace));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matFace, trim: matHoof }, {
        faceHost: headOffset,
        archetypeRole: 'equine_horse',
        pupilShape: 'horizontal',
        irisColor: '#4A301F',
        hasArticulatedJaw: false
    });

    const forelockSpecs = [
        { u: 0.24, th: 0, r: 0.068, off: 0.014, sx: 1.25, sy: 0.88, sz: 1.15, seed: 101 },
        { u: 0.34, th: 22, r: 0.052, off: 0.010, sx: 1.05, sy: 0.85, sz: 1.05, seed: 107 },
        { u: 0.14, th: -18, r: 0.058, off: 0.012, sx: 1.15, sy: 0.92, sz: 1.08, seed: 113 }
    ];
    for (let i = 0; i < forelockSpecs.length; i++) {
        const fs = forelockSpecs[i];
        const pt = evalCreatureHeadPoint(headSpec, fs.u, fs.th, fs.off * S);
        const fluffGeo = makeSmoothBlob(fs.r * L.woolFluff * S, {
            wSeg: 9, hSeg: 7, amp: 0.10, freq: 3.5, scaleX: fs.sx, scaleY: fs.sy, scaleZ: fs.sz, seed: fs.seed
        });
        const fluffMesh = makeMesh(`llama_forelock_${i}`, fluffGeo, matWool);
        fluffMesh.position.set(...pt);
        headOffset.add(fluffMesh);
    }

    const cheekTuftGeo = makeSmoothBlob(0.052 * L.woolFluff * S, {
        wSeg: 8, hSeg: 6, amp: 0.08, freq: 3.2, scaleX: 0.85, scaleY: 1.15, scaleZ: 1.1, seed: 131
    });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPt = evalCreatureHeadPoint(headSpec, 0.20, sgn * 105, -0.008 * S);
        const cheekTuft = makeMesh(`llama_cheek_wool_${side}`, cheekTuftGeo, matWool);
        cheekTuft.position.set(...cheekPt);
        headOffset.add(cheekTuft);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earRoot = evalCreatureHeadPoint(headSpec, 0.16, sgn * 48, -0.014 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earRoot, {
            role: 'ear_emote', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 35], z: [-20, 20] }
        }));
        const earPose = makeBoneOffset(earPivot, `ear_${side}_offset`, [-L.headPitch * 0.82, sgn * 0.14, -sgn * 0.12], [0, 0, 0], { isPreview: false });

        const earPts = [
            [0, -0.010 * S, 0],
            [sgn * 0.022 * S, 0.075 * S, 0.006 * S],
            [sgn * 0.018 * S, 0.155 * S, 0.014 * S],
            [sgn * 0.002 * S, 0.215 * S, 0.018 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.026 * S, 0.030 * S, 0.022 * S, 0.009 * S], 12, 10, {
            profile: 'd_trim', aspect: 0.58, normalHint: [0, 0, 1]
        });
        earPose.add(makeMesh(`llama_ear_outer_${side}`, earGeo, matWool));

        const innerPts = [
            [0, 0.018 * S, 0.008 * S],
            [sgn * 0.018 * S, 0.082 * S, 0.015 * S],
            [sgn * 0.015 * S, 0.148 * S, 0.020 * S],
            [sgn * 0.004 * S, 0.192 * S, 0.021 * S]
        ];
        const innerGeo = makeTaperedTube(innerPts, [0.014 * S, 0.018 * S, 0.013 * S, 0.005 * S], 10, 8, {
            profile: 'ribbon', aspect: 0.42, normalHint: [0, 0, 1]
        });
        earPose.add(makeMesh(`llama_ear_inner_${side}`, innerGeo, matEarInner));

        if (packTier >= 1) {
            const tasselGeo = makeLatheProfile([
                [0, -0.036 * S], [0.013 * S, -0.028 * S], [0.011 * S, -0.006 * S], [0.006 * S, 0.006 * S], [0, 0.010 * S]
            ], 10);
            const earTassel = makeMesh(`llama_ear_tassel_${side}`, tasselGeo, side === 'l' ? matTasselA : matTasselB);
            earTassel.position.set(sgn * 0.028 * S, 0.095 * S, 0.012 * S);
            earTassel.rotation.z = sgn * 0.18;
            earPose.add(earTassel);
        }
    }

    const deg = Math.PI / 180;
    let frontLegLen = L.hipY - 0.06 * S;
    let rearLegLen = L.hipY - 0.06 * S;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 9 : -18;
        const lowerX = isFront ? -13 : 38;
        const ankleX = isFront ? -6 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.24;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matFace, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: 0.088 * S,
                rJoint: 0.054 * S,
                rEnd: 0.042 * S,
                chubbyFlare: 0.16,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.64), originY, zPos],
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

            const cuffGeo = makeSmoothBlob(0.082 * L.woolFluff * S, {
                wSeg: 8, hSeg: 6, amp: 0.08, freq: 3.4, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.05, seed: (isFront ? 200 : 220) + (side === 'l' ? 3 : 9)
            });
            const legWoolCuff = makeMesh(`llama_leg_wool_${prefix}${side}`, cuffGeo, matWool);
            legWoolCuff.position.set(0, -totalDrop * 0.12, 0);
            leg.upperAttachFrame.add(legWoolCuff);

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', { primary: matFace, claw: matHoof }, { scale: 0.82 * S });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matWool, {
        scale: S,
        style: 'terrestrial',
        name: 'llama_tail',
        points: [
            [0, 0, 0],
            [0, 0.045 * S, -0.10 * S],
            [0, -0.075 * S, -0.175 * S]
        ],
        radii: [0.056 * L.woolFluff * S, 0.068 * L.woolFluff * S, 0.034 * L.woolFluff * S],
        boneCount: 2,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }

    if (packTier >= 1) {
        const blanketMesh = markNamedPart(makeMesh('llama_aguayo_blanket', makeConformedSaddlePad(
            torsoSpec, L.saddleZ - 0.28 * S, L.saddleZ + 0.28 * S,
            { thickness: 0.022 * S, clearance: 0.008 * S, spanAngleDeg: 118, segZ: 14, segA: 18 }
        ), matBlanket));
        bodyPivot.add(blanketMesh);

        const trimStripMesh = makeMesh('llama_blanket_trim', makeConformedSaddlePad(
            torsoSpec, L.saddleZ - 0.16 * S, L.saddleZ + 0.16 * S,
            { thickness: 0.012 * S, clearance: 0.028 * S, spanAngleDeg: 112, segZ: 10, segA: 16 }
        ), matTrimCloth);
        bodyPivot.add(trimStripMesh);

        const halterGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.46, tEnd: 0.60, clearance: 0.009 * S, thickness: 0.010 * S, spanAngleDeg: 76, segZ: 6, segA: 12
        });
        headOffset.add(markNamedPart(makeMesh('llama_halter_noseband', halterGeo, matLeather)));

        const collarAnchor = neckRes.evalNeckSurfaceAt(0.24, Math.PI, 0.012 * S);
        const collarPts = [];
        const collarSeg = 14;
        const rCollar = collarAnchor.radius + 0.018 * S;
        for (let i = 0; i < collarSeg; i++) {
            const ang = (i / collarSeg) * Math.PI * 2;
            collarPts.push([Math.sin(ang) * rCollar, 0, Math.cos(ang) * rCollar * 1.06]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.022 * S, 18, 8, { closed: true });
        const collarMesh = markNamedPart(makeMesh('llama_neck_collar', collarGeo, matTrimCloth));
        collarMesh.position.set(0, collarAnchor.localPos[1], collarAnchor.localPos[2] - rCollar * 0.72);
        collarMesh.rotation.x = 0.24;
        collarAnchor.bone.add(collarMesh);

        const rBell = 0.026 * S;
        const bellGeo = makeLatheProfile([
            [0, -0.044 * S], [rBell, -0.040 * S], [rBell * 0.82, -0.014 * S], [rBell * 0.56, 0.008 * S], [0, 0.014 * S]
        ], 12);
        const bellMesh = markNamedPart(makeMesh('llama_neck_bell', bellGeo, matBrass));
        bellMesh.position.set(0, -0.028 * S, rCollar * 1.04);
        collarMesh.add(bellMesh);

        const tasselGeo = makeLatheProfile([
            [0, -0.048 * S], [0.015 * S, -0.036 * S], [0.012 * S, -0.010 * S], [0.006 * S, 0.008 * S], [0, 0.012 * S]
        ], 10);
        for (let i = 0; i < 6; i++) {
            const ang = -Math.PI * 0.75 + (i / 5) * Math.PI * 1.5;
            if (Math.abs(ang) < 0.22) continue;
            const tMesh = makeMesh(`llama_collar_tassel_${i}`, tasselGeo, i % 2 === 0 ? matTasselA : matTasselB);
            tMesh.position.set(Math.sin(ang) * (rCollar + 0.012 * S), -0.018 * S, Math.cos(ang) * (rCollar * 1.06 + 0.012 * S));
            collarMesh.add(tMesh);
        }

        const pomGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 3.0, seed: 303 });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            for (const [idx, zOff] of [-0.24, 0, 0.24].entries()) {
                const fr = torsoSpec.evalSurfaceFrameAt(L.saddleZ + zOff * S, sgn * 1.72, 0.022 * S);
                const pom = makeMesh(`llama_blanket_pom_${side}_${idx}`, pomGeo, idx % 2 === 0 ? matTasselA : matTasselB);
                pom.position.set(...fr.pos);
                bodyPivot.add(pom);
            }
        }
    }

    if (packTier >= 2) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const bagThick = 0.13 * S;
            const bagH = 0.24 * S;
            const bagLen = 0.30 * S;
            const fr = torsoSpec.evalSurfaceFrameAt(L.saddleZ + 0.02 * S, sgn * 1.24, bagThick * 0.42);
            const bagGroup = markNamedPart(makeMesh(`llama_pannier_${side}`, makeRoundedBox(bagThick, bagH, bagLen, 0.028 * S, 2, 2.3), matLeather));
            bagGroup.position.set(...fr.pos);
            bagGroup.rotation.z = -sgn * 0.18;
            bodyPivot.add(bagGroup);

            const flapGeo = makeRoundedBox(bagThick + 0.016 * S, 0.075 * S, bagLen + 0.016 * S, 0.018 * S, 2, 2.4);
            const flap = makeMesh(`llama_pannier_flap_${side}`, flapGeo, matBlanket);
            flap.position.set(0, bagH * 0.38, 0);
            bagGroup.add(flap);

            for (const [bIdx, zStr] of [-0.08 * S, 0.08 * S].entries()) {
                const buckleGeo = makeRoundedBox(0.018 * S, 0.036 * S, 0.028 * S, 0.005 * S, 1, 2.5);
                const buckle = makeMesh(`llama_pannier_buckle_${side}_${bIdx}`, buckleGeo, matBrass);
                buckle.position.set(sgn * (bagThick * 0.5 + 0.004 * S), bagH * 0.18, zStr);
                bagGroup.add(buckle);
            }

            mountSurfaceDecal(`llama_pannier_pattern_${side}`, bagGroup, matAguayoDecal, [bagLen * 0.72, bagH * 0.46], {
                face: side === 'l' ? '+x' : '-x',
                surfaceOffset: 0.0045,
                offsetUV: [0, -0.028 * S],
                parent: bagGroup
            });
        }

        buildSaddleBedroll('llama_bedroll_r', torsoSpec, {
            cloth: matTrimCloth, strap: matLeather, buckle: matBrass
        }, {
            scale: S,
            zCenter: L.saddleZ - 0.23 * S,
            placement: 'flank_longitudinal',
            side: 'r',
            radius: 0.056 * S,
            length: 0.28 * S,
            parent: bodyPivot
        });

        const lanternAnchor = torsoSpec.evalSurfaceFrameAt(L.saddleZ + 0.23 * S, 1.15, 0.055 * S);
        const lanternHook = makeStrutBetween('llama_lantern_hook', [
            lanternAnchor.pos[0] - 0.05 * S, lanternAnchor.pos[1] + 0.04 * S, lanternAnchor.pos[2]
        ], [
            lanternAnchor.pos[0] + 0.03 * S, lanternAnchor.pos[1] + 0.04 * S, lanternAnchor.pos[2]
        ], 0.009 * S, matBrass, { embed: 0.012 * S, parent: bodyPivot });
        markNamedPart(lanternHook);

        const lanternCenterY = lanternAnchor.pos[1] - 0.045 * S;
        const lanternX = lanternAnchor.pos[0] + 0.025 * S;
        const lanternZ = lanternAnchor.pos[2];
        const rLantern = 0.040 * S;

        const lanternCapGeo = makeLatheProfile([
            [0, -0.012 * S], [rLantern * 1.15, -0.006 * S], [rLantern * 0.72, 0.016 * S], [rLantern * 0.32, 0.032 * S], [0, 0.036 * S]
        ], 10);
        const lanternCap = markNamedPart(makeMesh('llama_trail_lantern_cap', lanternCapGeo, matBrass));
        lanternCap.position.set(lanternX, lanternCenterY + 0.042 * S, lanternZ);
        bodyPivot.add(lanternCap);

        const lanternBaseGeo = makeLatheProfile([
            [0, -0.022 * S], [rLantern * 0.85, -0.018 * S], [rLantern * 1.05, 0.006 * S], [0, 0.010 * S]
        ], 10);
        const lanternBase = makeMesh('llama_trail_lantern_base', lanternBaseGeo, matBrass);
        lanternBase.position.set(lanternX, lanternCenterY - 0.044 * S, lanternZ);
        bodyPivot.add(lanternBase);

        const lanternCoreGeo = makeLatheProfile([
            [0, -0.028 * S], [rLantern * 0.52, -0.022 * S], [rLantern * 0.56, 0.014 * S], [rLantern * 0.25, 0.028 * S], [0, 0.030 * S]
        ], 10);
        const lanternCore = makeMesh('llama_trail_lantern_core', lanternCoreGeo, matGlow);
        lanternCore.position.set(lanternX, lanternCenterY, lanternZ);
        bodyPivot.add(lanternCore);

        const lanternGlassGeo = makeLatheProfile([
            [0, -0.042 * S], [rLantern * 0.88, -0.038 * S], [rLantern * 0.96, 0.0], [rLantern * 0.88, 0.038 * S], [0, 0.042 * S]
        ], 12);
        const lanternGlass = makeMesh('llama_trail_lantern_glass', lanternGlassGeo, matGlass);
        lanternGlass.position.set(lanternX, lanternCenterY, lanternZ);
        bodyPivot.add(lanternGlass);
    }

    if (packTier >= 3) {
        buildSaddleBedroll('llama_festival_rug_cantle', torsoSpec, {
            cloth: matTasselA, strap: matLeather, buckle: matBrass
        }, {
            scale: S,
            zCenter: L.saddleZ - 0.24 * S,
            placement: 'cantle_transverse',
            radius: 0.058 * S,
            spanAngleDeg: 76,
            parent: bodyPivot
        });

        const amphoraGeo = makeLatheProfile([
            [0, 0], [0.042 * S, 0.012 * S], [0.068 * S, 0.075 * S], [0.060 * S, 0.145 * S],
            [0.030 * S, 0.185 * S], [0.038 * S, 0.215 * S], [0, 0.218 * S]
        ], 12);
        const amphoraFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.23 * S, 1.08, 0.045 * S);
        const amphora = markNamedPart(makeMesh('llama_cargo_amphora_l', amphoraGeo, matTrimCloth));
        amphora.position.set(...amphoraFrame.pos);
        amphora.rotation.set(-0.22, 0.15, -0.34);
        bodyPivot.add(amphora);

        const browMedallionPt = evalCreatureHeadPoint(headSpec, 0.36, 0, 0.012 * S);
        const medGeo = makeRoundedBox(0.044 * S, 0.044 * S, 0.018 * S, 0.012 * S, 1, 2.4);
        const medMesh = markNamedPart(makeMesh('llama_brow_medallion', medGeo, matBrass));
        medMesh.position.set(...browMedallionPt);
        headOffset.add(medMesh);

        const medGemGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.02, seed: 411 });
        const medGem = makeMesh('llama_brow_gem', medGemGeo, matGlow);
        medGem.position.set(0, 0, 0.010 * S);
        medMesh.add(medGem);
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (packTier >= 1 ? 0.042 : 0.016) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.135 * S, 0.02 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.042 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.056 * S, -0.025 * S, L.headLen * 0.64], [0, 0, 0], { accepts: ['reins_anchor'] });
        const bagSockPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.02 * S, sgn * 1.24, 0.06 * S);
        addSocket(`saddlebag_${side}`, bodyPivot, bagSockPt, [0, sgn * Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addAutoCollider(animGroup, { name: 'col_llama_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addCollider({
        name: 'col_llama_neck', type: 'capsule', parentNode: neckRes.neckPivot,
        center: [0, L.neckH * 0.52, L.neckFwd * 0.42], radius: 0.14 * L.woolFluff * S, height: L.neckH * 0.92,
        axis: 'y', layer: 'creature'
    });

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
            riderPelvisPitchDeg: 0
        }
    });
}