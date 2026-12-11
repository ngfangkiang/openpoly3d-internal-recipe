// Asset: savanna_elephant | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi savanna elephant with articulated skinned trunk, flapping ears, ivory tusks, and tiered expedition howdah gear.
export const meta = {
    id: 'savanna_elephant',
    name: 'Savanna Elephant',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wild_creature', 'rideable_mount', 'equippable_sockets'],
    sceneTags: ['elephant', 'savanna', 'wildlife', 'pachyderm', 'quadruped', 'animal'],
    region: ['africa', 'asia'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'savanna_slate', options: ['savanna_slate', 'ochre_dust', 'royal_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.56, min: 1.38, max: 1.74, step: 0.06 },
        tuskScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.55, max: 1.45, step: 0.15 },
        gearTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Savanna Explorer', values: { colorway: 'savanna_slate', accentColor: '', bodyLength: 1.56, tuskScale: 1.0, gearTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Wild Calf', values: { colorway: 'ochre_dust', accentColor: '', bodyLength: 1.38, tuskScale: 0.55, gearTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Ceremonial Bull', values: { colorway: 'royal_white', accentColor: '', bodyLength: 1.74, tuskScale: 1.45, gearTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moonlit Spirit Tusker', values: { colorway: 'savanna_slate', accentColor: '#00E5FF', bodyLength: 1.56, tuskScale: 1.15, gearTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Bull Tusker', values: { colorway: 'ochre_dust', accentColor: '#FF9E2C', bodyLength: 1.62, tuskScale: 1.30, gearTier: 0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['savanna_giraffe', 'savanna_rhino', 'acacia_hero_tree', 'expedition_camp_tent'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedHeadArmor, makeConformedSaddlePad,
        buildSaddleBedroll, makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeSmoothBlob,
        makeCurvedPatch, makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['savanna_slate', 'ochre_dust', 'royal_white'], 'savanna_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.38, 1.74, 1.56);
    const tuskScale = clamp(options.tuskScale, 0.55, 1.45, 1.0);
    const gearTier = clampInt(options.gearTier, 0, 3, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, tuskScale, gearTier, nightMode, scale: S });

    const PALETTES = {
        savanna_slate: {
            hide: '#7B828C', hideDark: '#5A606A', belly: '#A4ABB3', earInner: '#B89D96',
            ivory: '#F2E7CC', cloth: '#B83A4B', clothTrim: '#E2B45A', leather: '#5C3C24',
            wood: '#8C5E36', brass: '#D4A24C', iris: '#5A3A1E', gem: '#FF9E2C'
        },
        ochre_dust: {
            hide: '#968372', hideDark: '#6E5E50', belly: '#BFAEA0', earInner: '#C49F8E',
            ivory: '#F0E3C2', cloth: '#2E6F5E', clothTrim: '#DFB054', leather: '#54351E',
            wood: '#7E512D', brass: '#CFA048', iris: '#4B321A', gem: '#FF9E2C'
        },
        royal_white: {
            hide: '#DDD6CE', hideDark: '#B3ABA2', belly: '#EFECE6', earInner: '#D8B7B0',
            ivory: '#FFF7E2', cloth: '#2C58A8', clothTrim: '#E8BD55', leather: '#664026',
            wood: '#9A683B', brass: '#E2B653', iris: '#385C8A', gem: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.savanna_slate;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.44 * S,
        chestRy: 0.48 * S,
        hipY: 0.94 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.02 * S,
        headLen: 0.56 * S,
        craniumW: 0.44 * S,
        craniumH: 0.46 * S,
        neckH: 0.22 * S,
        neckFwd: 0.26 * S,
        footPadH: 0.095 * S,
        tuskLen: 0.54 * tuskScale * S,
        gearTier
    });

    const matHide = makeMat('mat_ele_hide', 'organic_skin', { color: pal.hide, roughness: 0.78, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matHideDark = makeMat('mat_ele_hide_dark', 'secondary_trim', { color: pal.hideDark, roughness: 0.84, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matBelly = makeMat('mat_ele_belly', 'organic_skin', { color: pal.belly, roughness: 0.76, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matEarInner = makeMat('mat_ele_ear_inner', 'organic_skin', { color: pal.earInner, roughness: 0.72, metalness: 0.02 });
    const matIvory = makeMat('mat_ele_ivory', 'primary_surface', { color: pal.ivory, roughness: 0.36, metalness: 0.04, microKind: 'horn_bone' });
    const matCloth = makeMat('mat_ele_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matClothTrim = makeMat('mat_ele_cloth_trim', 'cloth_accent', { color: pal.clothTrim, roughness: 0.68, metalness: 0.12 });
    const matLeather = makeMat('mat_ele_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_ele_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood' });
    const matBrass = makeMat('mat_ele_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matGem = makeMat('mat_ele_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.18,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });

    const matMedallion = makeCanvasDecal('mat_ele_medallion', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#3B281A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8BD55';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E8BD55';
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * r * 0.58, cy + Math.sin(a) * r * 0.58, w * 0.045, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#FFF3D1';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.24, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.savanna_slate;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_ele_hide) matByName.mat_ele_hide.color.set(p.hide);
        if (matByName.mat_ele_hide_dark) matByName.mat_ele_hide_dark.color.set(p.hideDark);
        if (matByName.mat_ele_belly) matByName.mat_ele_belly.color.set(p.belly);
        if (matByName.mat_ele_ear_inner) matByName.mat_ele_ear_inner.color.set(p.earInner);
        if (matByName.mat_ele_ivory) matByName.mat_ele_ivory.color.set(p.ivory);
        if (matByName.mat_ele_cloth) matByName.mat_ele_cloth.color.set(p.cloth);
        if (matByName.mat_ele_cloth_trim) matByName.mat_ele_cloth_trim.color.set(p.clothTrim);
        if (matByName.mat_ele_brass) matByName.mat_ele_brass.color.set(p.brass);
        if (matByName.mat_ele_gem) {
            matByName.mat_ele_gem.color.set(g);
            setDayEmissive(matByName.mat_ele_gem, g, 0.18);
            setNightEmissive(matByName.mat_ele_gem, g, 1.4);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-14, 14], y: [-28, 28], z: [-12, 12] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.96, 0.88, 0.08 * S, {
        dorsalRidge: 0.06, sternalKeel: 0.08, bellyFlat: 0.14,
        muscleProfile: { pectoralBulge: 0.12, ribFluting: 0.04, flankTuck: 0.02, haunchFlare: 0.10 }
    });
    const torsoMesh = markNamedPart(makeMesh('elephant_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matHide));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const bellyPatchGeo = makeCurvedPatch(sMid.rx * 1.15, L.len * 0.56, 0.024 * S, 1.35 / S, 0.25 / S, { segX: 6, segY: 3, oval: 0.85 });
    const bellyPatch = makeMesh('elephant_belly_patch', bellyPatchGeo, matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.012 * S, L.saddleZ - 0.02 * S);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);
    bellyPatchGeo.dispose();

    for (const [tag, zPos, sSlice, rBlob] of [['shoulder', L.frontZ, sFront, 0.23 * S], ['haunch', L.rearZ, sRear, 0.22 * S]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const mGeo = makeSmoothBlob(rBlob, { wSeg: 10, hSeg: 8, scaleX: 0.72, scaleY: 1.12, scaleZ: 1.18, amp: 0.03 });
            const mMesh = makeMesh(`elephant_${tag}_${side}`, mGeo, matHide);
            mMesh.position.set(sgn * (sSlice.rx * 0.68), sSlice.cy - sSlice.ry * 0.12, zPos);
            bodyPivot.add(mMesh);
            mGeo.dispose();
        }
    }

    const headSpec = {
        headProfile: 'default',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.26 * S,
        snoutH: 0.24 * S,
        snoutDrop: 0.06 * S,
        browRidge: 0.055 * S,
        cheekboneFlare: 0.06 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S, name: 'elephant_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.29 * S, rMid: 0.25 * S, rTip: 0.22 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 2,
        limitsDeg: { x: [-18, 22], y: [-28, 28], z: [-14, 14] }
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 28], y: [-35, 35], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('elephant_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    const crownDomeGeo = makeSmoothBlob(0.20 * S, { wSeg: 12, hSeg: 10, scaleX: 1.08, scaleY: 0.88, scaleZ: 1.02, amp: 0.025 });
    const crownDome = makeMesh('elephant_crown_dome', crownDomeGeo, matHide);
    crownDome.position.set(0, L.craniumH * 0.34, L.headLen * 0.14);
    headOffset.add(crownDome);
    crownDomeGeo.dispose();

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matHide, trim: matHideDark }, {
        faceHost: headOffset, archetypeRole: 'default', irisColor: pal.iris,
        pupilShape: 'round', eyeRadius: 0.040 * S, hasArticulatedJaw: false, skipNose: true
    });

    const chinGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, scaleX: 0.92, scaleY: 0.65, scaleZ: 1.25 });
    const chinMesh = makeMesh('elephant_lower_lip', chinGeo, matHideDark);
    chinMesh.position.set(0, -L.craniumH * 0.32, L.headLen * 0.44);
    headOffset.add(chinMesh);
    chinGeo.dispose();

    const trunkOrigin = evalCreatureHeadPoint(headSpec, 0.72, 0, -0.02 * S);
    const trunkPivot = markNamedPart(makeBonePivot('trunk_pivot', headOffset, [0, trunkOrigin[1] - 0.02 * S, trunkOrigin[2] - 0.02 * S], {
        role: 'trunk_swing', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-50, 55], y: [-40, 40], z: [-25, 25] }
    }));
    const trunkPts = [
        [0, 0.04 * S, -0.04 * S],
        [0, -0.14 * S, 0.14 * S],
        [0, -0.44 * S, 0.20 * S],
        [0, -0.74 * S, 0.14 * S],
        [0, -0.82 * S, 0.28 * S]
    ];
    const trunkRadii = [0.135 * S, 0.105 * S, 0.078 * S, 0.056 * S, 0.044 * S];
    const trunkRig = makeSkinnedTube('elephant_trunk', trunkPts, trunkRadii, matHide, {
        boneCount: 4, bonePrefix: 'trunk', parent: trunkPivot, tubularSeg: 18, radialSeg: 12
    });
    for (const b of trunkRig.bones) {
        registerJoint(b, { role: 'trunk_curl', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-35, 40], y: [-28, 28], z: [-18, 18] } });
    }
    const tipUpperGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.35 });
    const tipUpper = makeMesh('trunk_finger_upper', tipUpperGeo, matHideDark);
    tipUpper.position.set(0, 0.018 * S, 0.024 * S);
    trunkRig.tipBone.add(tipUpper);
    tipUpperGeo.dispose();

    const tipLowerGeo = makeSmoothBlob(0.030 * S, { wSeg: 8, hSeg: 6, scaleX: 0.95, scaleY: 0.65, scaleZ: 1.10 });
    const tipLower = makeMesh('trunk_finger_lower', tipLowerGeo, matHideDark);
    tipLower.position.set(0, -0.016 * S, 0.014 * S);
    trunkRig.tipBone.add(tipLower);
    tipLowerGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.26, sgn * 88, -0.02 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_flap', kind: 'skinned_bone', order: 'YXZ', axes: ['y', 'z'],
            limitsDeg: { y: [-35, 35], z: [-18, 18] }
        }));
        const earOffset = makeOffsetGroup(earPivot, `ear_${side}_offset`, { rot: [0.06, sgn * -0.42, sgn * -0.08], pos: [0, 0, 0] });
        const earPts = side === 'l'
            ? [
                [0, 0.16 * S], [sgn * 0.24 * S, 0.26 * S], [sgn * 0.46 * S, 0.16 * S],
                [sgn * 0.48 * S, -0.02 * S], [sgn * 0.38 * S, -0.07 * S], [sgn * 0.43 * S, -0.14 * S],
                [sgn * 0.30 * S, -0.34 * S], [sgn * 0.10 * S, -0.30 * S], [0, -0.14 * S]
            ]
            : [
                [0, 0.16 * S], [sgn * 0.24 * S, 0.26 * S], [sgn * 0.46 * S, 0.16 * S],
                [sgn * 0.48 * S, -0.04 * S], [sgn * 0.34 * S, -0.34 * S],
                [sgn * 0.10 * S, -0.30 * S], [0, -0.14 * S]
            ];
        const earGeo = makeBeveledExtrude(earPts, 0.036 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.04 * S, bevelSegments: 2 });
        const earMesh = markNamedPart(makeMesh(`elephant_ear_${side}`, earGeo, matHide));
        earOffset.add(earMesh);
        earGeo.dispose();

        const innerPts = [
            [sgn * 0.06 * S, 0.10 * S], [sgn * 0.22 * S, 0.16 * S], [sgn * 0.36 * S, 0.06 * S],
            [sgn * 0.26 * S, -0.22 * S], [sgn * 0.08 * S, -0.18 * S]
        ];
        const innerGeo = makeBeveledExtrude(innerPts, 0.016 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.03 * S, bevelSegments: 1 });
        const innerMesh = makeMesh(`elephant_ear_inner_${side}`, innerGeo, matEarInner);
        innerMesh.position.set(0, 0, 0.016 * S);
        earOffset.add(innerMesh);
        innerGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const isChipped = side === 'r';
        const lenMod = isChipped ? 0.88 : 1.0;
        const tLen = L.tuskLen * lenMod;
        const tAnchor = [sgn * 0.115 * S, -0.095 * S, L.headLen * 0.50];

        const socketGeo = makeLatheProfile([[0, -0.03 * S], [0.056 * S, -0.025 * S], [0.052 * S, 0.03 * S], [0, 0.035 * S]], 10);
        const socketMesh = makeMesh(`tusk_socket_${side}`, socketGeo, matHideDark);
        socketMesh.position.set(...tAnchor);
        socketMesh.rotation.x = Math.PI * 0.62;
        headOffset.add(socketMesh);
        socketGeo.dispose();

        const tuskPts = [
            [tAnchor[0], tAnchor[1], tAnchor[2] - 0.03 * S],
            [tAnchor[0] + sgn * 0.035 * S, tAnchor[1] - 0.075 * S, tAnchor[2] + tLen * 0.36],
            [tAnchor[0] + sgn * 0.065 * S, tAnchor[1] - 0.055 * S, tAnchor[2] + tLen * 0.74],
            [tAnchor[0] + sgn * 0.075 * S, tAnchor[1] + 0.065 * S * tuskScale, tAnchor[2] + tLen]
        ];
        const tuskRadii = [0.044 * S, 0.036 * S, 0.024 * S, isChipped ? 0.015 * S : 0.006 * S];
        const tuskGeo = makeTaperedTube(tuskPts, tuskRadii, 14, 10);
        headOffset.add(markNamedPart(makeMesh(`elephant_tusk_${side}`, tuskGeo, matIvory)));
        tuskGeo.dispose();

        if (gearTier >= 2) {
            const bandGeo = makeLatheProfile([[0, -0.022 * S], [0.043 * S, -0.020 * S], [0.043 * S, 0.020 * S], [0, 0.022 * S]], 12);
            const bandMesh = makeMesh(`tusk_band_${side}`, bandGeo, matBrass);
            bandMesh.position.set(tAnchor[0] + sgn * 0.038 * S, tAnchor[1] - 0.072 * S, tAnchor[2] + tLen * 0.38);
            bandMesh.rotation.set(Math.PI * 0.56, 0, sgn * -0.10);
            headOffset.add(bandMesh);
            bandGeo.dispose();
        }
    }

    const deg = Math.PI / 180;
    const legRefs = [];
    for (const [prefix, isFront, zPos, sLeg] of [['f', true, L.frontZ, sFront], ['r', false, L.rearZ, sRear]]) {
        const restX = isFront ? 8 : -16;
        const lowerX = isFront ? -10 : 34;
        const ankleX = isFront ? 2 : -18;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.44 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.20;
        const originY = sLeg.cy - sLeg.ry * 0.24;
        const totalDrop = (L.hipY + originY - L.footPadH) / Math.max(0.6, cosSum);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const rTopVal = (isFront ? 0.165 : 0.155) * S;
            const rJointVal = (isFront ? 0.130 : 0.118) * S;
            const rEndVal = (isFront ? 0.115 : 0.106) * S;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matHide, {
                digitigrade: true,
                upperLen: totalDrop * 0.44, lowerLen: totalDrop * 0.36, tarsusLen: totalDrop * 0.20,
                rTop: rTopVal, rJoint: rJointVal, rEnd: rEndVal,
                chubbyFlare: 0.14, radialSeg: 12, profile: 'anatomical_leg', isLeg: true,
                origin: [sgn * (sLeg.rx * 0.66), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);
            legRefs.push({ leg, prefix, side });

            const footGroup = makeGroup(`foot_${prefix}${side}`);
            const rFoot = (isFront ? 0.132 : 0.122) * S;
            const padGeo = makeLatheProfile([
                [0, -L.footPadH], [rFoot * 0.96, -L.footPadH], [rFoot * 1.04, -L.footPadH * 0.55],
                [rFoot * 0.94, 0.015 * S], [0, 0.025 * S]
            ], 12);
            footGroup.add(makeMesh(`foot_pad_${prefix}${side}`, padGeo, matHideDark));
            padGeo.dispose();

            for (const [idx, angDeg] of [-34, 0, 34].entries()) {
                const rad = angDeg * deg;
                const nailGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, scaleX: 1.05, scaleY: 0.92, scaleZ: 0.72 });
                const nail = makeMesh(`toenail_${prefix}${side}_${idx}`, nailGeo, matIvory);
                nail.position.set(Math.sin(rad) * rFoot * 0.92, -L.footPadH * 0.58, Math.cos(rad) * rFoot * 0.92);
                nail.rotation.y = rad;
                footGroup.add(nail);
                nailGeo.dispose();
            }
            footGroup.position.set(...leg.footLocalPos);
            footGroup.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(footGroup);

            if (gearTier >= 2) {
                const cuffGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.58, yEndFrac: 0.90,
                    clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.012 * S, radialSeg: 12
                });
                leg.lowerAttachFrame.add(makeMesh(`ankle_cuff_${prefix}${side}`, cuffGeo, matBrass));
                cuffGeo.dispose();
            }
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S, style: 'terrestrial', name: 'elephant_tail',
        points: [[0, 0, 0], [0, -0.22 * S, -0.14 * S], [0, -0.54 * S, -0.18 * S]],
        radii: [0.048 * S, 0.032 * S, 0.018 * S], boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tuftGeo = makeLatheProfile([[0, -0.15 * S], [0.044 * S, -0.09 * S], [0.026 * S, 0.01 * S], [0, 0.02 * S]], 8);
    const tuftMesh = makeMesh('elephant_tail_tuft', tuftGeo, matHideDark);
    tailRes.tipBone.add(tuftMesh);
    tuftGeo.dispose();

    if (gearTier >= 1) {
        const blanketGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.38 * S, L.saddleZ + 0.34 * S, {
            thickness: 0.024 * S, clearance: 0.008 * S, spanAngleDeg: 146, segZ: 10, segA: 14
        });
        bodyPivot.add(markNamedPart(makeMesh('elephant_blanket', blanketGeo, matCloth)));
        blanketGeo.dispose();

        const trimGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.41 * S, L.saddleZ - 0.34 * S, {
            thickness: 0.028 * S, clearance: 0.010 * S, spanAngleDeg: 148, segZ: 4, segA: 14
        });
        bodyPivot.add(makeMesh('elephant_blanket_hem', trimGeo, matClothTrim));
        trimGeo.dispose();

        const cinchGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.05 * S, L.saddleZ + 0.05 * S, {
            thickness: 0.018 * S, clearance: 0.034 * S, spanAngleDeg: 158, segZ: 3, segA: 14
        });
        bodyPivot.add(makeMesh('elephant_cinch_strap', cinchGeo, matLeather));
        cinchGeo.dispose();

        buildSaddleBedroll('elephant_bedroll_r', torsoSpec, { cloth: matClothTrim, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.28 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const fBoss = torsoSpec.evalSurfaceFrameAt(L.saddleZ + 0.10 * S, sgn * 1.12, 0.038 * S);
            const bossGeo = makeLatheProfile([[0, -0.014 * S], [0.068 * S, -0.012 * S], [0.066 * S, 0.014 * S], [0, 0.016 * S]], 14);
            const bossMesh = makeMesh(`blanket_boss_${side}`, bossGeo, matBrass);
            bossMesh.position.set(...fBoss.pos);
            bossMesh.rotation.set(0, 0, sgn * -1.12);
            bodyPivot.add(bossMesh);
            bossGeo.dispose();
            mountSurfaceDecal(`blanket_emblem_${side}`, bossMesh, matMedallion, [0.105 * S, 0.105 * S], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045
            });
        }
    }

    if (gearTier >= 2) {
        const diademGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.14, tEnd: 0.62, clearance: 0.012 * S, spanAngleDeg: 68, thickness: 0.016 * S, crestHeight: 0.012 * S
        });
        headOffset.add(markNamedPart(makeMesh('elephant_brow_diadem', diademGeo, matBrass)));
        diademGeo.dispose();

        const gemPt = evalCreatureHeadPoint(headSpec, 0.36, 0, 0.048 * S);
        const browGemGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, scaleX: 0.88, scaleY: 1.15, scaleZ: 0.68 });
        const browGem = makeMesh('elephant_brow_gem', browGemGeo, matGem);
        browGem.position.set(...gemPt);
        headOffset.add(browGem);
        browGemGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const fBag = torsoSpec.evalSurfaceFrameAt(L.saddleZ + 0.08 * S, sgn * 1.24, 0.072 * S);
            const bagGeo = makeRoundedBox(0.11 * S, 0.18 * S, 0.22 * S, 0.025 * S, 2, 2.4);
            const bagMesh = makeMesh(`elephant_satchel_${side}`, bagGeo, matLeather);
            bagMesh.position.set(...fBag.pos);
            bagMesh.rotation.set(0, 0, sgn * 0.28);
            bodyPivot.add(bagMesh);
            bagGeo.dispose();

            const claspGeo = makeRoundedBox(0.024 * S, 0.042 * S, 0.042 * S, 0.006 * S, 1, 2.4);
            const claspMesh = makeMesh(`satchel_clasp_${side}`, claspGeo, matBrass);
            claspMesh.position.set(sgn * 0.056 * S, 0.015 * S, 0);
            bagMesh.add(claspMesh);
            claspGeo.dispose();
        }
    }

    if (gearTier >= 3) {
        const seatTopY = torsoSpec.evalAtZ(L.saddleZ).topY + 0.026 * S;
        const howdahW = 0.58 * S;
        const howdahD = 0.62 * S;
        const deckGeo = makeRoundedBox(howdahW, 0.048 * S, howdahD, 0.014 * S, 2, 2.3);
        const deckMesh = markNamedPart(makeMesh('howdah_deck', deckGeo, matWood));
        deckMesh.position.set(0, seatTopY, L.saddleZ - 0.02 * S);
        bodyPivot.add(deckMesh);
        deckGeo.dispose();

        const backWallGeo = makeRoundedBox(howdahW * 0.96, 0.24 * S, 0.046 * S, 0.012 * S, 2, 2.3);
        const backWall = makeMesh('howdah_backrest', backWallGeo, matWood);
        backWall.position.set(0, seatTopY + 0.13 * S, L.saddleZ - howdahD * 0.5 + 0.02 * S);
        bodyPivot.add(backWall);
        backWallGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const railGeo = makeRoundedBox(0.042 * S, 0.18 * S, howdahD * 0.92, 0.010 * S, 1, 2.3);
            const rail = makeMesh(`howdah_rail_${side}`, railGeo, matWood);
            rail.position.set(sgn * (howdahW * 0.5 - 0.022 * S), seatTopY + 0.10 * S, L.saddleZ - 0.02 * S);
            bodyPivot.add(rail);
            railGeo.dispose();

            for (const [zTag, zOff] of [['f', howdahD * 0.46], ['r', -howdahD * 0.46]]) {
                const postGeo = makeLatheProfile([
                    [0, 0], [0.032 * S, 0], [0.026 * S, 0.22 * S], [0.038 * S, 0.26 * S], [0, 0.30 * S]
                ], 10);
                const post = makeMesh(`howdah_post_${zTag}${side}`, postGeo, matBrass);
                post.position.set(sgn * (howdahW * 0.5 - 0.022 * S), seatTopY + 0.02 * S, L.saddleZ - 0.02 * S + zOff);
                bodyPivot.add(post);
                postGeo.dispose();
            }
        }

        const lanternGeo = makeLatheProfile([
            [0, -0.07 * S], [0.042 * S, -0.05 * S], [0.048 * S, 0.01 * S], [0.030 * S, 0.06 * S], [0, 0.08 * S]
        ], 10);
        const lantern = makeMesh('howdah_lantern_l', lanternGeo, matGem);
        lantern.position.set(howdahW * 0.5 + 0.032 * S, seatTopY + 0.24 * S, L.saddleZ - howdahD * 0.46);
        bodyPivot.add(lantern);
        lanternGeo.dispose();

        const peytralGeo = makeRoundedBox(0.36 * S, 0.22 * S, 0.045 * S, 0.018 * S, 2, 2.4);
        const peytral = makeMesh('elephant_chest_peytral', peytralGeo, matBrass);
        peytral.position.set(0, sFront.cy - 0.10 * S, L.halfL * 0.94);
        peytral.rotation.x = 0.24;
        bodyPivot.add(peytral);
        peytralGeo.dispose();

        const chestGemGeo = makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.65 });
        const chestGem = makeMesh('elephant_chest_gem', chestGemGeo, matGem);
        chestGem.position.set(0, 0, 0.026 * S);
        peytral.add(chestGem);
        chestGemGeo.dispose();
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (gearTier >= 3 ? 0.054 : gearTier >= 1 ? 0.034 : 0.014) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.54, L.headLen * 0.14], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', trunkRig.tipBone, [0, 0, 0.04 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (sMid.rx + 0.04 * S), sMid.cy + 0.02 * S, L.saddleZ + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addAutoCollider(bodyPivot, { name: 'col_elephant_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_elephant_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - L.footPadH).toFixed(4)),
            frontLegLength: Number((L.hipY - L.footPadH).toFixed(4)),
            rearLegLength: Number((L.hipY - L.footPadH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4))
        }
    });
}