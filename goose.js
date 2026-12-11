// Asset: goose | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Waterfowl: Plump Teardrop Torso, S-Curved Skinned Neck, Hinged Bill, 3-Stage Z-Fold Avian Wings, Webbed Feet & Asymmetric Bell Ribbon
export const meta = {
    id: 'goose',
    name: 'Goose',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['waterfowl_bird', 'articulated_wings', 'facial_morphs'],
    sceneTags: ['goose', 'bird', 'waterfowl', 'farm', 'animal_wild', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'farm_white', options: ['farm_white', 'canada_goose', 'greylag_brown'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.38, max: 0.52, step: 0.02 },
        wingFold: { type: 'number', group: 'proportion', default: 0.55, min: 0.0, max: 0.90, step: 0.05 },
        hasRibbonBell: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Barn Goose', values: { colorway: 'farm_white', accentColor: '', bodyLength: 0.44, wingFold: 0.55, hasRibbonBell: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Gosling Waddler', values: { colorway: 'greylag_brown', accentColor: '', bodyLength: 0.38, wingFold: 0.85, hasRibbonBell: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Gander Champion', values: { colorway: 'canada_goose', accentColor: '', bodyLength: 0.52, wingFold: 0.35, hasRibbonBell: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Lantern Honker', values: { colorway: 'farm_white', accentColor: '#FF9E2C', bodyLength: 0.44, wingFold: 0.45, hasRibbonBell: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wings-Spread Honk', values: { colorway: 'canada_goose', accentColor: '#00E5FF', bodyLength: 0.46, wingFold: 0.05, hasRibbonBell: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_mochi_shiba', 'wooden_garden_fence', 'pond_reed_cluster', 'farm_feed_bucket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, buildCreatureNeck, makeCreatureHeadLoft, makeCurvedPatch,
        makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo,
        makeSkinnedLimb, makeLoftSurface, makeTaperedTube, makeBeveledExtrude, makeSmoothBlob, makeRoundedBox,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['farm_white', 'canada_goose', 'greylag_brown'], 'farm_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.38, 0.52, 0.44);
    const wingFold = clamp(options.wingFold, 0.0, 0.90, 0.55);
    const hasRibbonBell = options.hasRibbonBell !== undefined ? Boolean(options.hasRibbonBell) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingFold, hasRibbonBell, nightMode, scale: S });

    const PALETTES = {
        farm_white: {
            body: '#F5F2EB', belly: '#FFFDF8', neck: '#F5F2EB', covert: '#E4DFD3', tip: '#CFC8BA',
            beak: '#E87A24', ribbon: '#C93B4B', brass: '#E6B84C', glow: '#FF9E2C', strap: '#F5F2EB'
        },
        canada_goose: {
            body: '#6E5845', belly: '#EDE3D2', neck: '#262A30', covert: '#574435', tip: '#2C2F36',
            beak: '#363B42', ribbon: '#3B8C5A', brass: '#D4A24C', glow: '#00E5FF', strap: '#F5F5F2'
        },
        greylag_brown: {
            body: '#8B7B6B', belly: '#DFD5C5', neck: '#7A6B5C', covert: '#6E5F52', tip: '#4A413A',
            beak: '#E07842', ribbon: '#2F6FD6', brass: '#D4A24C', glow: '#FF9E2C', strap: '#DFD5C5'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.farm_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.128 * S,
        chestRy: 0.122 * S,
        hipY: 0.22 * S,
        neckH: 0.23 * S,
        neckFwd: 0.055 * S,
        headLen: 0.115 * S,
        craniumW: 0.088 * S,
        craniumH: 0.084 * S,
        humerusLen: 0.145 * S,
        radiusLen: 0.155 * S,
        manusLen: 0.135 * S,
        legZ: -0.02 * S,
        footThick: 0.014 * S
    });

    const matBody = makeMat('mat_goose_body', 'organic_skin', { color: pal.body, roughness: 0.54, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matBelly = makeMat('mat_goose_belly', 'organic_skin', { color: pal.belly, roughness: 0.58, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matNeck = makeMat('mat_goose_neck', 'organic_skin', { color: pal.neck, roughness: 0.50, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matCovert = makeMat('mat_goose_covert', 'secondary_trim', { color: pal.covert, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold' });
    const matTip = makeMat('mat_goose_tip', 'secondary_trim', { color: pal.tip, roughness: 0.66, metalness: 0.02 });
    const matBeak = makeMat('mat_goose_beak', 'primary_surface', { color: pal.beak, roughness: 0.36, metalness: 0.04 });
    const matMouth = makeMat('mat_goose_mouth', 'organic_skin', { color: '#E06B75', roughness: 0.48, metalness: 0.02 });
    const matEye = makeMat('mat_goose_eye', 'glass_clear', { color: '#141820', roughness: 0.08, metalness: 0.12 });
    const matCatchlight = makeMat('mat_goose_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_goose_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matStrap = makeMat('mat_goose_chinstrap', 'organic_skin', { color: pal.strap, roughness: 0.54, metalness: 0.02 });
    const matRibbon = makeMat('mat_goose_ribbon', 'cloth_accent', { color: pal.ribbon, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_goose_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.55 });
    const matBell = makeMat('mat_goose_bell', 'emissive_core', {
        color: pal.brass, roughness: 0.22, metalness: 0.52,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.farm_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_goose_body) matByName.mat_goose_body.color.set(p.body);
        if (matByName.mat_goose_belly) matByName.mat_goose_belly.color.set(p.belly);
        if (matByName.mat_goose_neck) matByName.mat_goose_neck.color.set(p.neck);
        if (matByName.mat_goose_covert) matByName.mat_goose_covert.color.set(p.covert);
        if (matByName.mat_goose_tip) matByName.mat_goose_tip.color.set(p.tip);
        if (matByName.mat_goose_beak) matByName.mat_goose_beak.color.set(p.beak);
        if (matByName.mat_goose_chinstrap) matByName.mat_goose_chinstrap.color.set(p.strap);
        if (matByName.mat_goose_ribbon) matByName.mat_goose_ribbon.color.set(p.ribbon);
        if (matByName.mat_goose_brass) matByName.mat_goose_brass.color.set(p.brass);
        if (matByName.mat_goose_bell) {
            matByName.mat_goose_bell.color.set(p.brass);
            setDayEmissive(matByName.mat_goose_bell, g, 0.12);
            setNightEmissive(matByName.mat_goose_bell, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-20, 20] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.18, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.84, 0.62, 0.022 * S, {
        dorsalRidge: 0.02, sternalKeel: 0.14, bellyFlat: 0.06
    });
    const torsoMesh = markNamedPart(makeMesh('goose_torso', torsoSpec.makeTorsoGeo(), matBody));
    bodyOffset.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.78);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.84);
    const sWing = torsoSpec.evalAtZ(L.halfL * 0.22);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.42, L.torsoLen * 0.68, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('goose_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.003 * S, 0.01 * S);
    bodyOffset.add(bellyPatch);
    bellyGeo.dispose();

    const breastRuffGeo = makeSmoothBlob(0.088 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.18, scaleY: 0.92, scaleZ: 0.95 });
    const breastRuff = makeMesh('goose_breast_ruff', breastRuffGeo, matBelly);
    breastRuff.position.set(0, sFront.cy - 0.018 * S, L.halfL * 0.62);
    bodyOffset.add(breastRuff);
    breastRuffGeo.dispose();

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos: [sgn * (sWing.rx * 0.82), sWing.cy + sWing.ry * 0.34, L.halfL * 0.22],
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: wingFold
        });
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);
        buildAvianWingPlumage(chain, {
            primary: matBody, covert: matCovert, tip: matTip, frame: matCovert
        }, {
            scale: S, style: 'avian_organic', scapularCount: 4, secondaryCount: 6, primaryCount: 6, chordScale: 0.88
        });
        wingChains[side] = chain;
    }

    const rNeckBase = Math.max(0.058 * S, L.chestRy * 0.48);
    const neckRes = buildCreatureNeck(torsoSpec, bodyOffset, matNeck, {
        scale: S, zNeck: L.halfL * 0.78, embedChest: 0.032 * S, embedHead: 0.022 * S,
        neckH: L.neckH, neckFwd: L.neckFwd, rBase: rNeckBase, rMid: 0.036 * S, rTip: 0.033 * S,
        aspect: 1.06, craniumW: L.craniumW, craniumH: L.craniumH,
        boneCount: 3, name: 'goose_neck', pivotName: 'neck_pivot', bonePrefix: 'neck'
    });
    markNamedPart(neckRes.neckPivot);

    const neckBaseSample = neckRes.evalNeckAt(0.06, 0);
    const neckRuffGeo = makeSmoothBlob(neckBaseSample.radius * 1.18, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.12, scaleY: 0.72, scaleZ: 1.08 });
    const neckRuff = makeMesh('goose_neck_collar_plume', neckRuffGeo, matBody);
    neckRuff.position.set(neckBaseSample.localPos[0], neckBaseSample.localPos[1], neckBaseSample.localPos[2]);
    neckBaseSample.bone.add(neckRuff);
    neckRuffGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 30], y: [-50, 50], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.08, snoutProtrude: 0.06, faceFlatten: 0.06
    });
    const headMesh = markNamedPart(makeMesh('goose_head', headGeo, matNeck));
    headOffset.add(headMesh);
    headGeo.dispose();

    const chinStrapGeo = makeCurvedPatch(L.craniumW * 0.92, 0.022 * S, 0.005 * S, 1 / (L.craniumW * 0.56), 0, { oval: 0.85 });
    const chinStrap = makeMesh('goose_chinstrap', chinStrapGeo, matStrap);
    chinStrap.rotation.x = Math.PI * 0.36;
    chinStrap.position.set(0, -L.craniumH * 0.28, 0.012 * S);
    headOffset.add(chinStrap);
    chinStrapGeo.dispose();

    const tuftGeoA = makeFeatherGeo(0.042 * S, 0.016 * S, 0.006 * S, { style: 'avian_organic', droop: 0.15 });
    const tuftA = makeMesh('goose_crown_tuft_a', tuftGeoA, matNeck);
    tuftA.position.set(0.008 * S, L.craniumH * 0.44, -0.006 * S);
    tuftA.rotation.set(-0.55, Math.PI + 0.18, 0.14);
    headOffset.add(tuftA);
    const tuftB = makeMesh('goose_crown_tuft_b', tuftGeoA, matBody);
    tuftB.scale.setScalar(0.76);
    tuftB.position.set(-0.004 * S, L.craniumH * 0.42, -0.014 * S);
    tuftB.rotation.set(-0.42, Math.PI - 0.12, -0.10);
    headOffset.add(tuftB);
    tuftGeoA.dispose();

    const rEye = 0.148 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.95, 1.05, 0.58);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.28, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`goose_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`goose_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.22, rEye * 0.26, rEye * 0.46);
        const clB = makeMesh(`goose_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.46);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headOffset, azimuthDeg: sgn * 48, elevationDeg: 10, normalOffset: -rEye * 0.20 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const blushGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`goose_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headOffset, azimuthDeg: sgn * 46, elevationDeg: -10, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    const upperBillGeo = makeLoftSurface(
        [[0, 0.004 * S, 0.032 * S], [0, -0.001 * S, 0.072 * S], [0, -0.004 * S, 0.106 * S], [0, -0.006 * S, 0.124 * S]],
        [
            { t: 0.0, profile: 'circle', scaleX: 0.025 * S, scaleY: 0.017 * S },
            { t: 0.45, profile: 'circle', scaleX: 0.023 * S, scaleY: 0.013 * S },
            { t: 0.85, profile: 'circle', scaleX: 0.020 * S, scaleY: 0.008 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.012 * S, scaleY: 0.005 * S }
        ],
        { tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );
    headOffset.add(markNamedPart(makeMesh('goose_upper_bill', upperBillGeo, matBeak)));
    upperBillGeo.dispose();

    const knobGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.15, scaleY: 0.88, scaleZ: 1.05 });
    const billKnob = makeMesh('goose_bill_knob', knobGeo, matBeak);
    billKnob.position.set(0, 0.016 * S, 0.044 * S);
    headOffset.add(billKnob);
    knobGeo.dispose();

    const nailGeo = makeSmoothBlob(0.0085 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.1 });
    const billNail = makeMesh('goose_bill_nail', nailGeo, matTip);
    billNail.position.set(0, -0.006 * S, 0.123 * S);
    headOffset.add(billNail);
    nailGeo.dispose();

    const nostrilGeo = makeSmoothBlob(0.0038 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 0.65, scaleY: 0.72, scaleZ: 1.65 });
    for (const sgn of [-1, 1]) {
        const nos = makeMesh(`goose_nostril_${sgn > 0 ? 'l' : 'r'}`, nostrilGeo, matEye, false);
        nos.position.set(sgn * 0.013 * S, 0.007 * S, 0.072 * S);
        headOffset.add(nos);
    }
    nostrilGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headOffset, [0, -0.012 * S, 0.032 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 38] }
    }));
    const jawOffset = makeBoneOffset(jawPivot, 'jaw_offset', [0.06, 0, 0], [0, 0, 0], { isPreview: false });

    const lowerBillGeo = makeRoundedBox(0.036 * S, 0.012 * S, 0.078 * S, 0.005 * S, 2, 2.2, 0.82);
    const lowerBill = makeMesh('goose_lower_bill', lowerBillGeo, matBeak);
    lowerBill.position.set(0, -0.004 * S, 0.038 * S);
    jawOffset.add(lowerBill);
    lowerBillGeo.dispose();

    const tongueGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.05, scaleY: 0.42, scaleZ: 2.1 });
    const tongue = makeMesh('goose_tongue', tongueGeo, matMouth, false);
    tongue.position.set(0, 0.002 * S, 0.036 * S);
    jawOffset.add(tongue);
    tongueGeo.dispose();

    if (hasRibbonBell) {
        const ribbonSample = neckRes.evalNeckAt(0.30, 0);
        const rLoop = ribbonSample.radius + 0.0055 * S;
        const loopPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            loopPts.push([
                ribbonSample.localPos[0] + Math.sin(a) * rLoop,
                ribbonSample.localPos[1] - Math.cos(a) * 0.008 * S,
                ribbonSample.localPos[2] + Math.cos(a) * rLoop
            ]);
        }
        const ribbonGeo = makeTaperedTube(loopPts, 0.009 * S, 16, 8, { closed: true, profile: 'strap' });
        ribbonSample.bone.add(makeMesh('goose_neck_ribbon', ribbonGeo, matRibbon));
        ribbonGeo.dispose();

        const knotAngle = 0.34;
        const knotX = ribbonSample.localPos[0] + Math.sin(knotAngle) * (rLoop + 0.006 * S);
        const knotY = ribbonSample.localPos[1] - 0.010 * S;
        const knotZ = ribbonSample.localPos[2] + Math.cos(knotAngle) * (rLoop + 0.006 * S);

        const knotGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.1, scaleY: 0.85, scaleZ: 0.85 });
        const knot = makeMesh('goose_ribbon_knot', knotGeo, matRibbon);
        knot.position.set(knotX, knotY, knotZ);
        ribbonSample.bone.add(knot);
        knotGeo.dispose();

        const bowLoopGeo = makeBeveledExtrude([[0, 0], [0.028 * S, 0.014 * S], [0.032 * S, -0.010 * S]], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S });
        for (const sgn of [-1, 1]) {
            const bow = makeMesh(`goose_bow_loop_${sgn > 0 ? 'l' : 'r'}`, bowLoopGeo, matRibbon);
            bow.position.set(knotX, knotY, knotZ + 0.003 * S);
            bow.rotation.set(0.12, knotAngle + (sgn < 0 ? Math.PI : 0), sgn * 0.14);
            ribbonSample.bone.add(bow);
        }
        bowLoopGeo.dispose();

        const streamerGeo = makeBeveledExtrude([[-0.007 * S, 0], [0.007 * S, 0], [0.011 * S, -0.048 * S], [-0.004 * S, -0.042 * S]], 0.005 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S });
        const streamer = makeMesh('goose_ribbon_streamer', streamerGeo, matRibbon);
        streamer.position.set(knotX + 0.006 * S, knotY - 0.004 * S, knotZ + 0.002 * S);
        streamer.rotation.set(-0.22, knotAngle, 0.18);
        ribbonSample.bone.add(streamer);
        streamerGeo.dispose();

        const bellRingGeo = new THREE.TorusGeometry(0.007 * S, 0.0022 * S, 6, 10);
        const bellRing = makeMesh('goose_bell_ring', bellRingGeo, matBrass, false);
        bellRing.position.set(knotX, knotY - 0.014 * S, knotZ + 0.004 * S);
        ribbonSample.bone.add(bellRing);
        bellRingGeo.dispose();

        const rBell = 0.016 * S;
        const bellGeo = new THREE.SphereGeometry(rBell, 12, 10);
        const bell = makeMesh('goose_ribbon_bell', bellGeo, matBell, false);
        bell.position.set(knotX, knotY - 0.028 * S, knotZ + 0.006 * S);
        ribbonSample.bone.add(bell);
        bellGeo.dispose();
    }

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyOffset, [0, sRear.cy + 0.012 * S, -L.halfL * 0.80], {
        role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 30], y: [-35, 35] }
    }));
    const rumpGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.18, scaleY: 0.82, scaleZ: 1.05 });
    const rumpPuff = makeMesh('goose_rump_puff', rumpGeo, matBelly);
    rumpPuff.position.set(0, -0.006 * S, -0.012 * S);
    tailPivot.add(rumpPuff);
    rumpGeo.dispose();

    const tailFeatherGeo = makeFeatherGeo(0.115 * S, 0.032 * S, 0.008 * S, { style: 'avian_organic', droop: 0.08 });
    const tailAngles = [-0.42, -0.21, 0, 0.21, 0.42];
    for (let i = 0; i < tailAngles.length; i++) {
        const ang = tailAngles[i];
        const fMat = (i === 0 || i === 4) ? matTip : (i === 2 ? matBody : matCovert);
        const tf = makeMesh(`goose_tail_feather_${i + 1}`, tailFeatherGeo, fMat);
        tf.position.set(Math.sin(ang) * 0.014 * S, 0.008 * S - Math.abs(ang) * 0.012 * S, -0.010 * S);
        tf.rotation.set(0.24, Math.PI + ang, -ang * 0.25);
        tailPivot.add(tf);
    }
    tailFeatherGeo.dispose();

    const sLeg = torsoSpec.evalAtZ(L.legZ);
    const legOriginY = sLeg.cy - sLeg.ry * 0.44;
    const legTotalLen = Math.max(0.09 * S, L.hipY + legOriginY - L.footThick * 0.5);
    const upperLegLen = legTotalLen * 0.46;
    const lowerLegLen = legTotalLen * 0.54;

    const thighPuffGeo = makeSmoothBlob(0.038 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 0.96, scaleY: 1.35, scaleZ: 1.05 });
    const anklePadGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.25 });
    const webGeo = makeBeveledExtrude(
        [[-0.014 * S, -0.004 * S], [0.014 * S, -0.004 * S], [0.044 * S, 0.062 * S], [0.020 * S, 0.056 * S], [0, 0.072 * S], [-0.020 * S, 0.056 * S], [-0.044 * S, 0.062 * S]],
        0.007 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.005 * S }
    );
    const halluxGeo = makeTaperedTube([[0, 0, 0], [0, -0.002 * S, -0.022 * S]], [0.006 * S, 0.0038 * S], 6, 6);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matBeak, {
            upperLen: upperLegLen, lowerLen: lowerLegLen,
            rTop: 0.018 * S, rJoint: 0.014 * S, rEnd: 0.012 * S, chubbyFlare: 0.06, isLeg: true,
            origin: [sgn * (sLeg.rx * 0.44), legOriginY, L.legZ],
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: bodyPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        markNamedPart(leg.upperBone);
        markNamedPart(leg.lowerBone);

        const thighPuff = makeMesh(`goose_thigh_${side}`, thighPuffGeo, matBody);
        thighPuff.position.set(0, -upperLegLen * 0.42, 0);
        leg.upperAttachFrame.add(thighPuff);

        const footHost = new THREE.Group();
        footHost.name = `goose_foot_${side}_group`;
        footHost.position.set(leg.endLocalPos[0], leg.endLocalPos[1], leg.endLocalPos[2]);
        footHost.rotation.y = sgn * 0.14;
        leg.lowerBone.add(footHost);

        const anklePad = makeMesh(`goose_ankle_pad_${side}`, anklePadGeo, matBeak);
        anklePad.position.set(0, 0.002 * S, 0.004 * S);
        footHost.add(anklePad);

        const webMesh = makeMesh(`goose_web_${side}`, webGeo, matBeak);
        webMesh.rotation.x = Math.PI * 0.5;
        webMesh.position.set(0, 0.001 * S, 0.002 * S);
        footHost.add(webMesh);

        const toeYaws = [-0.46, 0, 0.46];
        const toeLens = [0.068 * S, 0.076 * S, 0.068 * S];
        for (let t = 0; t < toeYaws.length; t++) {
            const yaw = toeYaws[t];
            const tLen = toeLens[t];
            const toeGeo = makeTaperedTube(
                [[0, 0.001 * S, 0], [Math.sin(yaw) * tLen * 0.55, 0.001 * S, Math.cos(yaw) * tLen * 0.55], [Math.sin(yaw) * tLen, -0.001 * S, Math.cos(yaw) * tLen]],
                [0.0075 * S, 0.0062 * S, 0.0045 * S], 8, 6
            );
            footHost.add(makeMesh(`goose_toe_${side}_${t + 1}`, toeGeo, matBeak));
            toeGeo.dispose();
        }

        const hallux = makeMesh(`goose_hallux_${side}`, halluxGeo, matBeak);
        hallux.position.set(0, 0.002 * S, -0.004 * S);
        footHost.add(hallux);
    }
    thighPuffGeo.dispose(); anklePadGeo.dispose(); webGeo.dispose(); halluxGeo.dispose();

    addSocket('head_top', headOffset, [0, L.craniumH * 0.52, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.085 * S], [0, 0, 0], { accepts: ['vfx_breath', 'prop_small'] });

    addAutoCollider(bodyOffset, { name: 'col_goose_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(headOffset, { name: 'col_goose_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });
    addAutoCollider(wingChains.l.elbowPivot, { name: 'col_goose_wing_l', type: 'box', parentNode: wingChains.l.elbowPivot, layer: 'creature' });
    addAutoCollider(wingChains.r.elbowPivot, { name: 'col_goose_wing_r', type: 'box', parentNode: wingChains.r.elbowPivot, layer: 'creature' });

    const singleWingSpan = L.humerusLen + L.radiusLen + L.manusLen;
    const totalWingSpan = (sWing.rx * 0.82 + singleWingSpan) * 2;
    const foldedWidth = (sWing.rx * 0.82 + L.humerusLen * 0.45) * 2;

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wingSpan: Number(totalWingSpan.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number(foldedWidth.toFixed(4)),
            legLength: Number(legTotalLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4))
        }
    });
}