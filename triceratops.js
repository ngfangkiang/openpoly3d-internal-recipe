// Asset: triceratops | Pack: dinosaur | OpenPoly3D V1.0 Recipe
// Blueprint: Armored ceratopsian quadruped mount with 3-zone countershading, scalloped bony frill,
// three curved horns, asymmetric battle-scarred horn + bronze band, and tiered expedition barding.

export const meta = {
    id: 'triceratops',
    name: 'Triceratops',
    pack: 'dinosaur',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['dinosaur', 'triceratops', 'ceratopsian', 'prehistoric', 'quadruped', 'mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jungle_jade', options: ['jungle_jade', 'mesa_ochre', 'volcanic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 2.35, min: 2.05, max: 2.65, step: 0.10 },
        hornOrCrestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.10 },
        armorTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Jungle Bull', values: { colorway: 'jungle_jade', accentColor: '', bodyLength: 2.35, hornOrCrestScale: 1.0, armorTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Juvenile', values: { colorway: 'mesa_ochre', accentColor: '', bodyLength: 2.05, hornOrCrestScale: 0.75, armorTier: 0, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'War Behemoth', values: { colorway: 'volcanic_slate', accentColor: '#FF9E2C', bodyLength: 2.65, hornOrCrestScale: 1.30, armorTier: 3, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Volcanic Night', values: { colorway: 'volcanic_slate', accentColor: '#00E5FF', bodyLength: 2.40, hornOrCrestScale: 1.10, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mesa Expedition', values: { colorway: 'mesa_ochre', accentColor: '#FF9E2C', bodyLength: 2.25, hornOrCrestScale: 1.20, armorTier: 2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tyrannosaurus_rex', 'stegosaurus', 'ankylosaurus', 'prehistoric_fern_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSmoothBlob,
        blendSeamNormals, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jungle_jade', 'mesa_ochre', 'volcanic_slate'], 'jungle_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 2.05, 2.65, 2.35);
    const hornOrCrestScale = clamp(options.hornOrCrestScale, 0.75, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornOrCrestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        jungle_jade: {
            hide: '#3E6B4C', belly: '#C9B88C', frill: '#2F5943', spot: '#D98B38',
            horn: '#E8DEC6', beak: '#463C34', leather: '#5E3A22', bronze: '#D4A24C',
            cloth: '#B84A39', iris: '#F2A52C', gem: '#FF9E2C'
        },
        mesa_ochre: {
            hide: '#9B5833', belly: '#DFC59A', frill: '#7A3D22', spot: '#E6B84C',
            horn: '#EFE4CC', beak: '#3E322B', leather: '#4F301B', bronze: '#C89844',
            cloth: '#2F6B6B', iris: '#E07A22', gem: '#FF9E2C'
        },
        volcanic_slate: {
            hide: '#454C56', belly: '#9BA0A6', frill: '#343A44', spot: '#D94F3D',
            horn: '#DCD6C8', beak: '#282C33', leather: '#3B2A22', bronze: '#A2AEB8',
            cloth: '#8A2D3B', iris: '#FF6B35', gem: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.jungle_jade;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.52 * S,
        chestRy: 0.56 * S,
        hipY: 1.02 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.30 * S,
        saddleZ: 0.04 * S,
        neckH: 0.24 * S,
        neckFwd: 0.36 * S,
        headLen: 0.72 * S,
        frillW: 0.96 * S * (0.85 + 0.15 * hornOrCrestScale),
        frillH: 0.84 * S * (0.85 + 0.15 * hornOrCrestScale),
        hornScale: hornOrCrestScale,
        tailLen: 1.28 * S
    });

    const matHide = makeMat('mat_trike_hide', 'organic_skin', { color: pal.hide, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm' });
    const matBelly = makeMat('mat_trike_belly', 'organic_skin', { color: pal.belly, roughness: 0.54, metalness: 0.02, microKind: 'scales', aoMode: 'warm' });
    const matFrill = makeMat('mat_trike_frill', 'primary_surface', { color: pal.frill, roughness: 0.48, metalness: 0.04, microKind: 'scales', aoMode: 'warm' });
    const matHorn = makeMat('mat_trike_horn', 'secondary_trim', { color: pal.horn, roughness: 0.38, metalness: 0.04, microKind: 'horn_bone' });
    const matBeak = makeMat('mat_trike_beak', 'stone_mineral', { color: pal.beak, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone' });
    const matLeather = makeMat('mat_trike_leather', 'secondary_trim', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matBronze = makeMat('mat_trike_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matCloth = makeMat('mat_trike_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_trike_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.15,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalFrillMat = makeCanvasDecal('mat_trike_frill_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const drawEyeSpot = (cx, cy, rx, ry) => {
            ctx.save();
            ctx.fillStyle = pal.spot;
            ctx.beginPath();
            ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.lineWidth = w * 0.018;
            ctx.strokeStyle = pal.horn;
            ctx.stroke();
            ctx.fillStyle = '#241E1A';
            ctx.beginPath();
            ctx.ellipse(cx, cy, rx * 0.46, ry * 0.46, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        };
        drawEyeSpot(w * 0.28, h * 0.42, w * 0.14, h * 0.22);
        drawEyeSpot(w * 0.72, h * 0.42, w * 0.14, h * 0.22);
        ctx.strokeStyle = pal.horn;
        ctx.lineWidth = w * 0.022;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.16);
        ctx.lineTo(w * 0.50, h * 0.74);
        ctx.stroke();
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.02, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jungle_jade;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_trike_hide) matByName.mat_trike_hide.color.set(p.hide);
        if (matByName.mat_trike_belly) matByName.mat_trike_belly.color.set(p.belly);
        if (matByName.mat_trike_frill) matByName.mat_trike_frill.color.set(p.frill);
        if (matByName.mat_trike_horn) matByName.mat_trike_horn.color.set(p.horn);
        if (matByName.mat_trike_bronze) matByName.mat_trike_bronze.color.set(p.bronze);
        if (matByName.mat_trike_cloth) matByName.mat_trike_cloth.color.set(p.cloth);
        if (matByName.mat_trike_gem) {
            matByName.mat_trike_gem.color.set(g);
            setDayEmissive(matByName.mat_trike_gem, g, 0.15);
            setNightEmissive(matByName.mat_trike_gem, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-25, 25], z: [-12, 12] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.94, 0.98, 0.08 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.14, bellyFlat: 0.10,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.06, flankTuck: 0.06, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('trike_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matHide));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    for (let i = 0; i < 4; i++) {
        const zB = (-0.64 + i * 0.42) * L.halfL;
        const sl = torsoSpec.evalAtZ(zB);
        const bellyGeo = makeCurvedPatch(sl.rx * 1.18, L.halfL * 0.44, 0.022 * S, 0.55 / Math.max(0.25, sl.rx), 0.12, { segX: 6, segY: 3, oval: 0.72 });
        const bellyPatch = makeMesh(`trike_belly_scute_${i}`, bellyGeo, matBelly);
        bellyPatch.position.set(0, sl.botY + 0.008 * S, zB);
        bellyPatch.rotation.x = Math.PI * 0.5;
        bodyPivot.add(bellyPatch);
    }

    for (const [tag, zPos, sl, rScale] of [['shoulder', L.frontZ, sFront, 0.46], ['haunch', L.rearZ, sRear, 0.52]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const blobGeo = makeSmoothBlob(sl.rx * rScale, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.62, scaleY: 1.08, scaleZ: 1.18, seed: tag === 'shoulder' ? 11 : 23 });
            const muscleMesh = makeMesh(`trike_${tag}_${side}`, blobGeo, matHide);
            muscleMesh.position.set(sgn * (sl.rx * 0.72), sl.cy - sl.ry * 0.10, zPos);
            bodyPivot.add(muscleMesh);
            blendSeamNormals(muscleMesh, null, torsoMesh, null, 0.12 * S);
        }
    }

    const dorsalZs = [-0.72, -0.52, -0.34, 0.34, 0.52, 0.70];
    for (let i = 0; i < dorsalZs.length; i++) {
        const zD = dorsalZs[i] * L.halfL;
        if (Math.abs(zD - L.saddleZ) <= 0.16 * S) continue;
        const pt = torsoSpec.evalSurfaceAt(zD, 0, -0.015 * S);
        const scuteH = (0.075 + (i % 2) * 0.02) * S;
        const scuteGeo = makeLatheProfile([[0, 0], [0.048 * S, 0.012 * S], [0.028 * S, scuteH * 0.65], [0, scuteH]], 7, [0.72, 1.0, 1.35]);
        const scute = makeMesh(`trike_dorsal_scute_${i}`, scuteGeo, matFrill);
        scute.position.set(pt[0], pt[1], pt[2]);
        scute.rotation.set(-0.18 + (rand() - 0.5) * 0.06, 0, (rand() - 0.5) * 0.06);
        bodyPivot.add(scute);
    }

    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.44 * S,
        craniumH: 0.40 * S,
        snoutW: 0.24 * S,
        snoutH: 0.26 * S,
        snoutDrop: 0.06 * S,
        browRidge: 0.14,
        cheekboneFlare: 0.12
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S, name: 'trike_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.62, rMid: L.chestRy * 0.52, rTip: L.chestRy * 0.44,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    for (let i = 0; i < 3; i++) {
        const uN = 0.22 + i * 0.24;
        const info = neckRes.evalNeckSurfaceAt(uN, Math.PI, -0.012 * S);
        const plateGeo = makeRoundedBox(info.radius * 1.15, 0.042 * S, 0.11 * S, 0.014 * S, 2, 2.3);
        const plate = makeMesh(`trike_throat_scute_${i}`, plateGeo, matBelly);
        plate.position.set(info.localPos[0], info.localPos[1], info.localPos[2]);
        plate.rotation.x = info.rotX;
        info.bone.add(plate);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('trike_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matHide, trim: matBeak, horn: matHorn
    }, {
        faceHost: headOffset, archetypeRole: 'draconic',
        irisColor: pal.iris, pupilShape: 'round',
        hasArticulatedJaw: true, jawOpenRatio: 0.08, fangPairs: 0
    });

    const beakAnchor = evalCreatureHeadPoint(headSpec, 0.90, 0, -0.025 * S);
    const upperBeakGeo = makeTaperedTube(
        [[0, 0.02 * S, -0.04 * S], [0, 0.01 * S, 0.10 * S], [0, -0.075 * S, 0.18 * S]],
        [0.105 * S, 0.078 * S, 0.022 * S],
        10, 8, { profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0] }
    );
    const upperBeak = markNamedPart(makeMesh('trike_upper_beak', upperBeakGeo, matBeak));
    upperBeak.position.set(beakAnchor[0], beakAnchor[1] - 0.04 * S, beakAnchor[2] - 0.03 * S);
    headOffset.add(upperBeak);

    if (faceRes && faceRes.jawHost) {
        const lowerBeakGeo = makeTaperedTube(
            [[0, 0, 0.04 * S], [0, -0.01 * S, 0.16 * S], [0, 0.015 * S, 0.25 * S]],
            [0.082 * S, 0.062 * S, 0.020 * S],
            8, 7, { profile: 'd_trim', aspect: 0.85, normalHint: [0, -1, 0] }
        );
        const lowerBeak = makeMesh('trike_lower_beak', lowerBeakGeo, matBeak);
        lowerBeak.position.set(0, -0.045 * S, L.headLen * 0.34);
        faceRes.jawHost.add(lowerBeak);
    }

    const frillGroup = makeBoneOffset(headOffset, 'trike_frill_mount', [-0.46, 0, 0], [0, 0.16 * S, -0.06 * S], { isPreview: false });
    const fHalfW = L.frillW * 0.5;
    const fH = L.frillH;
    const frillContour = [
        [-fHalfW * 0.42, -fH * 0.18],
        [-fHalfW * 0.88, fH * 0.05],
        [-fHalfW * 1.00, fH * 0.44],
        [-fHalfW * 0.78, fH * 0.82],
        [-fHalfW * 0.36, fH * 0.98],
        [0, fH * 0.94],
        [fHalfW * 0.36, fH * 0.98],
        [fHalfW * 0.78, fH * 0.82],
        [fHalfW * 1.00, fH * 0.44],
        [fHalfW * 0.88, fH * 0.05],
        [fHalfW * 0.42, -fH * 0.18]
    ];
    const frillGeo = makeBeveledExtrude(frillContour, 0.075 * S, 0.024 * S, { axis: 'z', cornerRadius: 0.05 * S, bevelSegments: 2 });
    const frillMesh = markNamedPart(makeMesh('trike_frill_shield', frillGeo, matFrill));
    frillGroup.add(frillMesh);

    mountSurfaceDecal('trike_frill_markings', frillMesh, decalFrillMat, [L.frillW * 0.76, L.frillH * 0.62], {
        face: '+z', surfaceOffset: 0.005 * S, offsetUV: [0, 0.06 * S]
    });

    for (let i = -1; i <= 1; i++) {
        const ribGeo = makeTaperedTube(
            [[i * fHalfW * 0.24, 0.02 * S, -0.025 * S], [i * fHalfW * 0.48, fH * 0.42, -0.042 * S], [i * fHalfW * 0.56, fH * 0.80, -0.022 * S]],
            [0.048 * S, 0.036 * S, 0.018 * S],
            8, 7, { profile: 'd_trim', normalHint: [0, 0, -1] }
        );
        frillGroup.add(makeMesh(`trike_frill_back_rib_${i + 1}`, ribGeo, matHide));
    }

    const spikeCount = 9;
    for (let i = 0; i < spikeCount; i++) {
        const frac = i / (spikeCount - 1);
        const ang = (-0.46 + frac * 0.92) * Math.PI;
        const sx = Math.sin(ang) * fHalfW * 0.98;
        const sy = fH * 0.34 + Math.cos(ang) * fH * 0.62;
        const spikeH = (0.095 + 0.035 * Math.cos(ang * 1.4)) * S * L.hornScale;
        const rSpike = 0.036 * S;
        const spikeGeo = makeLatheProfile([[0, 0], [rSpike, 0.015 * S], [rSpike * 0.58, spikeH * 0.55], [0, spikeH]], 7);
        const spike = makeMesh(`trike_frill_spike_${i}`, spikeGeo, matHorn);
        spike.position.set(sx, sy, 0);
        spike.rotation.set(0.08 + (rand() - 0.5) * 0.06, 0, -ang + (rand() - 0.5) * 0.08);
        frillGroup.add(spike);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const isChipped = side === 'r';
        const hLen = (isChipped ? 0.54 : 0.68) * S * L.hornScale;
        const browPt = evalCreatureHeadPoint(headSpec, 0.34, sgn * 36, -0.028 * S);
        const rHornBase = 0.066 * S * (0.88 + 0.12 * L.hornScale);

        const collarGeo = makeLatheProfile([[0, 0], [rHornBase * 1.24, 0.02 * S], [rHornBase * 1.10, 0.08 * S], [0, 0.09 * S]], 10);
        const collar = makeMesh(`trike_brow_collar_${side}`, collarGeo, matHide);
        collar.position.set(browPt[0], browPt[1], browPt[2]);
        collar.rotation.set(Math.PI * 0.42, sgn * 0.18, 0);
        headOffset.add(collar);

        const hornPts = [
            [browPt[0], browPt[1], browPt[2]],
            [browPt[0] + sgn * 0.08 * S, browPt[1] + 0.12 * S * L.hornScale, browPt[2] + hLen * 0.42],
            [browPt[0] + sgn * 0.11 * S, browPt[1] + 0.24 * S * L.hornScale, browPt[2] + hLen * 0.80],
            [browPt[0] + sgn * 0.09 * S, browPt[1] + (isChipped ? 0.30 : 0.40) * S * L.hornScale, browPt[2] + hLen]
        ];
        const hornGeo = makeTaperedTube(
            hornPts,
            [rHornBase, rHornBase * 0.72, rHornBase * 0.42, isChipped ? rHornBase * 0.22 : 0.012 * S],
            14, 9
        );
        headOffset.add(markNamedPart(makeMesh(`trike_brow_horn_${side}`, hornGeo, matHorn)));

        if (side === 'l' && armorTier >= 1) {
            const rRing = rHornBase * 0.78;
            const ringGeo = makeLatheProfile([[0, 0], [rRing * 1.16, 0.01 * S], [rRing * 1.16, 0.065 * S], [0, 0.075 * S]], 12);
            const ring = makeMesh('trike_horn_trophy_band_l', ringGeo, matBronze);
            ring.position.set(hornPts[1][0], hornPts[1][1], hornPts[1][2]);
            ring.rotation.set(Math.PI * 0.34, 0.12, -0.06);
            headOffset.add(ring);
        }
    }

    const nosePt = evalCreatureHeadPoint(headSpec, 0.76, 0, -0.022 * S);
    const noseHornH = 0.24 * S * L.hornScale;
    const noseHornGeo = makeTaperedTube(
        [[nosePt[0], nosePt[1], nosePt[2]], [nosePt[0], nosePt[1] + noseHornH * 0.55, nosePt[2] + 0.04 * S], [nosePt[0], nosePt[1] + noseHornH, nosePt[2] + 0.06 * S]],
        [0.056 * S, 0.036 * S, 0.012 * S],
        10, 8
    );
    headOffset.add(markNamedPart(makeMesh('trike_nasal_horn', noseHornGeo, matHorn)));

    if (armorTier >= 1) {
        const crestBossGeo = makeRoundedBox(0.11 * S, 0.15 * S, 0.055 * S, 0.018 * S, 2, 2.3);
        const crestBoss = makeMesh('trike_frill_boss', crestBossGeo, matBronze);
        crestBoss.position.set(0, fH * 0.74, 0.038 * S);
        frillGroup.add(crestBoss);

        const gemGeo = makeRoundedBox(0.052 * S, 0.072 * S, 0.032 * S, 0.012 * S, 1, 2.4);
        const frillGem = makeMesh('trike_frill_rune_gem', gemGeo, matGem);
        frillGem.position.set(0, fH * 0.74, 0.066 * S);
        frillGroup.add(frillGem);

        const neckInfo = neckRes.evalNeckSurfaceAt(0.42, Math.PI * 0.5, 0.004 * S);
        const talismanGeo = makeRoundedBox(0.045 * S, 0.12 * S, 0.075 * S, 0.014 * S, 1, 2.4);
        const talisman = makeMesh('trike_neck_talisman_l', talismanGeo, matLeather);
        talisman.position.set(neckInfo.localPos[0] + 0.015 * S, neckInfo.localPos[1] - 0.05 * S, neckInfo.localPos[2]);
        neckInfo.bone.add(talisman);
    }

    if (armorTier >= 3) {
        headOffset.add(makeMesh('trike_chamfron', makeConformedHeadArmor(headSpec, {
            tStart: 0.18, tEnd: 0.68, clearance: 0.014 * S, thickness: 0.022 * S, spanAngleDeg: 68
        }), matBronze));
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const plateGeo = makeRoundedBox(0.16 * S, 0.34 * S, 0.035 * S, 0.012 * S, 2, 2.4);
            const frillArmor = makeMesh(`trike_frill_armor_${side}`, plateGeo, matBronze);
            frillArmor.position.set(sgn * fHalfW * 0.68, fH * 0.44, 0.046 * S);
            frillArmor.rotation.z = -sgn * 0.24;
            frillGroup.add(frillArmor);
        }
    }

    const deg = Math.PI / 180;
    const legLengths = { front: 0, rear: 0 };
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 36;
        const ankleX = isFront ? 4 : -18;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.44 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.20;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const footClearY = 0.08 * S;
        const totalDrop = (L.hipY + originY - footClearY) / Math.max(0.6, cosSum);
        legLengths[isFront ? 'front' : 'rear'] = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matHide, {
                digitigrade: true,
                upperLen: totalDrop * 0.44,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.20,
                rTop: (isFront ? 0.185 : 0.205) * S,
                rJoint: (isFront ? 0.135 : 0.145) * S,
                rEnd: 0.115 * S,
                chubbyFlare: 0.20,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.78), originY, zPos],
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

            const foot = makeSculptedPawOrHoof(`foot_${prefix}${side}`, 'dino_three_toe', {
                primary: matHide, claw: matBeak, pad: matBelly
            }, { scale: S * 1.42 });
            foot.position.set(...leg.footLocalPos);
            foot.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(foot);

            if (armorTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.15, yEndFrac: 0.85,
                    clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
                });
                const greave = makeMesh(`trike_greave_${prefix}${side}`, greaveGeo, matBronze);
                leg.lowerAttachFrame.add(greave);
            }
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S, style: 'terrestrial', name: 'trike_tail',
        zAttach: -L.halfL * 0.80, length: L.tailLen, droopY: -0.18 * S,
        rBase: L.chestRy * 0.44, rMid: L.chestRy * 0.24, rTip: 0.045 * S,
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 22], y: [-32, 32] } });
    }
    for (let i = 0; i < 2; i++) {
        const tScuteGeo = makeLatheProfile([[0, 0], [0.036 * S, 0.01 * S], [0.02 * S, 0.055 * S], [0, 0.068 * S]], 6, [0.7, 1.0, 1.3]);
        const tScute = makeMesh(`trike_tail_scute_${i}`, tScuteGeo, matFrill);
        tScute.position.set(0, (0.16 - i * 0.05) * S, -0.06 * S);
        tScute.rotation.x = -0.22;
        tailRes.bones[i].add(tScute);
    }

    if (armorTier >= 2) {
        const saddlePad = markNamedPart(makeMesh('trike_saddle_pad', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.34 * S, L.saddleZ + 0.30 * S, {
            thickness: 0.028 * S, clearance: 0.012 * S, spanAngleDeg: 115
        }), matLeather));
        bodyPivot.add(saddlePad);

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.24 * S, 0, 0.022 * S);
        const cantleGeo = makeRoundedBox(0.42 * S, 0.12 * S, 0.08 * S, 0.022 * S, 2, 2.3);
        const cantle = makeMesh('trike_saddle_cantle', cantleGeo, matBronze);
        cantle.position.set(cantlePt[0], cantlePt[1] + 0.04 * S, cantlePt[2]);
        cantle.rotation.x = -0.24;
        bodyPivot.add(cantle);

        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.24 * S, 0, 0.022 * S);
        const pommelGeo = makeRoundedBox(0.36 * S, 0.10 * S, 0.075 * S, 0.020 * S, 2, 2.3);
        const pommel = makeMesh('trike_saddle_pommel', pommelGeo, matBronze);
        pommel.position.set(pommelPt[0], pommelPt[1] + 0.03 * S, pommelPt[2]);
        pommel.rotation.x = 0.22;
        bodyPivot.add(pommel);

        buildSaddleBedroll('trike_bedroll_r', torsoSpec, {
            cloth: matCloth, strap: matLeather, buckle: matBronze
        }, {
            scale: S, zCenter: L.saddleZ - 0.42 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.03 * S), sMid.cy + 0.08 * S, L.saddleZ + 0.08 * S], {
                role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
            });
            const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.035 * S, 0.42 * S, 0.095 * S, 0.012 * S, 1, 2.6), matBronze);
            iron.position.set(0, -0.21 * S, 0);
            stPivot.add(iron);
            addSocket(`stirrup_${side}`, stPivot, [0, -0.42 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
            addSocket(`bridle_${side}`, headOffset, [sgn * 0.14 * S, -0.06 * S, L.headLen * 0.62], [0, 0, 0], { accepts: ['reins_anchor'] });
        }
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (armorTier >= 2 ? 0.048 : 0.020) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bagPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.34 * S, sgn * Math.PI * 0.42, 0.025 * S);
        addSocket(`saddlebag_${side}`, bodyPivot, bagPt, [0, sgn * Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });
    }
    addSocket('head_top', headOffset, [0, 0.24 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', (faceRes && faceRes.jawHost) || headOffset, [0, -0.05 * S, L.headLen * 0.86], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_trike_torso', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_trike_head', type: 'box', parentNode: headOffset, layer: 'creature' });
    addAutoCollider(tailRes.mesh, { name: 'col_trike_tail', type: 'capsule', parentNode: tailRes.bones[0], layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((legLengths.front + legLengths.rear) * 0.5).toFixed(4)),
            frontLegLength: Number(legLengths.front.toFixed(4)),
            rearLegLength: Number(legLengths.rear.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.42 * S).toFixed(4))
        }
    });
}