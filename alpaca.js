// Asset: alpaca | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Andean woolly alpaca with long skinned neck, cloven hooves, and tiered highland gear.

export const meta = {
    id: 'alpaca',
    name: 'Andean Woolly Alpaca',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'pack_animal', 'equippable_sockets'],
    sceneTags: ['alpaca', 'llama', 'andean', 'farm', 'wool', 'quadruped', 'vinyl_chibi'],
    region: ['andes'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cream_huacaya', options: ['cream_huacaya', 'caramel_fawn', 'midnight_suri'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.68, max: 0.90, step: 0.04 },
        fleeceVolume: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        gearTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Andean Alpaca', values: { colorway: 'cream_huacaya', accentColor: '', bodyLength: 0.78, fleeceVolume: 1.0, gearTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cria Lamb', values: { colorway: 'cream_huacaya', accentColor: '', bodyLength: 0.68, fleeceVolume: 0.85, gearTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Highland Pack Alpaca', values: { colorway: 'caramel_fawn', accentColor: '', bodyLength: 0.90, fleeceVolume: 1.2, gearTier: 2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Suri', values: { colorway: 'midnight_suri', accentColor: '#00E5FF', bodyLength: 0.78, fleeceVolume: 1.05, gearTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Fawn Alpaca', values: { colorway: 'caramel_fawn', accentColor: '#FF9E2C', bodyLength: 0.82, fleeceVolume: 1.15, gearTier: 0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['andean_shepherd_character', 'woven_wool_basket', 'wooden_pasture_fence', 'mountain_stone_cairn'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        evalCreatureHeadPoint, buildCreatureNeck, buildCreatureTail,
        makeConformedSaddlePad, buildSaddleBedroll, makeCurvedPatch,
        makeSkinnedLimb, makeSculptedPawOrHoof, makeBeveledExtrude,
        makeTaperedTube, makeSmoothBlob, makeRoundedBox, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cream_huacaya', 'caramel_fawn', 'midnight_suri'], 'cream_huacaya');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.68, 0.90, 0.78);
    const fleeceVolume = clamp(options.fleeceVolume, 0.85, 1.2, 1.0);
    const gearTier = clampInt(options.gearTier, 0, 2, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, fleeceVolume, gearTier, nightMode, scale: S });

    const PALETTES = {
        cream_huacaya: {
            fleece: '#F7F0E2', belly: '#FFF9EE', skin: '#E5CEB3', hoof: '#3A322E',
            blanket: '#C93B4B', pomA: '#F2B83B', pomB: '#2F6FD6', leather: '#6B4423',
            brass: '#D4A24C', glow: '#FF9E2C'
        },
        caramel_fawn: {
            fleece: '#C98A55', belly: '#EFE0C9', skin: '#9E683E', hoof: '#2D2623',
            blanket: '#2E6F78', pomA: '#E85D4A', pomB: '#F2C14E', leather: '#4F301B',
            brass: '#D8A852', glow: '#FF9E2C'
        },
        midnight_suri: {
            fleece: '#3A3E4A', belly: '#565C6B', skin: '#2B2E38', hoof: '#1B1D24',
            blanket: '#4B3A8C', pomA: '#00C4D6', pomB: '#FF5C8A', leather: '#2F2622',
            brass: '#C8B88A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cream_huacaya;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        fleeceVol: fleeceVolume,
        gearTier,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.205 * fleeceVolume * S,
        chestRy: 0.215 * fleeceVolume * S,
        hipY: 0.58 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.01 * S,
        neckH: 0.42 * S,
        neckFwd: 0.16 * S,
        headLen: 0.27 * S,
        craniumW: 0.145 * S,
        craniumH: 0.155 * S
    });

    const matFleece = makeMat('mat_alpaca_fleece', 'organic_skin', {
        color: pal.fleece, roughness: 0.88, metalness: 0.0,
        microKind: 'cloth_fold', aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matBelly = makeMat('mat_alpaca_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.86, metalness: 0.0,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matSkin = makeMat('mat_alpaca_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.56, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matHoof = makeMat('mat_alpaca_hoof', 'stone_mineral', {
        color: pal.hoof, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone'
    });
    const matBlanket = makeMat('mat_alpaca_blanket', 'cloth_accent', {
        color: pal.blanket, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket'
    });
    const matPomA = makeMat('mat_alpaca_pom_a', 'cloth_accent', {
        color: pal.pomA, roughness: 0.84, metalness: 0.0
    });
    const matPomB = makeMat('mat_alpaca_pom_b', 'cloth_accent', {
        color: pal.pomB, roughness: 0.84, metalness: 0.0
    });
    const matLeather = makeMat('mat_alpaca_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_alpaca_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_alpaca_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matMedallion = makeCanvasDecal('mat_alpaca_medallion', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2C14E';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.52);
        ctx.lineTo(cx + r * 0.42, cy);
        ctx.lineTo(cx, cy + r * 0.52);
        ctx.lineTo(cx - r * 0.42, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#2F6FD6';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cream_huacaya;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alpaca_fleece) matByName.mat_alpaca_fleece.color.set(p.fleece);
        if (matByName.mat_alpaca_belly) matByName.mat_alpaca_belly.color.set(p.belly);
        if (matByName.mat_alpaca_skin) matByName.mat_alpaca_skin.color.set(p.skin);
        if (matByName.mat_alpaca_hoof) matByName.mat_alpaca_hoof.color.set(p.hoof);
        if (matByName.mat_alpaca_blanket) matByName.mat_alpaca_blanket.color.set(p.blanket);
        if (matByName.mat_alpaca_pom_a) matByName.mat_alpaca_pom_a.color.set(p.pomA);
        if (matByName.mat_alpaca_pom_b) matByName.mat_alpaca_pom_b.color.set(p.pomB);
        if (matByName.mat_alpaca_leather) matByName.mat_alpaca_leather.color.set(p.leather);
        if (matByName.mat_alpaca_brass) matByName.mat_alpaca_brass.color.set(p.brass);
        if (matByName.mat_alpaca_glow) {
            matByName.mat_alpaca_glow.color.set(g);
            setDayEmissive(matByName.mat_alpaca_glow, g, 0.16);
            setNightEmissive(matByName.mat_alpaca_glow, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.94, 0.98, 0.022 * S, {
        dorsalRidge: 0.01, sternalKeel: 0.04, bellyFlat: 0.06
    });
    bodyPivot.add(markNamedPart(makeMesh('alpaca_torso', torsoSpec.makeTorsoGeo(), matFleece)));

    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.25, L.len * 0.56, 0.009 * S, 1 / (sMid.rx * 1.05), 0, { segX: 6, segY: 3, oval: 0.85 });
    const bellyPatch = makeMesh('alpaca_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const puffClusters = [
        { name: 'fleece_chest_puff', z: L.halfL * 0.72, ang: Math.PI * 0.85, r: 0.11 * L.fleeceVol * S, sx: 1.15, sy: 0.95, sz: 0.92 },
        { name: 'fleece_shoulder_l', z: L.halfL * 0.52, ang: Math.PI * 0.36, r: 0.105 * L.fleeceVol * S, sx: 0.92, sy: 1.08, sz: 1.15 },
        { name: 'fleece_shoulder_r', z: L.halfL * 0.52, ang: -Math.PI * 0.36, r: 0.105 * L.fleeceVol * S, sx: 0.92, sy: 1.08, sz: 1.15 },
        { name: 'fleece_haunch_l', z: -L.halfL * 0.54, ang: Math.PI * 0.38, r: 0.115 * L.fleeceVol * S, sx: 0.95, sy: 1.10, sz: 1.15 },
        { name: 'fleece_haunch_r', z: -L.halfL * 0.54, ang: -Math.PI * 0.38, r: 0.115 * L.fleeceVol * S, sx: 0.95, sy: 1.10, sz: 1.15 },
        { name: 'fleece_croup_top', z: -L.halfL * 0.56, ang: 0, r: 0.095 * L.fleeceVol * S, sx: 1.25, sy: 0.72, sz: 1.12 }
    ];
    for (const c of puffClusters) {
        const pt = torsoSpec.evalSurfaceAt(c.z, c.ang, -c.r * 0.38);
        const pGeo = makeSmoothBlob(c.r, { wSeg: 9, hSeg: 7, amp: 0.12, freq: 2.6, scaleX: c.sx, scaleY: c.sy, scaleZ: c.sz, seed: Math.floor(rand() * 999) });
        const pMesh = makeMesh(c.name, pGeo, matFleece);
        pMesh.position.set(pt[0], pt[1], pt[2]);
        pMesh.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.08);
        bodyPivot.add(pMesh);
        pGeo.dispose();
    }

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.072 * S,
        snoutH: 0.078 * S,
        snoutDrop: 0.018 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matFleece, {
        scale: S,
        name: 'alpaca_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: Math.max(0.112 * L.fleeceVol * S, L.chestRy * 0.48),
        rMid: 0.092 * L.fleeceVol * S,
        rTip: 0.078 * L.fleeceVol * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    const throatU = [0.22, 0.48, 0.72];
    for (let i = 0; i < throatU.length; i++) {
        const info = neckRes.evalNeckSurfaceAt(throatU[i], Math.PI, -0.014 * S);
        const rTuft = (0.068 - i * 0.010) * L.fleeceVol * S;
        const tGeo = makeSmoothBlob(rTuft, { wSeg: 8, hSeg: 6, amp: 0.11, scaleX: 1.18, scaleY: 0.88, scaleZ: 0.86, seed: 101 + i });
        const tMesh = makeMesh(`alpaca_neck_ruff_${i}`, tGeo, matFleece);
        tMesh.position.set(...info.localPos);
        tMesh.rotation.x = info.rotX;
        info.bone.add(tMesh);
        tGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-48, 48], z: [-22, 22] }
    }));
    const headPitch = 0.22;
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('alpaca_head', makeCreatureHeadLoft(headSpec), matSkin));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matSkin, trim: matHoof }, {
        faceHost: headOffset, archetypeRole: 'equine_horse', pupilShape: 'horizontal', hasArticulatedJaw: false
    });

    const forelockSpecs = [
        { name: 'alpaca_forelock_center', u: 0.36, theta: 10, r: 0.056 * L.fleeceVol * S, sx: 1.25, sy: 0.78, sz: 1.12 },
        { name: 'alpaca_forelock_l', u: 0.26, theta: 34, r: 0.048 * L.fleeceVol * S, sx: 1.05, sy: 0.85, sz: 1.02 },
        { name: 'alpaca_forelock_r', u: 0.24, theta: -26, r: 0.044 * L.fleeceVol * S, sx: 1.02, sy: 0.82, sz: 0.98 },
        { name: 'alpaca_cheek_fluff_l', u: 0.32, theta: 96, r: 0.045 * L.fleeceVol * S, sx: 0.85, sy: 0.92, sz: 1.12 },
        { name: 'alpaca_cheek_fluff_r', u: 0.32, theta: -96, r: 0.045 * L.fleeceVol * S, sx: 0.85, sy: 0.92, sz: 1.12 }
    ];
    for (let i = 0; i < forelockSpecs.length; i++) {
        const f = forelockSpecs[i];
        const pt = evalCreatureHeadPoint(headSpec, f.u, f.theta, -f.r * 0.24);
        const fGeo = makeSmoothBlob(f.r, { wSeg: 9, hSeg: 7, amp: 0.12, scaleX: f.sx, scaleY: f.sy, scaleZ: f.sz, seed: 300 + i });
        const fMesh = makeMesh(f.name, fGeo, matFleece);
        fMesh.position.set(pt[0], pt[1], pt[2]);
        headOffset.add(fMesh);
        fGeo.dispose();
    }

    const earPts = [
        [-0.022 * S, 0], [0.022 * S, 0], [0.026 * S, 0.048 * S],
        [0.014 * S, 0.115 * S], [0, 0.138 * S], [-0.015 * S, 0.112 * S], [-0.026 * S, 0.048 * S]
    ];
    const earGeo = makeBeveledExtrude(earPts, 0.018 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S });
    const earInnerGeo = makeBeveledExtrude([
        [-0.011 * S, 0.016 * S], [0.011 * S, 0.016 * S], [0, 0.106 * S]
    ], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalCreatureHeadPoint(headSpec, 0.14, sgn * 48, -0.008 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headOffset, earBase, {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-22, 22], z: [-25, 25] }
        });
        const tiltZ = side === 'l' ? 0.18 : -0.34;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [-headPitch * 0.80, sgn * 0.16, tiltZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`alpaca_ear_${side}`, earGeo, matFleece);
        earOuter.position.set(0, -0.012 * S, 0);
        const earInner = makeMesh(`alpaca_ear_inner_${side}`, earInnerGeo, matSkin);
        earInner.position.set(0, -0.008 * S, 0.009 * S);
        earOff.add(earOuter, earInner);

        if (L.gearTier >= 2) {
            const tasselGeo = makeSmoothBlob(0.016 * S, { wSeg: 7, hSeg: 6, amp: 0.08 });
            const tassel = makeMesh(`alpaca_ear_tassel_${side}`, tasselGeo, side === 'l' ? matPomA : matPomB);
            tassel.position.set(sgn * 0.022 * S, 0.042 * S, 0.005 * S);
            earOff.add(tassel);
            tasselGeo.dispose();
        }
    }
    earGeo.dispose();
    earInnerGeo.dispose();

    const deg = Math.PI / 180;
    const legDropLens = { f: 0.48 * S, r: 0.48 * S };
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -6 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.24;
        const totalDrop = (L.hipY + originY - 0.038 * S) / Math.max(0.6, cosSum);
        legDropLens[prefix] = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matFleece, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: 0.072 * L.fleeceVol * S,
                rJoint: 0.044 * S,
                rEnd: 0.032 * S,
                chubbyFlare: 0.18,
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

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', {
                primary: matSkin, claw: matHoof
            }, { scale: S * 0.56 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matFleece, {
        scale: S,
        style: 'terrestrial',
        name: 'alpaca_tail',
        points: [[0, 0, 0], [0, -0.04 * S, -0.095 * S], [0, -0.145 * S, -0.135 * S]],
        radii: [0.046 * L.fleeceVol * S, 0.056 * L.fleeceVol * S, 0.034 * L.fleeceVol * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 32], y: [-40, 40] } });
    }

    if (L.gearTier >= 1) {
        const padGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.19 * S, L.saddleZ + 0.19 * S, {
            thickness: 0.016 * S, clearance: 0.008 * S, spanAngleDeg: 132
        });
        bodyPivot.add(markNamedPart(makeMesh('alpaca_andean_blanket', padGeo, matBlanket)));
        padGeo.dispose();

        const pomGeo = makeSmoothBlob(0.019 * S, { wSeg: 7, hSeg: 6, amp: 0.08 });
        const pomZs = [L.saddleZ - 0.16 * S, L.saddleZ - 0.05 * S, L.saddleZ + 0.06 * S, L.saddleZ + 0.16 * S];
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            for (let i = 0; i < pomZs.length; i++) {
                const pt = torsoSpec.evalSurfaceAt(pomZs[i], sgn * (66 * deg), 0.022 * S);
                const pom = makeMesh(`alpaca_pom_${sideTag}_${i}`, pomGeo, i % 2 === 0 ? matPomA : matPomB);
                pom.position.set(pt[0], pt[1], pt[2]);
                bodyPivot.add(pom);
            }
        }
        pomGeo.dispose();

        const cinchPts = [];
        for (let i = 0; i <= 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            cinchPts.push(torsoSpec.evalSurfaceAt(L.saddleZ + 0.05 * S, a, 0.024 * S));
        }
        const cinchGeo = makeTaperedTube(cinchPts, 0.011 * S, 18, 6, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('alpaca_cinch_strap', cinchGeo, matLeather));
        cinchGeo.dispose();

        const collarInfo = neckRes.evalNeckAt(0.18, 0);
        const rCollar = collarInfo.radius + 0.012 * S;
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([
                collarInfo.localPos[0] + Math.sin(a) * rCollar,
                collarInfo.localPos[1] + Math.cos(a) * 0.015 * S,
                collarInfo.localPos[2] + Math.cos(a) * rCollar
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 16, 7, { closed: true, profile: 'strap' });
        collarInfo.bone.add(makeMesh('alpaca_neck_collar', collarGeo, matBlanket));
        collarGeo.dispose();

        const medalGeo = makeLatheProfile([
            [0, -0.008 * S], [0.032 * S, -0.008 * S], [0.034 * S, 0], [0.032 * S, 0.008 * S], [0, 0.008 * S]
        ], 14);
        const medal = makeMesh('alpaca_chest_medallion', medalGeo, matBrass);
        medal.position.set(collarInfo.localPos[0], collarInfo.localPos[1] - 0.010 * S, collarInfo.localPos[2] + rCollar + 0.008 * S);
        medal.rotation.x = Math.PI * 0.5;
        collarInfo.bone.add(medal);
        mountSurfaceDecal('alpaca_medallion_crest', medal, matMedallion, [0.056 * S, 0.056 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });
        medalGeo.dispose();

        const bellCore = makeMesh('alpaca_collar_bell', new THREE.SphereGeometry(0.022 * S, 10, 8), matGlow, false);
        bellCore.position.set(collarInfo.localPos[0] + 0.024 * S, collarInfo.localPos[1] - 0.036 * S, collarInfo.localPos[2] + rCollar + 0.004 * S);
        collarInfo.bone.add(bellCore);

        const noseStrapPts = [];
        for (let i = 0; i < 12; i++) {
            const th = (i / 12) * 360;
            noseStrapPts.push(evalCreatureHeadPoint(headSpec, 0.64, th, 0.007 * S));
        }
        const noseStrapGeo = makeTaperedTube(noseStrapPts, 0.007 * S, 14, 6, { closed: true, profile: 'strap' });
        headOffset.add(makeMesh('alpaca_halter_nose', noseStrapGeo, matLeather));
        noseStrapGeo.dispose();
    }

    if (L.gearTier >= 2) {
        buildSaddleBedroll('alpaca_bedroll_r', torsoSpec, {
            cloth: matBlanket, strap: matLeather, buckle: matBrass
        }, {
            scale: S, zCenter: L.saddleZ - 0.14 * S, placement: 'flank_longitudinal',
            side: 'r', radius: 0.048 * S, length: 0.25 * S, parent: bodyPivot
        });

        const satFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.04 * S, 76 * deg, 0.032 * S);
        const satGeo = makeRoundedBox(0.068 * S, 0.145 * S, 0.175 * S, 0.016 * S, 2, 2.3);
        const satchel = markNamedPart(makeMesh('alpaca_pack_satchel_l', satGeo, matLeather));
        satchel.position.set(...satFrame.pos);
        satchel.rotation.set(...satFrame.rotLongitudinal);
        bodyPivot.add(satchel);
        satGeo.dispose();

        const claspGeo = makeRoundedBox(0.016 * S, 0.028 * S, 0.032 * S, 0.004 * S, 1, 2.4);
        const clasp = makeMesh('alpaca_satchel_clasp', claspGeo, matBrass);
        clasp.position.set(0.032 * S, 0.012 * S, 0);
        satchel.add(clasp);
        claspGeo.dispose();

        const lantFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ + 0.14 * S, -74 * deg, 0.040 * S);
        const lantCapGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.032 * S, 0.012 * S], [0.018 * S, 0.028 * S], [0, 0.032 * S]
        ], 10);
        const lantCap = makeMesh('alpaca_lantern_cap', lantCapGeo, matBrass);
        lantCap.position.set(lantFrame.pos[0], lantFrame.pos[1] + 0.028 * S, lantFrame.pos[2]);
        const lantCore = makeMesh('alpaca_lantern_core', new THREE.SphereGeometry(0.024 * S, 10, 8), matGlow, false);
        lantCore.position.set(0, -0.022 * S, 0);
        lantCap.add(lantCore);
        bodyPivot.add(lantCap);
        lantCapGeo.dispose();
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.026 * S);
    const bagLPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.04 * S, 78 * deg, 0.025 * S);
    const bagRPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.04 * S, -78 * deg, 0.025 * S);

    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('saddlebag_l', bodyPivot, bagLPt, [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('saddlebag_r', bodyPivot, bagRPt, [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.54, 0.02 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.032 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_alpaca_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_alpaca_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((legDropLens.f + legDropLens.r) * 0.5).toFixed(4)),
            frontLegLength: Number(legDropLens.f.toFixed(4)),
            rearLegLength: Number(legDropLens.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4))
        }
    });
}