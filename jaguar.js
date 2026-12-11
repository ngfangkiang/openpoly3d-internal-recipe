// Asset: jaguar | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2B quadruped_mount) | Rig: quadruped_creature
// Vinyl-stylized muscular jungle jaguar with rosette markings, feline skull, digitigrade paws, and tiered Mesoamerican ceremonial gear.

export const meta = {
    id: 'jaguar',
    name: 'Jungle Jaguar',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wild_predator', 'rideable_mount', 'equippable_sockets'],
    sceneTags: ['jaguar', 'big_cat', 'feline', 'predator', 'jungle', 'wild', 'quadruped'],
    region: ['mesoamerica', 'amazon'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_jungle', options: ['golden_jungle', 'black_panther', 'jade_spirit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.18, min: 1.04, max: 1.32, step: 0.04 },
        armorTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Jungle Jaguar', values: { colorway: 'golden_jungle', accentColor: '', bodyLength: 1.18, armorTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Stalker', values: { colorway: 'golden_jungle', accentColor: '', bodyLength: 1.04, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Temple Guardian', values: { colorway: 'golden_jungle', accentColor: '#FF9E2C', bodyLength: 1.32, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Shadow Panther', values: { colorway: 'black_panther', accentColor: '#00E5FF', bodyLength: 1.20, armorTier: 1, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Jade Spirit Cat', values: { colorway: 'jade_spirit', accentColor: '#2EE6A6', bodyLength: 1.24, armorTier: 2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['black_panther_cub', 'mayan_temple_altar', 'tropical_kapok_tree', 'obsidian_macuahuitl'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeCurvedPatch, makeSmoothBlob, makeRoundedBox, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, blendSeamNormals,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_jungle', 'black_panther', 'jade_spirit'], 'golden_jungle');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.04, 1.32, 1.18);
    const armorTier = clampInt(options.armorTier, 0, 3, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, armorTier, nightMode, scale: S });

    const PALETTES = {
        golden_jungle: {
            coat: '#D98E32',
            belly: '#F5E4C3',
            spot: '#2B1F19',
            spotCenter: '#B86B22',
            earInner: '#D99A88',
            leather: '#5A3A22',
            gold: '#D4A24C',
            cloth: '#2E6F40',
            gem: '#2EE6A6',
            eye: '#F2B705'
        },
        black_panther: {
            coat: '#262932',
            belly: '#3B3F4C',
            spot: '#14161C',
            spotCenter: '#1E212A',
            earInner: '#594A4E',
            leather: '#3E2B22',
            gold: '#B8C4D0',
            cloth: '#4A2B5E',
            gem: '#00E5FF',
            eye: '#00E5FF'
        },
        jade_spirit: {
            coat: '#DCE8DF',
            belly: '#F6FBF7',
            spot: '#285947',
            spotCenter: '#4E8C73',
            earInner: '#B9D6C5',
            leather: '#4E3B2B',
            gold: '#E2B857',
            cloth: '#1E5B4C',
            gem: '#2EE6A6',
            eye: '#2EE6A6'
        }
    };

    const pal = PALETTES[colorway] || PALETTES.golden_jungle;
    const gemHex = resolveHex(accentColor, pal.gem);
    const eyeHex = resolveHex(accentColor, pal.eye);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.215 * S,
        chestRy: 0.225 * S,
        hipY: 0.58 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.02 * S,
        neckH: 0.24 * S,
        neckFwd: 0.22 * S,
        headLen: 0.34 * S,
        craniumW: 0.215 * S,
        craniumH: 0.195 * S,
        snoutW: 0.118 * S,
        snoutH: 0.105 * S,
        snoutDrop: 0.022 * S,
        pawClearY: 0.046 * S,
        armorTier
    });

    const matCoat = makeMat('mat_jaguar_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.54, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_jaguar_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.60, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matDark = makeMat('mat_jaguar_dark', 'organic_skin', {
        color: pal.spot, roughness: 0.58, metalness: 0.03
    });
    const matEarInner = makeMat('mat_jaguar_ear_inner', 'organic_skin', {
        color: pal.earInner, roughness: 0.50, metalness: 0.02
    });
    const matIvory = makeMat('mat_jaguar_ivory', 'secondary_trim', {
        color: '#F2EAD8', roughness: 0.32, metalness: 0.04, microKind: 'horn_bone'
    });
    const matGum = makeMat('mat_jaguar_gum', 'organic_skin', {
        color: '#6E3538', roughness: 0.42, metalness: 0.02
    });
    const matTongue = makeMat('mat_jaguar_tongue', 'organic_skin', {
        color: '#B85A60', roughness: 0.38, metalness: 0.02
    });
    const matLeather = makeMat('mat_jaguar_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_jaguar_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGold = makeMat('mat_jaguar_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGem = makeMat('mat_jaguar_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const drawRosetteCanvas = (ctx, w, h, dorsalMode) => {
        ctx.clearRect(0, 0, w, h);
        const clusters = dorsalMode
            ? [
                [0.50, 0.14, 0.09], [0.34, 0.24, 0.10], [0.66, 0.24, 0.10],
                [0.50, 0.36, 0.11], [0.30, 0.46, 0.10], [0.70, 0.46, 0.10],
                [0.50, 0.58, 0.11], [0.33, 0.69, 0.10], [0.67, 0.69, 0.10],
                [0.50, 0.82, 0.09]
            ]
            : [
                [0.18, 0.28, 0.10], [0.36, 0.24, 0.11], [0.56, 0.26, 0.11], [0.76, 0.30, 0.10],
                [0.24, 0.50, 0.11], [0.46, 0.48, 0.12], [0.68, 0.50, 0.11], [0.85, 0.52, 0.09],
                [0.18, 0.72, 0.09], [0.38, 0.72, 0.10], [0.60, 0.73, 0.10], [0.79, 0.72, 0.08]
            ];
        for (let i = 0; i < clusters.length; i++) {
            const [cxN, cyN, radN] = clusters[i];
            const cx = cxN * w;
            const cy = cyN * h;
            const rOuter = radN * Math.min(w, h);
            ctx.fillStyle = pal.spotCenter;
            ctx.beginPath();
            ctx.ellipse(cx, cy, rOuter * 0.72, rOuter * 0.62, (i % 3) * 0.35, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = pal.spot;
            const petals = 5;
            for (let p = 0; p < petals; p++) {
                const ang = (p / petals) * Math.PI * 2 + (i * 0.6);
                const px = cx + Math.cos(ang) * rOuter * 0.78;
                const py = cy + Math.sin(ang) * rOuter * 0.68;
                ctx.beginPath();
                ctx.ellipse(px, py, rOuter * 0.30, rOuter * 0.20, ang + Math.PI * 0.5, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.beginPath();
            ctx.arc(cx + rOuter * 0.08, cy - rOuter * 0.05, rOuter * 0.16, 0, Math.PI * 2);
            ctx.fill();
        }
    };

    const matRosetteFlank = makeCanvasDecal('mat_jaguar_rosette_flank', (ctx, w, h) => drawRosetteCanvas(ctx, w, h, false), {
        width: 256, height: 256, roughness: 0.56, metalness: 0.02, transparent: true, alphaTest: 0.22
    });
    const matRosetteDorsal = makeCanvasDecal('mat_jaguar_rosette_dorsal', (ctx, w, h) => drawRosetteCanvas(ctx, w, h, true), {
        width: 256, height: 256, roughness: 0.56, metalness: 0.02, transparent: true, alphaTest: 0.22
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_jungle;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_jaguar_coat) matByName.mat_jaguar_coat.color.set(p.coat);
        if (matByName.mat_jaguar_belly) matByName.mat_jaguar_belly.color.set(p.belly);
        if (matByName.mat_jaguar_dark) matByName.mat_jaguar_dark.color.set(p.spot);
        if (matByName.mat_jaguar_ear_inner) matByName.mat_jaguar_ear_inner.color.set(p.earInner);
        if (matByName.mat_jaguar_leather) matByName.mat_jaguar_leather.color.set(p.leather);
        if (matByName.mat_jaguar_cloth) matByName.mat_jaguar_cloth.color.set(p.cloth);
        if (matByName.mat_jaguar_gold) matByName.mat_jaguar_gold.color.set(p.gold);
        if (matByName.mat_jaguar_gem) {
            matByName.mat_jaguar_gem.color.set(g);
            setDayEmissive(matByName.mat_jaguar_gem, g, 0.22);
            setNightEmissive(matByName.mat_jaguar_gem, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-38, 38], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.94, 0.026 * S, {
        dorsalRidge: 0.03,
        sternalKeel: 0.14,
        bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.16, ribFluting: 0.06, flankTuck: 0.12, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('jaguar_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const bellyGeo = makeCurvedPatch(L.chestRx * 1.12, L.len * 0.62, 0.016 * S, 2.6 / S, 0.4 / S, { segX: 6, segY: 3, oval: 0.92 });
    const bellyMesh = makeMesh('jaguar_belly_patch', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.014 * S, L.saddleZ + 0.02 * S);
    bodyPivot.add(bellyMesh);

    const chestBibGeo = makeSmoothBlob(L.chestRx * 0.58, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.92, scaleY: 1.15, scaleZ: 0.72, seed: 11 });
    const chestBib = makeMesh('jaguar_chest_bib', chestBibGeo, matBelly);
    chestBib.position.set(0, sFront.cy - sFront.ry * 0.28, L.halfL * 0.74);
    bodyPivot.add(chestBib);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.62, scaleY: 1.24, scaleZ: 1.05, seed: side === 'l' ? 21 : 22 });
        const scap = makeMesh(`jaguar_scapula_${side}`, scapGeo, matCoat);
        scap.position.set(sgn * (sFront.rx * 0.78), sFront.cy + sFront.ry * 0.06, L.frontZ - 0.02 * S);
        scap.rotation.set(0.18, sgn * 0.14, sgn * -0.10);
        bodyPivot.add(scap);
        blendSeamNormals(scap, null, torsoMesh, null, 0.05 * S);

        const haunchGeo = makeSmoothBlob(0.125 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.66, scaleY: 1.18, scaleZ: 1.18, seed: side === 'l' ? 31 : 32 });
        const haunch = makeMesh(`jaguar_haunch_${side}`, haunchGeo, matCoat);
        haunch.position.set(sgn * (sRear.rx * 0.76), sRear.cy + sRear.ry * 0.02, L.rearZ + 0.01 * S);
        haunch.rotation.set(-0.16, sgn * -0.10, sgn * -0.08);
        bodyPivot.add(haunch);
        blendSeamNormals(haunch, null, torsoMesh, null, 0.05 * S);
    }

    mountSurfaceDecal('jaguar_rosette_flank_l', torsoMesh, matRosetteFlank, [L.len * 0.56, L.chestRy * 1.18], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.02 * S], parent: bodyPivot
    });
    mountSurfaceDecal('jaguar_rosette_flank_r', torsoMesh, matRosetteFlank, [L.len * 0.56, L.chestRy * 1.18], {
        face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.02 * S], parent: bodyPivot
    });
    mountSurfaceDecal('jaguar_rosette_dorsal', torsoMesh, matRosetteDorsal, [L.chestRx * 1.18, L.len * 0.54], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0], parent: bodyPivot
    });

    const scarFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ - 0.06 * S, -Math.PI * 0.36, 0.004 * S);
    const scarGeo = makeRoundedBox(0.008 * S, 0.006 * S, 0.075 * S, 0.002 * S, 1, 2.4);
    const scarMesh = makeMesh('jaguar_shoulder_scar', scarGeo, matEarInner);
    scarMesh.position.set(...scarFrame.pos);
    scarMesh.rotation.set(scarFrame.rotLongitudinal[0] + 0.25, scarFrame.rotLongitudinal[1], scarFrame.rotLongitudinal[2]);
    bodyPivot.add(scarMesh);

    const headSpec = {
        headProfile: 'feline',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: L.snoutDrop,
        browRidge: 0.018 * S,
        cheekboneFlare: 0.026 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        name: 'jaguar_neck',
        zNeck: L.halfL * 0.82,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.58,
        rMid: L.chestRy * 0.48,
        rTip: L.chestRy * 0.40,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    const throatScuteInfo = neckRes.evalNeckSurfaceAt(0.42, Math.PI, 0.004 * S);
    const throatBibGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.28, seed: 41 });
    const throatBib = makeMesh('jaguar_throat_fur', throatBibGeo, matBelly);
    throatBib.position.set(...throatScuteInfo.localPos);
    throatBib.rotation.x = throatScuteInfo.rotX;
    throatScuteInfo.bone.add(throatBib);

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-48, 48], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.14, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('jaguar_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat,
        trim: matDark,
        nostril: matDark,
        gum: matGum,
        teeth: matIvory,
        tongue: matTongue
    }, {
        faceHost: headOffset,
        archetypeRole: 'feline',
        irisColor: eyeHex,
        pupilShape: 'slit',
        hasArticulatedJaw: true,
        fangPairs: 2
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalCreatureHeadPoint(headSpec, 0.22, sgn * 50, -0.010 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earBase, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'z'],
            limitsDeg: { x: [-22, 18], z: [-18, 18] }
        }));
        const earShellGeo = makeSmoothBlob(0.044 * S, {
            wSeg: 10, hSeg: 8, amp: 0.04,
            scaleX: side === 'r' ? 0.92 : 1.0,
            scaleY: side === 'r' ? 0.98 : 1.06,
            scaleZ: 0.42,
            seed: side === 'l' ? 51 : 52
        });
        const earOuter = makeMesh(`jaguar_ear_outer_${side}`, earShellGeo, matDark);
        earOuter.position.set(sgn * 0.008 * S, 0.030 * S, -0.004 * S);
        earOuter.rotation.set(-0.18, sgn * 0.26, sgn * -0.22);
        earPivot.add(earOuter);

        const earInnerGeo = makeSmoothBlob(0.029 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 0.88, scaleY: 0.94, scaleZ: 0.28, seed: 55 });
        const earInner = makeMesh(`jaguar_ear_inner_${side}`, earInnerGeo, matEarInner);
        earInner.position.set(sgn * 0.009 * S, 0.028 * S, 0.008 * S);
        earInner.rotation.copy(earOuter.rotation);
        earPivot.add(earInner);

        const earSpotGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.95, scaleY: 0.95, scaleZ: 0.22, seed: 57 });
        const earSpot = makeMesh(`jaguar_ear_spot_${side}`, earSpotGeo, matBelly);
        earSpot.position.set(sgn * 0.007 * S, 0.032 * S, -0.020 * S);
        earSpot.rotation.copy(earOuter.rotation);
        earPivot.add(earSpot);

        const ruffPos = evalCreatureHeadPoint(headSpec, 0.34, sgn * 96, -0.008 * S);
        const ruffGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.65, scaleY: 0.92, scaleZ: 1.18, seed: side === 'l' ? 61 : 62 });
        const ruff = makeMesh(`jaguar_cheek_ruff_${side}`, ruffGeo, matBelly);
        ruff.position.set(ruffPos[0], ruffPos[1] - 0.014 * S, ruffPos[2] - 0.010 * S);
        ruff.rotation.set(0.12, sgn * 0.28, sgn * -0.18);
        headOffset.add(ruff);

        const whiskerRoot = evalCreatureHeadPoint(headSpec, 0.78, sgn * 84, -0.003 * S);
        for (let wi = 0; wi < 2; wi++) {
            const wSpreadY = (wi === 0 ? 0.008 : -0.006) * S;
            const wCurve = [
                [0, 0, 0],
                [sgn * 0.042 * S, wSpreadY - 0.004 * S, -0.006 * S],
                [sgn * 0.082 * S, wSpreadY - 0.014 * S, -0.018 * S]
            ];
            const wMesh = makeMesh(`jaguar_whisker_${side}_${wi}`, makeTaperedTube(wCurve, [0.0032 * S, 0.0022 * S, 0.0010 * S], 6, 6), matIvory, false);
            wMesh.position.set(whiskerRoot[0], whiskerRoot[1] + wSpreadY, whiskerRoot[2]);
            headOffset.add(wMesh);
        }
    }

    const deg = Math.PI / 180;
    const legLengths = { f: 0, r: 0 };
    const legRefs = {};
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -20;
        const lowerX = isFront ? -14 : 42;
        const ankleX = isFront ? 4 : -22;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - L.pawClearY) / Math.max(0.6, cosSum);
        legLengths[prefix] = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.088 : 0.094) * S,
                rJoint: 0.056 * S,
                rEnd: 0.044 * S,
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
            legRefs[`${prefix}${side}`] = leg;
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'feline_paw', {
                primary: matCoat, claw: matIvory, pad: matDark
            }, { scale: S * 0.90 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        style: 'terrestrial',
        name: 'jaguar_tail',
        points: [
            [0, 0, 0],
            [0, -0.15 * S, -0.22 * S],
            [0, -0.23 * S, -0.46 * S],
            [0, -0.13 * S, -0.66 * S]
        ],
        radii: [0.044 * S, 0.038 * S, 0.033 * S, 0.026 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 34], y: [-42, 42] } });
    }
    const tailTipGeo = makeSmoothBlob(0.030 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.92, scaleY: 0.92, scaleZ: 1.85, seed: 71 });
    const tailTip = makeMesh('jaguar_tail_tip', tailTipGeo, matDark);
    tailTip.position.set(0, 0.008 * S, -0.020 * S);
    tailRes.tipBone.add(tailTip);

    for (let bi = 0; bi < 2; bi++) {
        const bandRing = makeMesh(`jaguar_tail_ring_${bi}`, makeLatheProfile([
            [0.032 * S, -0.016 * S],
            [0.039 * S, -0.010 * S],
            [0.039 * S, 0.010 * S],
            [0.032 * S, 0.016 * S]
        ], 12), matDark);
        bandRing.rotation.x = Math.PI * 0.5;
        bandRing.position.set(0, -0.010 * S, (-0.07 - bi * 0.09) * S);
        tailRes.bones[1].add(bandRing);
    }

    if (armorTier >= 1) {
        const collarInfo = neckRes.evalNeckSurfaceAt(0.28, 0, 0);
        const rCollar = collarInfo.radius + 0.012 * S;
        const collarPts = [];
        const segC = 14;
        for (let ci = 0; ci <= segC; ci++) {
            const ang = (ci / segC) * Math.PI * 2;
            collarPts.push([Math.sin(ang) * rCollar, Math.cos(ang) * rCollar * 1.05, 0]);
        }
        const collarMesh = markNamedPart(makeMesh('jaguar_tribal_collar', makeTaperedTube(collarPts, 0.020 * S, 16, 8, { closed: true }), matLeather));
        collarMesh.position.set(0, 0.02 * S, 0.01 * S);
        collarMesh.rotation.x = 0.42;
        neckRes.bones[0].add(collarMesh);

        const amuletBase = neckRes.evalNeckSurfaceAt(0.26, Math.PI, 0.026 * S);
        const amuletFrame = makeMesh('jaguar_amulet_frame', makeRoundedBox(0.056 * S, 0.064 * S, 0.020 * S, 0.012 * S, 1, 2.4), matGold);
        amuletFrame.position.set(amuletBase.localPos[0] + 0.012 * S, amuletBase.localPos[1], amuletBase.localPos[2] + 0.012 * S);
        amuletFrame.rotation.set(amuletBase.rotX, 0.12, -0.08);
        amuletBase.bone.add(amuletFrame);

        const amuletGem = makeMesh('jaguar_amulet_gem', makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 0.88, scaleY: 1.05, scaleZ: 0.56, seed: 81 }), matGem);
        amuletGem.position.set(0, 0, 0.009 * S);
        amuletFrame.add(amuletGem);

        const leftBracer = makeMesh('jaguar_foreleg_bracer_l', makeConformedLimbCuff(legRefs.fl, {
            segment: 'lower', yStartFrac: 0.24, yEndFrac: 0.72, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S, radialSeg: 10
        }), matLeather);
        legRefs.fl.lowerAttachFrame.add(leftBracer);

        const bracerTrim = makeMesh('jaguar_bracer_stud_l', makeRoundedBox(0.022 * S, 0.026 * S, 0.014 * S, 0.005 * S, 1, 2.4), matGold);
        bracerTrim.position.set(0.052 * S, -legRefs.fl.limbSpec.lowerLen * 0.48, 0.016 * S);
        legRefs.fl.lowerAttachFrame.add(bracerTrim);
    }

    if (armorTier >= 2) {
        const browCirclet = markNamedPart(makeMesh('jaguar_brow_circlet', makeConformedHeadArmor(headSpec, {
            tStart: 0.14, tEnd: 0.56, spanAngleDeg: 70, thickness: 0.012 * S, clearance: 0.012 * S, crestHeight: 0.010 * S
        }), matGold));
        headOffset.add(browCirclet);

        const browGemPos = evalCreatureHeadPoint(headSpec, 0.34, 0, 0.036 * S);
        const browGem = makeMesh('jaguar_brow_gem', makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.90, scaleY: 1.0, scaleZ: 0.55, seed: 84 }), matGem);
        browGem.position.set(...browGemPos);
        headOffset.add(browGem);

        const warBlanket = markNamedPart(makeMesh('jaguar_war_blanket', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.18 * S, L.saddleZ + 0.18 * S, {
            spanAngleDeg: 112, thickness: 0.018 * S, clearance: 0.010 * S
        }), matCloth));
        bodyPivot.add(warBlanket);

        const blanketTrim = makeMesh('jaguar_blanket_trim', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.21 * S, L.saddleZ - 0.15 * S, {
            spanAngleDeg: 118, thickness: 0.014 * S, clearance: 0.018 * S
        }), matGold);
        bodyPivot.add(blanketTrim);
    }

    if (armorTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pauldronFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ - 0.04 * S, sgn * Math.PI * 0.42, 0.018 * S);
            const guardGeo = makeCurvedPatch(0.16 * S, 0.15 * S, 0.014 * S, 2.2 / S, 1.4 / S, { segX: 6, segY: 3, oval: 0.85 });
            const guard = makeMesh(`jaguar_shoulder_guard_${side}`, guardGeo, matGold);
            guard.position.set(...pauldronFrame.pos);
            guard.rotation.set(pauldronFrame.rotLongitudinal[0], pauldronFrame.rotLongitudinal[1] + sgn * Math.PI * 0.5, pauldronFrame.rotLongitudinal[2]);
            bodyPivot.add(guard);

            const guardGem = makeMesh(`jaguar_guard_gem_${side}`, makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.5, seed: side === 'l' ? 91 : 92 }), matGem);
            guardGem.position.set(0, 0, 0.012 * S);
            guard.add(guardGem);

            const hindAnklet = makeMesh(`jaguar_hind_anklet_${side}`, makeConformedLimbCuff(legRefs[`r${side}`], {
                segment: 'lower', yStartFrac: 0.30, yEndFrac: 0.74, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S, radialSeg: 10
            }), matGold);
            legRefs[`r${side}`].lowerAttachFrame.add(hindAnklet);
        }

        const rightBracer = makeMesh('jaguar_foreleg_bracer_r', makeConformedLimbCuff(legRefs.fr, {
            segment: 'lower', yStartFrac: 0.24, yEndFrac: 0.72, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S, radialSeg: 10
        }), matGold);
        legRefs.fr.lowerAttachFrame.add(rightBracer);

        for (let fi = 0; fi < 3; fi++) {
            const zPlume = L.saddleZ + 0.20 * S + fi * 0.036 * S;
            const plumePt = torsoSpec.evalSurfaceAt(zPlume, 0, 0.010 * S);
            const plumeGeo = makeRoundedBox(0.022 * S, (0.095 - fi * 0.016) * S, 0.016 * S, 0.006 * S, 1, 2.4, 0.55);
            const plume = makeMesh(`jaguar_crest_plume_${fi}`, plumeGeo, fi === 1 ? matGem : matCloth);
            plume.position.set(plumePt[0], plumePt[1] + 0.035 * S, plumePt[2]);
            plume.rotation.set(-0.36 - fi * 0.08, (rand() - 0.5) * 0.06, 0);
            bodyPivot.add(plume);
        }
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.026 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.56, L.headLen * 0.16], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthParent = (faceRes && faceRes.jawHost) ? faceRes.jawHost : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.04 * S, L.headLen * 0.74];
    addSocket('mouth_fx', mouthParent, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('collar_charm', neckRes.bones[0], [0, -L.chestRy * 0.44, 0.05 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_jaguar_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_jaguar_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((legLengths.f + legLengths.r) * 0.5).toFixed(4)),
            frontLegLength: Number(legLengths.f.toFixed(4)),
            rearLegLength: Number(legLengths.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number((legLengths.r * 0.22).toFixed(4))
        }
    });
}