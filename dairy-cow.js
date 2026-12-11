// Asset: dairy_cow | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Quadruped Dairy Cow with Articulated Neck/Head/Ears/Tail, Swinging Brass Cowbell & Tiered Pasture Gear

export const meta = {
    id: 'dairy_cow',
    name: 'Dairy Cow',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ambient_creature', 'interactable_bell', 'equippable_sockets'],
    sceneTags: ['cow', 'dairy', 'livestock', 'farm', 'animal', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'holstein', options: ['holstein', 'jersey_cream', 'highland_russet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.24, min: 1.08, max: 1.42, step: 0.06 },
        hornScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.4, max: 1.6, step: 0.15 },
        gearTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Holstein Dairy Cow', values: { colorway: 'holstein', accentColor: '', bodyLength: 1.24, hornScale: 1.0, gearTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pasture Heifer', values: { colorway: 'jersey_cream', accentColor: '', bodyLength: 1.08, hornScale: 0.55, gearTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Highland Pack Cow', values: { colorway: 'highland_russet', accentColor: '', bodyLength: 1.42, hornScale: 1.55, gearTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Lantern Pasture Cow', values: { colorway: 'holstein', accentColor: '#FF9E2C', bodyLength: 1.28, hornScale: 1.0, gearTier: 3, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Jersey Bell Cow', values: { colorway: 'jersey_cream', accentColor: '#2F6FD6', bodyLength: 1.18, hornScale: 1.3, gearTier: 1, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['red_wooden_barn', 'wooden_milk_churn', 'farm_hay_bale', 'wooden_pasture_fence'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeSmoothBlob, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, blendSeamNormals,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['holstein', 'jersey_cream', 'highland_russet'], 'holstein');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.08, 1.42, 1.24);
    const hornScale = clamp(options.hornScale, 0.4, 1.6, 1.0);
    const gearTier = clampInt(options.gearTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornScale, gearTier, nightMode, scale: S });

    const PALETTES = {
        holstein: {
            coat: '#F3EFE6', spot: '#2C313A', belly: '#FAF6EE', muzzle: '#F0B6B2',
            horn: '#DFD2B8', hoof: '#3A3532', leather: '#6E4726', cloth: '#C93B4B',
            brass: '#D4A24C', iris: '#4A3123', tag: '#F2C14E', glow: '#FF9E2C'
        },
        jersey_cream: {
            coat: '#D9A972', spot: '#8E5B34', belly: '#F2DEC0', muzzle: '#E8AC9E',
            horn: '#E5D8BF', hoof: '#42352C', leather: '#5A3A22', cloth: '#3B8C5A',
            brass: '#D9AA52', iris: '#3E271C', tag: '#2F6FD6', glow: '#FF9E2C'
        },
        highland_russet: {
            coat: '#9E532E', spot: '#5D2E18', belly: '#C98A5B', muzzle: '#D99E8E',
            horn: '#EAE0C8', hoof: '#322B27', leather: '#4B2F1D', cloth: '#2F6FD6',
            brass: '#D4A24C', iris: '#3B2316', tag: '#E6B84C', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.holstein;
    const accentHex = resolveHex(accentColor, pal.cloth);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.29 * S,
        chestRy: 0.32 * S,
        hipY: 0.74 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: -0.02 * S,
        headLen: 0.39 * S,
        craniumW: 0.22 * S,
        craniumH: 0.22 * S,
        snoutW: 0.145 * S,
        snoutH: 0.132 * S,
        neckH: 0.34 * S,
        neckFwd: 0.28 * S,
        headPitch: 0.56,
        hornLen: 0.17 * hornScale * S,
        udderZ: -bodyLength * 0.21 * S
    });

    const matCoat = makeMat('mat_cow_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matSpot = makeMat('mat_cow_spot', 'secondary_trim', {
        color: pal.spot, roughness: 0.60, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_cow_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.60, metalness: 0.02, aoMode: 'warm'
    });
    const matMuzzle = makeMat('mat_cow_muzzle', 'organic_skin', {
        color: pal.muzzle, roughness: 0.44, metalness: 0.03, aoMode: 'warm'
    });
    const matHorn = makeMat('mat_cow_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.42, metalness: 0.04, microKind: 'horn_bone'
    });
    const matHoof = makeMat('mat_cow_hoof', 'stone_mineral', {
        color: pal.hoof, roughness: 0.52, metalness: 0.05, microKind: 'horn_bone'
    });
    const matDark = makeMat('mat_cow_dark', 'secondary_trim', {
        color: '#2B2220', roughness: 0.48, metalness: 0.04
    });
    const matLeather = makeMat('mat_cow_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_cow_cloth', 'cloth_accent', {
        color: accentHex, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_cow_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_cow_wood', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matTag = makeMat('mat_cow_tag', 'primary_surface', {
        color: pal.tag, roughness: 0.46, metalness: 0.04
    });
    const matGlow = makeMat('mat_cow_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const tagDecalMat = makeCanvasDecal('decal_ear_tag', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F6C945';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#7A5416';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2B2220';
        ctx.font = 'bold 96px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('042', w * 0.5, h * 0.56, w * 0.78);
    }, { size: 256, roughness: 0.48, transparent: false });

    const bellDecalMat = makeCanvasDecal('decal_bell_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.ellipse(w * 0.5 + Math.cos(ang) * w * 0.16, h * 0.5 + Math.sin(ang) * h * 0.16, w * 0.08, h * 0.05, ang, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#E6B84C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, roughness: 0.32, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.holstein;
        const clothHex = rHex(applied.accentColor, p.cloth);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cow_coat) matByName.mat_cow_coat.color.set(p.coat);
        if (matByName.mat_cow_spot) matByName.mat_cow_spot.color.set(p.spot);
        if (matByName.mat_cow_belly) matByName.mat_cow_belly.color.set(p.belly);
        if (matByName.mat_cow_muzzle) matByName.mat_cow_muzzle.color.set(p.muzzle);
        if (matByName.mat_cow_horn) matByName.mat_cow_horn.color.set(p.horn);
        if (matByName.mat_cow_leather) matByName.mat_cow_leather.color.set(p.leather);
        if (matByName.mat_cow_cloth) matByName.mat_cow_cloth.color.set(clothHex);
        if (matByName.mat_cow_brass) matByName.mat_cow_brass.color.set(p.brass);
        if (matByName.mat_cow_tag) matByName.mat_cow_tag.color.set(p.tag);
        if (matByName.mat_cow_glow) {
            matByName.mat_cow_glow.color.set(gHex);
            setDayEmissive(matByName.mat_cow_glow, gHex, 0.15);
            setNightEmissive(matByName.mat_cow_glow, gHex, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.98, 0.96, 0.022 * S, {
        proportionMode: 'chibi_steed', dorsalRidge: 0.03, sternalKeel: 0.09, bellyFlat: 0.14
    });
    const torsoMesh = markNamedPart(makeMesh('cow_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Static muscular scapula & haunch fullness blended seamlessly into torso
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const shGeo = makeSmoothBlob(0.155 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.72, scaleY: 1.12, scaleZ: 1.15, seed: sgn > 0 ? 11 : 17 });
        const shMesh = makeMesh(`cow_scapula_${side}`, shGeo, matCoat);
        shMesh.position.set(sgn * (sFront.rx * 0.68), sFront.cy - 0.01 * S, L.frontZ - 0.02 * S);
        bodyPivot.add(shMesh);
        blendSeamNormals(shMesh, null, torsoMesh, null, 0.09 * S);

        const haGeo = makeSmoothBlob(0.165 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.75, scaleY: 1.14, scaleZ: 1.18, seed: sgn > 0 ? 23 : 29 });
        const haMesh = makeMesh(`cow_haunch_${side}`, haGeo, matCoat);
        haMesh.position.set(sgn * (sRear.rx * 0.68), sRear.cy + 0.01 * S, L.rearZ + 0.02 * S);
        bodyPivot.add(haMesh);
        blendSeamNormals(haMesh, null, torsoMesh, null, 0.09 * S);
    }

    // Bovine chest dewlap & warm countershaded ventral belly patch
    const sDew = torsoSpec.evalAtZ(L.halfL * 0.70);
    const dewlapMesh = makeMesh('cow_dewlap', makeSmoothBlob(0.125 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.68, scaleY: 1.05, scaleZ: 1.15, seed: 31 }), matCoat);
    dewlapMesh.position.set(0, sDew.botY + 0.05 * S, L.halfL * 0.72);
    bodyPivot.add(dewlapMesh);
    blendSeamNormals(dewlapMesh, null, torsoMesh, null, 0.08 * S);

    const bellyFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ + 0.04 * S, Math.PI, -0.004 * S);
    const bellyPatch = makeMesh('cow_belly_patch', makeCurvedPatch(0.32 * S, L.len * 0.46, 0.016 * S, 1.35, 0.25, { segX: 6, segY: 3, oval: 0.75 }), matBelly);
    bellyPatch.position.set(...bellyFrame.pos);
    bellyPatch.rotation.set(Math.PI * 0.5, 0, 0);
    bodyPivot.add(bellyPatch);

    // Asymmetric cow coat spots conformed smoothly to torso curvature
    const spotSpecs = [
        { name: 'cow_spot_flank_l', z: L.saddleZ + 0.06 * S, ang: Math.PI * 0.44, w: 0.34 * S, h: 0.28 * S, cx: 1.45, cy: 0.35 },
        { name: 'cow_spot_haunch_r', z: L.rearZ + 0.05 * S, ang: -Math.PI * 0.46, w: 0.30 * S, h: 0.26 * S, cx: 1.55, cy: 0.40 },
        { name: 'cow_spot_shoulder_r', z: L.frontZ - 0.04 * S, ang: -Math.PI * 0.34, w: 0.24 * S, h: 0.22 * S, cx: 1.40, cy: 0.30 },
        { name: 'cow_spot_rump_dorsal', z: L.rearZ + 0.02 * S, ang: Math.PI * 0.14, w: 0.28 * S, h: 0.24 * S, cx: 1.30, cy: 0.32 }
    ];
    for (const sp of spotSpecs) {
        const frame = torsoSpec.evalSurfaceFrameAt(sp.z, sp.ang, 0.002 * S);
        const spotMesh = makeMesh(sp.name, makeCurvedPatch(sp.w, sp.h, 0.016 * S, sp.cx, sp.cy, { segX: 6, segY: 3, oval: 0.78 }), matSpot);
        spotMesh.position.set(...frame.pos);
        spotMesh.rotation.set(...frame.rotLongitudinal);
        bodyPivot.add(spotMesh);
    }

    // Sculpted dairy udder with 4 embedded teats under rear belly
    const sUdder = torsoSpec.evalAtZ(L.udderZ);
    const rUdder = 0.135 * S;
    const udderMesh = markNamedPart(makeMesh('cow_udder', makeSmoothBlob(rUdder, { wSeg: 12, hSeg: 10, amp: 0.04, scaleX: 1.05, scaleY: 0.82, scaleZ: 1.12, seed: 41 }), matMuzzle));
    udderMesh.position.set(0, sUdder.botY + 0.018 * S, L.udderZ);
    bodyPivot.add(udderMesh);

    const teatGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0.006 * S], [0.016 * S, 0.032 * S], [0.022 * S, 0.056 * S], [0, 0.062 * S]
    ], 8);
    for (const [tx, tz, tag] of [[-0.048, 0.042, 'fl'], [0.048, 0.042, 'fr'], [-0.042, -0.042, 'rl'], [0.042, -0.042, 'rr']]) {
        const teat = makeMesh(`cow_teat_${tag}`, teatGeo, matMuzzle);
        teat.position.set(tx * S, sUdder.botY - rUdder * 0.72, L.udderZ + tz * S);
        bodyPivot.add(teat);
    }
    teatGeo.dispose();

    // Skinned neck & head hierarchy
    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.028 * S,
        cheekboneFlare: 0.08
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'cow_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.175 * S, rMid: 0.148 * S, rTip: 0.115 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('cow_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, trim: matSpot, nostril: matDark
    }, {
        faceHost: headOffset, archetypeRole: 'equine_horse',
        irisColor: pal.iris, pupilShape: 'horizontal', hasArticulatedJaw: false
    });

    // Broad soft pink bovine muzzle pad + twin nostrils
    const muzzlePt = evalCreatureHeadPoint(headSpec, 0.86, 0, -0.022 * S);
    const muzzlePad = markNamedPart(makeMesh('cow_muzzle_pad', makeSmoothBlob(0.088 * S, {
        wSeg: 12, hSeg: 10, amp: 0.03, scaleX: 1.18, scaleY: 0.86, scaleZ: 0.78, seed: 53
    }), matMuzzle));
    muzzlePad.position.set(0, muzzlePt[1] - 0.018 * S, muzzlePt[2] - 0.010 * S);
    headOffset.add(muzzlePad);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nos = makeMesh(`cow_nostril_${side}`, makeSmoothBlob(0.018 * S, {
            wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.85, scaleY: 0.65, scaleZ: 0.55
        }), matDark);
        nos.position.set(sgn * 0.044 * S, muzzlePt[1] - 0.012 * S, muzzlePt[2] + 0.048 * S);
        nos.rotation.set(0, sgn * 0.28, sgn * -0.22);
        headOffset.add(nos);
    }

    // Asymmetric dark face blaze on right cheek/brow + fluffy crown forelock
    const blazePt = evalCreatureHeadPoint(headSpec, 0.36, -52, -0.002 * S);
    const faceBlaze = makeMesh('cow_face_patch_r', makeCurvedPatch(0.12 * S, 0.14 * S, 0.012 * S, 1.9, 1.2, { segX: 6, segY: 3, oval: 0.82 }), matSpot);
    faceBlaze.position.set(blazePt[0], blazePt[1], blazePt[2]);
    faceBlaze.rotation.set(0.15, -0.82, 0.12);
    headOffset.add(faceBlaze);

    const crownPt = evalCreatureHeadPoint(headSpec, 0.16, 0, -0.008 * S);
    for (const [fx, fy, fz, fr, fSeed] of [
        [0, 0.012, 0.016, 0.052, 61],
        [-0.036, 0.002, 0.012, 0.040, 67],
        [0.032, 0.004, 0.008, 0.038, 71]
    ]) {
        const tuft = makeMesh(`cow_forelock_${fSeed}`, makeSmoothBlob(fr * S, {
            wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.15, seed: fSeed
        }), matSpot);
        tuft.position.set(crownPt[0] + fx * S, crownPt[1] + fy * S, crownPt[2] + fz * S);
        headOffset.add(tuft);
    }

    // Curved bovine horns scaled by hornScale
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hRoot = evalCreatureHeadPoint(headSpec, 0.14, sgn * 48, -0.016 * S);
        const hPts = [
            [hRoot[0], hRoot[1], hRoot[2]],
            [hRoot[0] + sgn * L.hornLen * 0.48, hRoot[1] + L.hornLen * 0.24, hRoot[2] + L.hornLen * 0.12],
            [hRoot[0] + sgn * L.hornLen * 0.78, hRoot[1] + L.hornLen * 0.62, hRoot[2] + L.hornLen * 0.34],
            [hRoot[0] + sgn * L.hornLen * 0.66, hRoot[1] + L.hornLen * 0.96, hRoot[2] + L.hornLen * 0.48]
        ];
        const hornMesh = markNamedPart(makeMesh(`cow_horn_${side}`, makeTaperedTube(hPts, [0.032 * S, 0.025 * S, 0.016 * S, 0.005 * S], 10, 8), matHorn));
        headOffset.add(hornMesh);

        if (gearTier >= 3) {
            const ferrulePts = [
                [hRoot[0] + sgn * L.hornLen * 0.10, hRoot[1] + L.hornLen * 0.05, hRoot[2] + L.hornLen * 0.02],
                [hRoot[0] + sgn * L.hornLen * 0.28, hRoot[1] + L.hornLen * 0.14, hRoot[2] + L.hornLen * 0.07]
            ];
            headOffset.add(makeMesh(`cow_horn_ring_${side}`, makeTaperedTube(ferrulePts, [0.034 * S, 0.031 * S], 4, 8), matBrass));
        }
    }

    // Articulated floppy cow ears + Hero Asymmetry #1 (Left Ear Farm Tag)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earRoot = evalCreatureHeadPoint(headSpec, 0.14, sgn * 84, -0.014 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earRoot, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-15, 15], y: [-20, 20], z: [-28, 22] }
        }));
        const earOffset = makeBoneOffset(earPivot, `ear_${side}_offset`, [-L.headPitch * 0.62, sgn * -0.18, sgn * -0.22], [0, 0, 0], { isPreview: false });

        const earOuter = makeMesh(`cow_ear_outer_${side}`, makeSmoothBlob(0.068 * S, {
            wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.55, scaleY: 0.72, scaleZ: 0.36, seed: sgn > 0 ? 81 : 83
        }), side === 'r' ? matSpot : matCoat);
        earOuter.position.set(sgn * 0.078 * S, 0, 0);
        earOffset.add(earOuter);

        const earInner = makeMesh(`cow_ear_inner_${side}`, makeSmoothBlob(0.048 * S, {
            wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.45, scaleY: 0.56, scaleZ: 0.24
        }), matMuzzle);
        earInner.position.set(sgn * 0.076 * S, -0.004 * S, 0.012 * S);
        earOffset.add(earInner);

        if (side === 'l' && gearTier >= 1) {
            const tagBody = markNamedPart(makeMesh('cow_ear_tag_l', makeRoundedBox(0.048 * S, 0.062 * S, 0.012 * S, 0.004 * S, 1, 2.4), matTag));
            tagBody.position.set(0.095 * S, -0.044 * S, 0.012 * S);
            tagBody.rotation.set(0.12, 0.16, 0.08);
            earOffset.add(tagBody);
            mountSurfaceDecal('cow_ear_tag_num', tagBody, tagDecalMat, [0.040 * S, 0.052 * S], { face: '+z', surfaceOffset: 0.003 * S });
        }
    }

    // 4 digitigrade quadruped legs with exact +X sign law & flat-planted hooves
    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -12 : 38;
        const ankleX = isFront ? -6 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.058 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop; else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const legMat = (isFront && side === 'l') ? matSpot : matCoat;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, legMat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: 0.098 * S,
                rJoint: 0.064 * S,
                rEnd: 0.052 * S,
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

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', {
                primary: legMat, claw: matHoof
            }, { scale: S * 0.92 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);

            if (gearTier >= 3) {
                const wrap = makeMesh(`leg_wrap_${prefix}${side}`, makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.48, yEndFrac: 0.86, clearance: 0.010 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
                }), matLeather);
                leg.lowerAttachFrame.add(wrap);
            }
        }
    }

    // Skinned bovine tail + tufted tail switch
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S, style: 'terrestrial', name: 'cow_tail',
        points: [[0, 0, 0], [0, -0.18 * S, -0.11 * S], [0, -0.44 * S, -0.13 * S]],
        radii: [0.036 * S, 0.023 * S, 0.017 * S], boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-38, 38] } });
    }
    const tailTuft = markNamedPart(makeMesh('cow_tail_switch', makeSmoothBlob(0.056 * S, {
        wSeg: 10, hSeg: 8, amp: 0.09, scaleX: 0.78, scaleY: 1.48, scaleZ: 0.82, seed: 97
    }), matSpot));
    tailTuft.position.set(0, -0.042 * S, 0);
    tailRes.tipBone.add(tailTuft);

    // Tier 1+: Leather collar + swinging brass cowbell
    if (gearTier >= 1) {
        const collarPts = [];
        const nCollar = 16;
        for (let i = 0; i < nCollar; i++) {
            const ang = (i / nCollar) * Math.PI * 2;
            const info = neckRes.evalNeckSurfaceAt(0.28, ang, 0.012 * S);
            collarPts.push(info.inPivotPos);
        }
        const collarStrap = markNamedPart(makeMesh('cow_neck_collar', makeTaperedTube(collarPts, 0.026 * S, 18, 8, {
            closed: true, profile: 'strap', aspect: 1.85
        }), matLeather));
        neckRes.neckPivot.add(collarStrap);

        const buckleInfo = neckRes.evalNeckSurfaceAt(0.28, Math.PI * 0.5, 0.026 * S);
        const collarBuckle = makeMesh('cow_collar_buckle', makeRoundedBox(0.024 * S, 0.052 * S, 0.058 * S, 0.006 * S, 1, 2.4), matBrass);
        collarBuckle.position.set(...buckleInfo.localPos);
        buckleInfo.bone.add(collarBuckle);

        const bellMount = neckRes.evalNeckSurfaceAt(0.28, Math.PI, 0.024 * S);
        const cowbellPivot = markNamedPart(makeBonePivot('cowbell_pivot', bellMount.bone, bellMount.localPos, {
            role: 'bell_swing', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-30, 30], z: [-35, 35] }
        }));

        const bellLoop = makeMesh('cowbell_loop', makeRoundedBox(0.044 * S, 0.036 * S, 0.022 * S, 0.008 * S, 1, 2.4), matBrass);
        bellLoop.position.set(0, -0.010 * S, 0);
        cowbellPivot.add(bellLoop);

        const bellGeo = makeRoundedBox(0.112 * S, 0.118 * S, 0.078 * S, 0.014 * S, {
            segments: 2, smoothness: 2.35, taper: 0.66, taperAnchor: 'bottom'
        });
        const bellBody = markNamedPart(makeMesh('cowbell_body', bellGeo, matBrass));
        bellBody.position.set(0, -0.078 * S, 0);
        cowbellPivot.add(bellBody);
        mountSurfaceDecal('cowbell_emblem', bellBody, bellDecalMat, [0.064 * S, 0.064 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.004 * S });

        const bellClapper = makeMesh('cowbell_clapper', makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
        bellClapper.position.set(0, -0.142 * S, 0);
        cowbellPivot.add(bellClapper);

        const bellCharm = makeMesh('cowbell_charm', makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matGlow);
        bellCharm.position.set(0, -0.026 * S, 0.036 * S);
        cowbellPivot.add(bellCharm);
    }

    // Tier 2+: Conformed pasture blanket + Hero Asymmetry #2 (Right Flank Bedroll & Left Flank Milk Canister)
    if (gearTier >= 2) {
        const blanket = markNamedPart(makeMesh('cow_pasture_blanket', makeConformedSaddlePad(
            torsoSpec, L.saddleZ - 0.24 * S, L.saddleZ + 0.20 * S,
            { thickness: 0.018 * S, clearance: 0.010 * S, spanAngleDeg: 132 }
        ), matCloth));
        bodyPivot.add(blanket);

        const girthBelt = makeMesh('cow_girth_belt', makeConformedSaddlePad(
            torsoSpec, L.saddleZ - 0.04 * S, L.saddleZ + 0.04 * S,
            { thickness: 0.014 * S, clearance: 0.026 * S, spanAngleDeg: 146 }
        ), matLeather);
        bodyPivot.add(girthBelt);

        buildSaddleBedroll('cow_bedroll_r', torsoSpec, {
            cloth: matCloth, strap: matLeather, buckle: matBrass
        }, {
            scale: S, zCenter: L.saddleZ - 0.20 * S, placement: 'flank_longitudinal',
            side: 'r', radius: 0.052 * S, length: 0.26 * S, parent: bodyPivot
        });

        const pailFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ + 0.02 * S, Math.PI * 0.44, 0.054 * S);
        const pailGeo = makeLatheProfile([
            [0, -0.085 * S], [0.052 * S, -0.085 * S], [0.062 * S, 0.015 * S],
            [0.046 * S, 0.062 * S], [0.048 * S, 0.088 * S], [0, 0.092 * S]
        ], 12);
        const milkPail = markNamedPart(makeMesh('cow_milk_canister_l', pailGeo, matWood));
        milkPail.position.set(...pailFrame.pos);
        milkPail.rotation.set(0.08, 0, -0.22);
        bodyPivot.add(milkPail);
        pailGeo.dispose();

        const pailLid = makeMesh('cow_milk_canister_lid_l', makeRoundedBox(0.098 * S, 0.022 * S, 0.098 * S, 0.008 * S, 1, 2.4), matBrass);
        pailLid.position.set(pailFrame.pos[0] + 0.018 * S, pailFrame.pos[1] + 0.088 * S, pailFrame.pos[2] + 0.006 * S);
        pailLid.rotation.set(0.08, 0, -0.22);
        bodyPivot.add(pailLid);
    }

    // Tier 3: Conformed leather alpine halter + brass brow lantern (emissive in nightMode)
    if (gearTier >= 3) {
        const halterMesh = markNamedPart(makeMesh('cow_alpine_halter', makeConformedHeadArmor(headSpec, {
            tStart: 0.22, tEnd: 0.64, clearance: 0.012 * S, thickness: 0.010 * S, spanAngleDeg: 68
        }), matLeather));
        headOffset.add(halterMesh);

        const lampPt = evalCreatureHeadPoint(headSpec, 0.28, 0, 0.036 * S);
        const lampHousing = markNamedPart(makeMesh('cow_brow_lantern', makeRoundedBox(0.068 * S, 0.058 * S, 0.052 * S, 0.014 * S, 1, 2.4), matBrass));
        lampHousing.position.set(0, lampPt[1], lampPt[2]);
        headOffset.add(lampHousing);

        const lampLens = makeMesh('cow_brow_lantern_lens', makeSmoothBlob(0.024 * S, {
            wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.15, scaleY: 0.95, scaleZ: 0.65
        }), matGlow);
        lampLens.position.set(0, lampPt[1], lampPt[2] + 0.022 * S);
        headOffset.add(lampLens);
    }

    // Standard sockets & analytical colliders
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.028 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('saddlebag_l', bodyPivot, torsoSpec.evalSurfaceAt(L.saddleZ, Math.PI * 0.45, 0.03 * S), [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('saddlebag_r', bodyPivot, torsoSpec.evalSurfaceAt(L.saddleZ, -Math.PI * 0.45, 0.03 * S), [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.62, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.05 * S, L.headLen * 0.86], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_cow_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_cow_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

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
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4))
        }
    });
}