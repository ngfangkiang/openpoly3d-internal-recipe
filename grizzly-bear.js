// Asset: grizzly_bear | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02b_quadruped_mount) | Rig: quadruped_creature | Pivot: bottom-center
// Sculpted grizzly bear with muscular shoulder hump, 3-zone countershading, articulated jaw/ears, and optional wildlife tracker & pack gear.

export const meta = {
    id: 'grizzly_bear',
    name: 'Grizzly Bear',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wild_predator', 'equippable_sockets'],
    sceneTags: ['bear', 'grizzly', 'wildlife', 'forest', 'quadruped', 'predator'],
    region: ['north_america', 'mountain_forest'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'kodiak_brown', options: ['kodiak_brown', 'silver_tip', 'cinnamon_bear', 'spirit_kermode'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.42, min: 1.24, max: 1.58, step: 0.06 },
        humpScale: { type: 'number', group: 'proportion', default: 1.05, min: 0.80, max: 1.30, step: 0.05 },
        gearTier: { type: 'number', group: 'structure', default: 0, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.20, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Kodiak Grizzly', values: { colorway: 'kodiak_brown', accentColor: '', bodyLength: 1.42, humpScale: 1.05, gearTier: 0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Grizzly', values: { colorway: 'cinnamon_bear', accentColor: '', bodyLength: 1.24, humpScale: 0.80, gearTier: 0, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Alpha Pack Kodiak', values: { colorway: 'silver_tip', accentColor: '', bodyLength: 1.58, humpScale: 1.30, gearTier: 2, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Tagged Night Stalker', values: { colorway: 'spirit_kermode', accentColor: '#FF9E2C', bodyLength: 1.44, humpScale: 1.10, gearTier: 1, nightMode: true, scale: 1.04 } },
        alt_silhouette: { label: 'Frontier Pack Bear', values: { colorway: 'kodiak_brown', accentColor: '#00E5FF', bodyLength: 1.48, humpScale: 1.15, gearTier: 2, nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['timber_wolf', 'mountain_elk', 'pine_log_den', 'ranger_camp_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, blendSeamNormals,
        makeConformedSaddlePad, buildSaddleBedroll, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeSmoothBlob, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['kodiak_brown', 'silver_tip', 'cinnamon_bear', 'spirit_kermode'], 'kodiak_brown');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.24, 1.58, 1.42);
    const humpScale = clamp(options.humpScale, 0.80, 1.30, 1.05);
    const gearTier = clampInt(options.gearTier, 0, 2, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.82, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, humpScale, gearTier, nightMode, scale: S });

    const PALETTES = {
        kodiak_brown: { fur: '#6B4429', darkFur: '#3E2516', muzzle: '#A67C58', belly: '#8C6242', scar: '#C99B7B', iris: '#4A2B13', leather: '#5A3A22', canvas: '#BFA782', brass: '#D4A24C', beacon: '#FF9E2C' },
        silver_tip: { fur: '#5E4B3C', darkFur: '#342A23', muzzle: '#9B8774', belly: '#827060', scar: '#C8B8A8', iris: '#5E3818', leather: '#4D3321', canvas: '#9E9788', brass: '#C9A255', beacon: '#00E5FF' },
        cinnamon_bear: { fur: '#8A4E2A', darkFur: '#542B16', muzzle: '#C28D63', belly: '#A86E46', scar: '#D8A989', iris: '#5A3214', leather: '#5C3A20', canvas: '#C7AE8A', brass: '#D8A84E', beacon: '#FF9E2C' },
        spirit_kermode: { fur: '#DDD5C7', darkFur: '#B5AA98', muzzle: '#EFE8DC', belly: '#EAE3D6', scar: '#C9B2A4', iris: '#3B281A', leather: '#4A3828', canvas: '#6E7D68', brass: '#D4A24C', beacon: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.kodiak_brown;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.36 * S,
        chestRy: 0.38 * S,
        hipY: 0.78 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: -0.02 * S,
        headLen: 0.44 * S,
        craniumW: 0.28 * S,
        craniumH: 0.26 * S,
        snoutW: 0.145 * S,
        snoutH: 0.135 * S,
        neckH: 0.22 * S,
        neckFwd: 0.24 * S,
        humpScale,
        gearTier
    });

    const matFur = makeMat('mat_bear_fur', 'organic_skin', { color: pal.fur, roughness: 0.86, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm' });
    const matDarkFur = makeMat('mat_bear_dark_fur', 'secondary_trim', { color: pal.darkFur, roughness: 0.88, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm' });
    const matMuzzle = makeMat('mat_bear_muzzle', 'organic_skin', { color: pal.muzzle, roughness: 0.78, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm' });
    const matBelly = makeMat('mat_bear_belly', 'organic_skin', { color: pal.belly, roughness: 0.86, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm' });
    const matScar = makeMat('mat_bear_scar', 'organic_skin', { color: pal.scar, roughness: 0.62, metalness: 0.02 });
    const matNose = makeMat('mat_bear_nose', 'organic_skin', { color: '#1E1A18', roughness: 0.28, metalness: 0.04 });
    const matClaw = makeMat('mat_bear_claw', 'secondary_trim', { color: '#D8CBB3', roughness: 0.42, metalness: 0.05, microKind: 'horn_bone' });
    const matGum = makeMat('mat_bear_gum', 'organic_skin', { color: '#5E2D2D', roughness: 0.44, metalness: 0.02 });
    const matTongue = makeMat('mat_bear_tongue', 'organic_skin', { color: '#A34E52', roughness: 0.46, metalness: 0.02 });
    const matLeather = makeMat('mat_bear_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matCanvas = makeMat('mat_bear_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_bear_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matBeacon = makeMat('mat_bear_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.12,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const tagDecalMat = makeCanvasDecal('mat_bear_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#E8B838';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2A2118';
        ctx.lineWidth = Math.round(w * 0.06);
        ctx.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
        ctx.fillStyle = '#1E1A16';
        ctx.font = `bold ${Math.round(h * 0.44)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('G-47', w * 0.5, h * 0.54, w * 0.78);
    }, { width: 256, height: 192, roughness: 0.55, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.kodiak_brown;
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_bear_fur) matByName.mat_bear_fur.color.set(p.fur);
        if (matByName.mat_bear_dark_fur) matByName.mat_bear_dark_fur.color.set(p.darkFur);
        if (matByName.mat_bear_muzzle) matByName.mat_bear_muzzle.color.set(p.muzzle);
        if (matByName.mat_bear_belly) matByName.mat_bear_belly.color.set(p.belly);
        if (matByName.mat_bear_scar) matByName.mat_bear_scar.color.set(p.scar);
        if (matByName.mat_bear_leather) matByName.mat_bear_leather.color.set(p.leather);
        if (matByName.mat_bear_canvas) matByName.mat_bear_canvas.color.set(p.canvas);
        if (matByName.mat_bear_brass) matByName.mat_bear_brass.color.set(p.brass);
        if (matByName.mat_bear_beacon) {
            matByName.mat_bear_beacon.color.set(b);
            setDayEmissive(matByName.mat_bear_beacon, b, 0.18);
            setNightEmissive(matByName.mat_bear_beacon, b, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.96, 1.02, 0.05 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.06,
        bellyFlat: 0.10,
        muscleProfile: { pectoralBulge: 0.16, ribFluting: 0.04, flankTuck: 0.04, haunchFlare: 0.18 }
    });
    const torsoMesh = markNamedPart(makeMesh('bear_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 20, radialSeg: 16 }), matFur));
    bodyPivot.add(torsoMesh);
    torsoMesh.updateMatrix();

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Grizzly signature muscular shoulder hump
    const humpGeo = makeSmoothBlob(0.24 * S * L.humpScale, { wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.2, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.32, seed: 11 });
    const humpMesh = markNamedPart(makeMesh('bear_shoulder_hump', humpGeo, matDarkFur));
    humpMesh.position.set(0, sFront.topY - 0.06 * S, L.frontZ * 0.86);
    bodyPivot.add(humpMesh);
    humpMesh.updateMatrix();
    blendSeamNormals(humpMesh, humpMesh.matrix, torsoMesh, torsoMesh.matrix, 0.10 * S);
    humpGeo.dispose();

    // Static muscular scapulae & haunches on body_pivot (seam-blended to torso)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.0, scaleX: 0.76, scaleY: 1.15, scaleZ: 1.08, seed: side === 'l' ? 21 : 22 });
        const scapMesh = makeMesh(`bear_scapula_${side}`, scapGeo, matFur);
        scapMesh.position.set(sgn * (sFront.rx * 0.74), sFront.cy + 0.02 * S, L.frontZ * 0.96);
        bodyPivot.add(scapMesh);
        scapMesh.updateMatrix();
        blendSeamNormals(scapMesh, scapMesh.matrix, torsoMesh, torsoMesh.matrix, 0.08 * S);
        scapGeo.dispose();

        const haunchGeo = makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 1.8, scaleX: 0.78, scaleY: 1.18, scaleZ: 1.20, seed: side === 'l' ? 31 : 32 });
        const haunchMesh = makeMesh(`bear_haunch_${side}`, haunchGeo, matFur);
        haunchMesh.position.set(sgn * (sRear.rx * 0.72), sRear.cy + 0.01 * S, L.rearZ * 0.95);
        bodyPivot.add(haunchMesh);
        haunchMesh.updateMatrix();
        blendSeamNormals(haunchMesh, haunchMesh.matrix, torsoMesh, torsoMesh.matrix, 0.08 * S);
        haunchGeo.dispose();
    }

    // Warm ventral countershading belly patch
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.25, L.len * 0.56, 0.014 * S, 1.4, 0.3, { segX: 6, segY: 3, oval: 0.85 });
    const bellyMesh = makeMesh('bear_belly_patch', bellyGeo, matBelly);
    bellyMesh.position.set(0, sMid.botY + 0.012 * S, 0);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    // Dorsal fur tufts along shoulder hump & spine (keep clear of saddle seat when gearTier >= 2)
    const tuftZs = [L.frontZ * 1.06, L.frontZ * 0.68, L.rearZ * 0.55, L.rearZ * 1.02];
    for (const [idx, tz] of tuftZs.entries()) {
        if (L.gearTier >= 2 && Math.abs(tz - L.saddleZ) <= 0.24 * S) continue;
        const sf = torsoSpec.evalSurfaceFrameAt(tz, 0, -0.012 * S);
        const rTuft = (idx < 2 ? 0.072 : 0.058) * S;
        const tuftGeo = makeSmoothBlob(rTuft, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.1, scaleX: 0.85, scaleY: 0.65, scaleZ: 1.55, seed: 40 + idx });
        const tuft = makeMesh(`bear_dorsal_tuft_${idx}`, tuftGeo, matDarkFur);
        tuft.position.set(sf.pos[0], sf.pos[1] + (idx < 2 ? 0.055 * S * L.humpScale : 0.0), sf.pos[2]);
        tuft.rotation.set(-0.22 + (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.08);
        bodyPivot.add(tuft);
        tuftGeo.dispose();
    }

    // Asymmetric left-shoulder battle scar
    const scarFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ * 0.82, Math.PI * 0.36, 0.003 * S);
    const scarFlankGeo = makeRoundedBox(0.016 * S, 0.010 * S, 0.13 * S, 0.004 * S, 1, 2.2);
    const scarFlank = makeMesh('bear_scar_shoulder', scarFlankGeo, matScar);
    scarFlank.position.set(...scarFrame.pos);
    scarFlank.rotation.set(0.28, 0.35, -0.45);
    bodyPivot.add(scarFlank);
    scarFlankGeo.dispose();

    // Muscular bear neck & ruff
    const headSpec = {
        headProfile: 'canine_fox',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.022 * S,
        browRidge: 0.028 * S,
        cheekboneFlare: 0.036 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matFur, {
        scale: S, name: 'bear_neck', zNeck: L.halfL * 0.82,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.58, rMid: L.chestRy * 0.52, rTip: L.chestRy * 0.44,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    for (const [idx, u] of [0.22, 0.50, 0.74].entries()) {
        const dInfo = neckRes.evalNeckAt(u, -0.010 * S);
        const maneGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.0, scaleX: 1.15, scaleY: 0.75, scaleZ: 1.35, seed: 60 + idx });
        const mane = makeMesh(`bear_neck_mane_${idx}`, maneGeo, matDarkFur);
        mane.position.set(...dInfo.localPos);
        mane.rotation.x = -0.25;
        dInfo.bone.add(mane);
        maneGeo.dispose();

        const vInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.010 * S);
        const ruffGeo = makeSmoothBlob(0.074 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.8, scaleX: 1.35, scaleY: 0.68, scaleZ: 1.25, seed: 70 + idx });
        const ruff = makeMesh(`bear_chest_ruff_${idx}`, ruffGeo, matBelly);
        ruff.position.set(...vInfo.localPos);
        ruff.rotation.x = vInfo.rotX;
        vInfo.bone.add(ruff);
        ruffGeo.dispose();
    }

    // Head, facial features, articulated jaw, rounded bear ears & cheek ruffs
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.22, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('bear_head', makeCreatureHeadLoft(headSpec), matFur));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matFur, primary: matMuzzle, trim: matDarkFur,
        nostril: matNose, gum: matGum, teeth: matClaw, tongue: matTongue
    }, {
        faceHost: headOffset, archetypeRole: 'canine_fox',
        irisColor: pal.iris, pupilShape: 'round',
        hasArticulatedJaw: true, jawOpenRatio: nightMode ? 0.24 : 0.08,
        fangPairs: 2, browFierceness: 0.48, attachCorrectives: true
    });

    // Lighter muzzle bridge highlight & cheek fur ruffs
    const muzzleBridgePt = evalCreatureHeadPoint(headSpec, 0.72, 0, -0.006 * S);
    const muzzlePatchGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.12, scaleY: 0.72, scaleZ: 1.48, seed: 81 });
    const muzzlePatch = makeMesh('bear_muzzle_bridge', muzzlePatchGeo, matMuzzle);
    muzzlePatch.position.set(0, muzzleBridgePt[1] - 0.008 * S, muzzleBridgePt[2]);
    headOffset.add(muzzlePatch);
    muzzlePatchGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPt = evalCreatureHeadPoint(headSpec, 0.28, sgn * 82, -0.016 * S);
        const cheekGeo = makeSmoothBlob(0.072 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.8, scaleX: 0.72, scaleY: 0.92, scaleZ: 1.25, seed: side === 'l' ? 85 : 86 });
        const cheekTuft = makeMesh(`bear_cheek_tuft_${side}`, cheekGeo, matFur);
        cheekTuft.position.set(...cheekPt);
        cheekTuft.rotation.set(0.15, sgn * 0.25, -sgn * 0.18);
        headOffset.add(cheekTuft);
        cheekGeo.dispose();

        // Rounded cupped grizzly ears
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.16, sgn * 44, -0.018 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-22, 18], z: [-18, 18] }
        }));
        const earOff = makeOffsetGroup(earPivot, `ear_${side}_offset`, {
            rot: [-0.14, sgn * 0.24, -sgn * (side === 'r' ? 0.34 : 0.24)]
        });
        const rEar = 0.056 * S;
        const earOuterGeo = makeSmoothBlob(rEar, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.05, scaleY: 0.96, scaleZ: 0.44, seed: side === 'l' ? 91 : 92 });
        const earOuter = makeMesh(`bear_ear_${side}`, earOuterGeo, matDarkFur);
        earOuter.position.set(0, rEar * 0.55, 0);
        earOff.add(earOuter);
        earOuterGeo.dispose();

        const earInnerGeo = makeSmoothBlob(rEar * 0.66, { wSeg: 8, hSeg: 6, amp: 0.03, freq: 2.0, scaleX: 0.96, scaleY: 0.88, scaleZ: 0.28, seed: side === 'l' ? 93 : 94 });
        const earInner = makeMesh(`bear_ear_inner_${side}`, earInnerGeo, matMuzzle);
        earInner.position.set(0, rEar * 0.52, rEar * 0.24);
        earOff.add(earInner);
        earInnerGeo.dispose();

        // Asymmetric wildlife research ear tag on left ear when gearTier >= 1
        if (L.gearTier >= 1 && side === 'l') {
            const tagGeo = makeRoundedBox(0.046 * S, 0.036 * S, 0.010 * S, 0.003 * S, 1, 2.2);
            const tagMesh = makeMesh('bear_ear_tag_l', tagGeo, matBrass);
            tagMesh.position.set(rEar * 0.72, rEar * 0.42, 0.006 * S);
            tagMesh.rotation.set(0.08, 0.22, -0.30);
            earOff.add(tagMesh);
            mountSurfaceDecal('bear_ear_tag_decal', tagMesh, tagDecalMat, [0.038 * S, 0.028 * S], { face: '+z', surfaceOffset: 0.003 });
            tagGeo.dispose();
        }
    }

    // Asymmetric brow scar on right side of face
    const browScarPt = evalCreatureHeadPoint(headSpec, 0.42, -32, 0.004 * S);
    const browScarGeo = makeRoundedBox(0.010 * S, 0.008 * S, 0.068 * S, 0.003 * S, 1, 2.2);
    const browScar = makeMesh('bear_scar_brow', browScarGeo, matScar);
    browScar.position.set(...browScarPt);
    browScar.rotation.set(0.24, -0.45, 0.35);
    headOffset.add(browScar);
    browScarGeo.dispose();

    // 4 heavy skinned quadruped legs obeying Front (+X/-X) & Rear (-X/+X/-X) sign law
    const deg = Math.PI / 180;
    const footClearY = 0.056 * S;
    let frontLegLen = L.hipY - footClearY;
    let rearLegLen = L.hipY - footClearY;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 36;
        const ankleX = isFront ? -4 : -18;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.44 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.20;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - footClearY) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop; else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matFur, {
                digitigrade: true,
                upperLen: totalDrop * 0.44,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.20,
                rTop: (isFront ? 0.145 : 0.155) * S,
                rJoint: 0.105 * S,
                rEnd: 0.088 * S,
                chubbyFlare: 0.22,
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

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'canine_paw', {
                primary: matDarkFur, claw: matClaw, pad: matNose
            }, { scale: S * 1.24 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);
        }
    }

    // Short stumpy grizzly tail
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matDarkFur, {
        scale: S, style: 'terrestrial', name: 'bear_tail',
        zAttach: -L.halfL * 0.84,
        points: [[0, 0, 0], [0, -0.04 * S, -0.08 * S], [0, -0.09 * S, -0.14 * S]],
        radii: [0.064 * S, 0.056 * S, 0.032 * S],
        boneCount: 2, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-30, 30] } });
    }

    // Structure tier 1: Wildlife GPS tracker collar + glowing beacon LED
    if (L.gearTier >= 1) {
        const cInfo = neckRes.evalNeckAt(0.36, 0);
        const rCollar = cInfo.radius + 0.016 * S;
        const collarPts = [];
        const segs = 18;
        for (let i = 0; i <= segs; i++) {
            const ang = (i / segs) * Math.PI * 2;
            collarPts.push([Math.sin(ang) * rCollar * 0.96, Math.cos(ang) * rCollar * 1.06, 0]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.024 * S, { tubularSeg: 24, radialSeg: 8, profile: 'strap', aspect: 2.1, closed: true });
        const collarMesh = markNamedPart(makeMesh('bear_tracker_collar', collarGeo, matLeather));
        collarMesh.position.set(...cInfo.localPos);
        collarMesh.rotation.x = 0.24;
        cInfo.bone.add(collarMesh);
        collarGeo.dispose();

        const boxGeo = makeRoundedBox(0.072 * S, 0.058 * S, 0.046 * S, 0.010 * S, 1, 2.4);
        const gpsBox = makeMesh('bear_gps_pod', boxGeo, matBrass);
        gpsBox.position.set(0, -rCollar * 1.08, 0.012 * S);
        collarMesh.add(gpsBox);
        boxGeo.dispose();

        const ledGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.010 * S], [0.009 * S, 0.016 * S], [0, 0.016 * S]], 10);
        const ledMesh = makeMesh('bear_gps_beacon', ledGeo, matBeacon);
        ledMesh.position.set(0, -0.002 * S, 0.022 * S);
        ledMesh.rotation.x = Math.PI * 0.5;
        gpsBox.add(ledMesh);
        ledGeo.dispose();
    }

    // Structure tier 2: Frontier pack pad, conformed right-flank bedroll & left-flank satchel
    if (L.gearTier >= 2) {
        const padMesh = markNamedPart(makeMesh('bear_pack_pad', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.24 * S, L.saddleZ + 0.20 * S, { thickness: 0.024 * S, clearance: 0.010 * S }), matLeather));
        bodyPivot.add(padMesh);

        buildSaddleBedroll('bear_bedroll_r', torsoSpec, { cloth: matCanvas, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.16 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const bagFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.10 * S, Math.PI * 0.44, 0.042 * S);
        const bagGeo = makeRoundedBox(0.10 * S, 0.18 * S, 0.22 * S, 0.024 * S, 2, 2.4);
        const bagMesh = markNamedPart(makeMesh('bear_satchel_l', bagGeo, matLeather));
        bagMesh.position.set(...bagFrame.pos);
        bagMesh.rotation.set(bagFrame.rotLongitudinal[0], bagFrame.rotLongitudinal[1], -0.28);
        bodyPivot.add(bagMesh);
        bagGeo.dispose();

        const claspGeo = makeRoundedBox(0.026 * S, 0.036 * S, 0.034 * S, 0.006 * S, 1, 2.2);
        const claspMesh = makeMesh('bear_satchel_clasp', claspGeo, matBrass);
        claspMesh.position.set(0.050 * S, 0.012 * S, 0);
        bagMesh.add(claspMesh);
        claspGeo.dispose();
    }

    // Standard quadruped sockets & analytical colliders
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (L.gearTier >= 2 ? 0.036 : 0.012) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.52, L.headLen * 0.12], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', (faceRes && faceRes.jawPivot) || headOffset, [0, -0.02 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddlebag_l', bodyPivot, torsoSpec.evalSurfaceAt(L.saddleZ - 0.10 * S, Math.PI * 0.46, 0.035 * S), [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('saddlebag_r', bodyPivot, torsoSpec.evalSurfaceAt(L.saddleZ - 0.10 * S, -Math.PI * 0.46, 0.035 * S), [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_bear_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addCollider({ name: 'col_bear_head', type: 'sphere', parentNode: headPivot, center: [0, 0.02 * S, L.headLen * 0.34], radius: L.craniumW * 0.62, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4))
        }
    });
}