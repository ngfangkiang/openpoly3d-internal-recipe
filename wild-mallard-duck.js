// Asset: wild_mallard_duck | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Rig: aquatic_flyer (body_pivot -> body_offset -> neck/head/jaw + 3-stage Z-fold wings + tail + paddling webbed feet)
// Style: vinyl_chibi waterfowl with 60-30-10 plumage contrast, asymmetric crest/scarf/leg-band, and localized night charm

export const meta = {
    id: 'wild_mallard_duck',
    name: 'Wild Mallard Duck',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'swimming_creature', 'facial_morphs'],
    sceneTags: ['duck', 'mallard', 'bird', 'waterfowl', 'avian', 'animal_wild', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mallard_drake', options: ['mallard_drake', 'pekin_cream', 'mandarin_royal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.46, max: 0.68, step: 0.02 },
        wingFold: { type: 'number', group: 'proportion', default: 0.15, min: 0.0, max: 0.85, step: 0.05 },
        hasCrestAndScarf: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mallard Drake', values: { colorway: 'mallard_drake', accentColor: '', bodyLength: 0.56, wingFold: 0.15, hasCrestAndScarf: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tucked Pekin', values: { colorway: 'pekin_cream', accentColor: '', bodyLength: 0.46, wingFold: 0.75, hasCrestAndScarf: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Mandarin Soarer', values: { colorway: 'mandarin_royal', accentColor: '', bodyLength: 0.68, wingFold: 0.0, hasCrestAndScarf: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Lantern Mallard', values: { colorway: 'mallard_drake', accentColor: '#00E5FF', bodyLength: 0.56, wingFold: 0.25, hasCrestAndScarf: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gliding Pekin', values: { colorway: 'pekin_cream', accentColor: '#FF9E2C', bodyLength: 0.60, wingFold: 0.60, hasCrestAndScarf: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['pond_lily_pad_cluster', 'wooden_dock_pier', 'wild_pond_frog', 'cozy_reed_marsh'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, buildCreatureNeck, buildCreatureTail,
        makeCreatureHeadLoft, makeConformedSaddlePad, makeCurvedPatch,
        makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo,
        makeLoftSurface, makeTaperedTube, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mallard_drake', 'pekin_cream', 'mandarin_royal'], 'mallard_drake');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.46, 0.68, 0.56);
    const wingFold = clamp(options.wingFold, 0.0, 0.85, 0.15);
    const hasCrestAndScarf = options.hasCrestAndScarf !== undefined ? Boolean(options.hasCrestAndScarf) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingFold, hasCrestAndScarf, nightMode, scale: S });

    const PALETTES = {
        mallard_drake: {
            body: '#7E786E', belly: '#E8E1D5', breast: '#7A3A2B', head: '#1D6B52',
            ring: '#F5F2EB', covert: '#5D564E', speculum: '#2A5CA8',
            bill: '#E89B2D', scarf: '#C93B4B', glow: '#00E5FF'
        },
        pekin_cream: {
            body: '#F5F0E4', belly: '#FFF9F0', breast: '#EFE7D8', head: '#F8F4EA',
            ring: '#E8DFCF', covert: '#E5DDD0', speculum: '#D4C9B8',
            bill: '#F07C2A', scarf: '#2F6FD6', glow: '#FF9E2C'
        },
        mandarin_royal: {
            body: '#D99B4E', belly: '#F7EFE0', breast: '#6E2E4A', head: '#1E5C4E',
            ring: '#F8EFE0', covert: '#C47E35', speculum: '#2F6FD6',
            bill: '#D9533F', scarf: '#3B8C5A', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mallard_drake;
    const glowHex = resolveHex(accentColor, pal.glow);

    const humerusLen = 0.18 * S;
    const radiusLen = 0.21 * S;
    const manusLen = 0.22 * S;
    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.145 * S,
        chestRy: 0.135 * S,
        headLen: 0.185 * S,
        craniumW: 0.165 * S,
        craniumH: 0.155 * S,
        billLen: 0.115 * S,
        humerusLen,
        radiusLen,
        manusLen,
        wingSpan: (0.145 * 2 + (humerusLen + radiusLen + manusLen) * 2 * (1 - wingFold * 0.55)) * S,
        tailLen: 0.16 * S,
        wingFold
    });

    const matBody = makeMat('mat_duck_body', 'organic_skin', { color: pal.body, roughness: 0.62, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matBelly = makeMat('mat_duck_belly', 'organic_skin', { color: pal.belly, roughness: 0.68, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matBreast = makeMat('mat_duck_breast', 'organic_skin', { color: pal.breast, roughness: 0.58, metalness: 0.03, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matHead = makeMat('mat_duck_head', 'organic_skin', { color: pal.head, roughness: 0.38, metalness: 0.10, clearcoat: 0.22, clearcoatRoughness: 0.36, aoShadowTint: 'warm_peach' });
    const matRing = makeMat('mat_duck_ring', 'organic_skin', { color: pal.ring, roughness: 0.64, metalness: 0.02 });
    const matCovert = makeMat('mat_duck_covert', 'cloth_accent', { color: pal.covert, roughness: 0.56, metalness: 0.04, microKind: 'cloth_fold' });
    const matSpeculum = makeMat('mat_duck_speculum', 'secondary_trim', { color: pal.speculum, roughness: 0.34, metalness: 0.14 });
    const matBill = makeMat('mat_duck_bill', 'secondary_trim', { color: pal.bill, roughness: 0.32, metalness: 0.04 });
    const matTongue = makeMat('mat_duck_tongue', 'organic_skin', { color: '#E87A82', roughness: 0.44, metalness: 0.02 });
    const matEye = makeMat('mat_duck_eye', 'glass_clear', { color: '#161A22', roughness: 0.08, metalness: 0.12 });
    const matCatchlight = makeMat('mat_duck_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_duck_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.52, metalness: 0.0 });
    const matScarf = makeMat('mat_duck_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_duck_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.85 });
    const matGlow = makeMat('mat_duck_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mallard_drake;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_duck_body) matByName.mat_duck_body.color.set(p.body);
        if (matByName.mat_duck_belly) matByName.mat_duck_belly.color.set(p.belly);
        if (matByName.mat_duck_breast) matByName.mat_duck_breast.color.set(p.breast);
        if (matByName.mat_duck_head) matByName.mat_duck_head.color.set(p.head);
        if (matByName.mat_duck_ring) matByName.mat_duck_ring.color.set(p.ring);
        if (matByName.mat_duck_covert) matByName.mat_duck_covert.color.set(p.covert);
        if (matByName.mat_duck_speculum) matByName.mat_duck_speculum.color.set(p.speculum);
        if (matByName.mat_duck_bill) matByName.mat_duck_bill.color.set(p.bill);
        if (matByName.mat_duck_scarf) matByName.mat_duck_scarf.color.set(p.scarf);
        if (matByName.mat_duck_glow) {
            matByName.mat_duck_glow.color.set(g);
            setDayEmissive(matByName.mat_duck_glow, g, 0.25);
            setNightEmissive(matByName.mat_duck_glow, g, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-25, 25] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.22, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.76, 0.56, 0.022 * S, {
        dorsalRidge: 0.04, sternalKeel: 0.18, bellyFlat: 0.06
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyOffset.add(markNamedPart(makeMesh('duck_torso', torsoGeo, matBody)));
    torsoGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.52);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.48);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.len * 0.58, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.88 });
    const bellyMesh = makeMesh('duck_belly_patch', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.004 * S, -0.02 * S);
    bodyOffset.add(bellyMesh);
    bellyGeo.dispose();

    const breastGeo = makeCurvedPatch(sFront.rx * 1.52, sFront.ry * 1.25, 0.010 * S, 1 / (sFront.rx * 1.08), 0.8 / (sFront.ry * 1.2), { oval: 0.90 });
    const breastMesh = makeMesh('duck_breast_patch', breastGeo, matBreast);
    breastMesh.position.set(0, sFront.cy - 0.015 * S, L.halfL * 0.76);
    bodyOffset.add(breastMesh);
    breastGeo.dispose();

    const mantleGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.42, L.halfL * 0.36, {
        segZ: 10, segA: 12, spanAngleDeg: 118, thickness: 0.008 * S, clearance: 0.002 * S
    });
    bodyOffset.add(makeMesh('duck_mantle_saddle', mantleGeo, matCovert));
    mantleGeo.dispose();

    const rumpGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.76, -L.halfL * 0.34, {
        segZ: 8, segA: 10, spanAngleDeg: 104, thickness: 0.007 * S, clearance: 0.002 * S
    });
    bodyOffset.add(makeMesh('duck_rump_covert', rumpGeo, matBody));
    rumpGeo.dispose();

    const neckRes = buildCreatureNeck(torsoSpec, bodyOffset, matHead, {
        scale: S, zNeck: L.halfL * 0.80, embedChest: 0.035 * S, embedHead: 0.025 * S,
        neckH: 0.155 * S, neckFwd: 0.095 * S,
        rBase: Math.max(L.chestRy * 0.48, 0.068 * S), rMid: 0.055 * S, rTip: 0.050 * S,
        aspect: 1.05, craniumW: L.craniumW, craniumH: L.craniumH,
        boneCount: 3, name: 'duck_neck', pivotName: 'neck_pivot', bonePrefix: 'neck'
    });
    markNamedPart(neckRes.neckPivot);
    for (const b of neckRes.bones) {
        registerJoint(b, { role: 'neck_bend', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-15, 15] } });
    }

    const ringEval = neckRes.evalNeckAt(0.46, 0);
    const ringPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const rNeck = ringEval.radius + 0.004 * S;
        ringPts.push([Math.sin(a) * rNeck, Math.cos(a) * rNeck * 0.22, Math.cos(a) * rNeck]);
    }
    const ringGeo = makeTaperedTube(ringPts, 0.011 * S, 16, 8, { closed: true });
    const neckRing = makeMesh('duck_neck_ring', ringGeo, matRing);
    neckRing.position.set(ringEval.localPos[0], ringEval.localPos[1], ringEval.localPos[2]);
    ringEval.bone.add(neckRing);
    ringGeo.dispose();

    if (hasCrestAndScarf) {
        const scEval = neckRes.evalNeckAt(0.18, 0);
        const scPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            const rSc = scEval.radius + 0.013 * S;
            scPts.push([Math.sin(a) * rSc, -Math.cos(a) * 0.016 * S, Math.cos(a) * rSc]);
        }
        const scGeo = makeTaperedTube(scPts, 0.016 * S, 18, 8, { closed: true, profile: 'strap' });
        const scarfRing = makeMesh('duck_scarf_collar', scGeo, matScarf);
        scarfRing.position.set(scEval.localPos[0], scEval.localPos[1], scEval.localPos[2]);
        scEval.bone.add(scarfRing);
        scGeo.dispose();

        const scarfTailGeo = makeTaperedTube(
            [[0.048 * S, -0.005 * S, 0.032 * S], [0.095 * S, -0.018 * S, -0.035 * S], [0.115 * S, -0.035 * S, -0.135 * S]],
            [0.016 * S, 0.020 * S, 0.014 * S], 10, 6, { profile: 'ribbon', aspect: 0.42, normalHint: [0, 1, 0] }
        );
        const scarfTail = makeMesh('duck_scarf_tail', scarfTailGeo, matScarf);
        scarfTail.position.set(scEval.localPos[0], scEval.localPos[1], scEval.localPos[2]);
        scEval.bone.add(scarfTail);
        scarfTailGeo.dispose();

        const rCharm = 0.017 * S;
        const capGeo = new THREE.CylinderGeometry(rCharm * 0.65, rCharm * 0.82, 0.012 * S, 8);
        const charmCap = makeMesh('duck_charm_cap', capGeo, matBrass, false);
        charmCap.position.set(scEval.localPos[0] + 0.022 * S, scEval.localPos[1] - 0.022 * S, scEval.localPos[2] + scEval.radius + 0.022 * S);
        scEval.bone.add(charmCap);
        capGeo.dispose();

        const orbGeo = makeFaceted(new THREE.OctahedronGeometry(rCharm, 0));
        const charmOrb = makeMesh('duck_charm_lantern', orbGeo, matGlow, false);
        charmOrb.position.set(scEval.localPos[0] + 0.022 * S, scEval.localPos[1] - 0.038 * S, scEval.localPos[2] + scEval.radius + 0.022 * S);
        scEval.bone.add(charmOrb);
        orbGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));
    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.08, snoutProtrude: 0.06, faceFlatten: 0.06
    });
    const headMesh = markNamedPart(makeMesh('duck_head', headGeo, matHead));
    headPivot.add(headMesh);
    headGeo.dispose();

    const billUpperGeo = makeLoftSurface(
        [[0, -0.004 * S, L.headLen * 0.34], [0, -0.012 * S, L.headLen * 0.62], [0, -0.016 * S, L.headLen * 0.90], [0, -0.014 * S, L.headLen * 1.04]],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.038 * S, scaleY: 0.024 * S },
            { t: 0.38, profile: 'd_trim', scaleX: 0.044 * S, scaleY: 0.018 * S },
            { t: 0.80, profile: 'd_trim', scaleX: 0.048 * S, scaleY: 0.014 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.028 * S, scaleY: 0.009 * S }
        ],
        { tubularSeg: 10, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    headPivot.add(markNamedPart(makeMesh('duck_bill_upper', billUpperGeo, matBill)));
    billUpperGeo.dispose();

    const nailGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.25 });
    const nailMesh = makeMesh('duck_bill_nail', nailGeo, matBill, false);
    nailMesh.position.set(0, -0.008 * S, L.headLen * 1.02);
    headPivot.add(nailMesh);
    nailGeo.dispose();

    const nostrilGeo = makeSmoothBlob(0.005 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 0.7, scaleY: 0.5, scaleZ: 1.6 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nos = makeMesh(`duck_nostril_${side}`, nostrilGeo, matEye, false);
        nos.position.set(sgn * 0.013 * S, -0.001 * S, L.headLen * 0.58);
        headPivot.add(nos);
    }
    nostrilGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.022 * S, L.headLen * 0.38], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    const billLowerGeo = makeLoftSurface(
        [[0, 0, 0], [0, -0.004 * S, L.billLen * 0.50], [0, -0.002 * S, L.billLen * 0.92]],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.032 * S, scaleY: 0.011 * S },
            { t: 0.55, profile: 'd_trim', scaleX: 0.038 * S, scaleY: 0.009 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.022 * S, scaleY: 0.006 * S }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [0, -1, 0], binormalHint: [1, 0, 0] }
    );
    jawPivot.add(makeMesh('duck_bill_lower', billLowerGeo, matBill));
    billLowerGeo.dispose();

    const tongueGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.15, scaleY: 0.38, scaleZ: 1.85 });
    const tongueMesh = makeMesh('duck_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, 0.001 * S, L.billLen * 0.42);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const rEye = 0.135 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.95, 1.06, 0.55);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`duck_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`duck_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.22, rEye * 0.28, rEye * 0.44);
        const clB = makeMesh(`duck_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.20, rEye * 0.44);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 38, elevationDeg: 8, normalOffset: -rEye * 0.16 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const blushGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.70, scaleZ: 0.32 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`duck_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 48, elevationDeg: -10, normalOffset: -0.001 * S });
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

    if (hasCrestAndScarf) {
        for (const [idx, cfg] of [
            [1, { len: 0.068 * S, w: 0.022 * S, x: -0.008 * S, y: 0.064 * S, z: -0.018 * S, rx: -0.65, rz: -0.18 }],
            [2, { len: 0.056 * S, w: 0.020 * S, x: -0.018 * S, y: 0.056 * S, z: -0.036 * S, rx: -0.82, rz: -0.26 }],
            [3, { len: 0.045 * S, w: 0.018 * S, x: 0.004 * S, y: 0.058 * S, z: -0.032 * S, rx: -0.78, rz: -0.08 }]
        ]) {
            const fGeo = makeFeatherGeo(cfg.len, cfg.w, 0.006 * S, { droop: 0.14, style: 'avian_organic' });
            const fMesh = makeMesh(`duck_crest_${idx}`, fGeo, matHead);
            fMesh.position.set(cfg.x, cfg.y, cfg.z);
            fMesh.rotation.set(cfg.rx, Math.PI, cfg.rz);
            headPivot.add(fMesh);
            fGeo.dispose();
        }
    }

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapPos = torsoSpec.evalSurfaceAt(L.halfL * 0.28, sgn * (68 * Math.PI / 180), -0.015 * S);
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body', wingType: 'avian', scale: S,
            scapulaPos: scapPos, humerusLength: L.humerusLen, radiusLength: L.radiusLen, manusLength: L.manusLen,
            foldAmount: L.wingFold
        });
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);
        buildAvianWingPlumage(chain, {
            primary: matBody, covert: matCovert, tip: matSpeculum, frame: matBody
        }, {
            scale: S, style: 'avian_organic',
            scapularCount: 4, secondaryCount: 5, primaryCount: 6, chordScale: 0.92
        });

        const specGeo = makeFeatherGeo(0.115 * S, 0.038 * S, 0.006 * S, { side, style: 'avian_organic', droop: 0.04 });
        const specMesh = makeMesh(`duck_speculum_bar_${side}`, specGeo, matSpeculum);
        specMesh.position.set(chain.radiusEndLocal[0] * 0.45, 0.008 * S, -0.022 * S);
        specMesh.rotation.set(0.05, Math.PI + sgn * 0.18, 0);
        chain.elbowHost.add(specMesh);
        specGeo.dispose();

        wingChains[side] = chain;
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matBody, {
        scale: S, style: 'terrestrial', name: 'duck_tail_base',
        length: L.tailLen, droopY: 0.035 * S, rMid: 0.046 * S, rTip: 0.018 * S,
        boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-35, 35] } });
    }

    const fanAngles = [-0.46, -0.23, 0, 0.23, 0.46];
    for (const [idx, ang] of fanAngles.entries()) {
        const fLen = (0.145 - Math.abs(ang) * 0.05) * S;
        const fGeo = makeFeatherGeo(fLen, 0.036 * S, 0.006 * S, { droop: 0.06, style: 'avian_organic' });
        const fMesh = makeMesh(`duck_tail_feather_${idx + 1}`, fGeo, idx === 2 ? matRing : matCovert);
        fMesh.position.set(Math.sin(ang) * 0.015 * S, 0.004 * S, 0.018 * S);
        fMesh.rotation.set(0.12, Math.PI + ang, 0);
        tailRes.tipBone.add(fMesh);
        fGeo.dispose();
    }

    const curlGeo = makeTaperedTube(
        [[0, 0.012 * S, 0.015 * S], [0, 0.045 * S, -0.035 * S], [0, 0.088 * S, -0.022 * S], [0, 0.072 * S, 0.022 * S]],
        [0.011 * S, 0.010 * S, 0.008 * S, 0.004 * S], 12, 6
    );
    tailRes.tipBone.add(makeMesh('duck_drake_curl', curlGeo, matHead));
    curlGeo.dispose();

    const webGeo = makeBeveledExtrude(
        [[0, 0], [-0.048 * S, 0.085 * S], [0, 0.098 * S], [0.048 * S, 0.085 * S]],
        0.008 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.009 * S }
    );
    const thighGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.85, scaleY: 1.15, scaleZ: 1.05 });
    const tarsusGeo = makeTaperedTube([[0, 0, 0], [0, -0.072 * S, -0.015 * S]], [0.013 * S, 0.010 * S], 6, 8);
    const toeAngles = [-0.42, 0, 0.42];
    const toeGeo = makeTaperedTube([[0, 0, 0], [0, 0, 0.088 * S]], [0.0085 * S, 0.0055 * S], 6, 6);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const legPivot = markNamedPart(makeBonePivot(`leg_${side}_pivot`, bodyOffset, [sgn * L.chestRx * 0.56, sRear.botY + 0.022 * S, -L.halfL * 0.26], {
            role: 'paddle_leg', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 45], z: [-15, 15] }
        }));
        const legOff = makeBoneOffset(legPivot, `leg_${side}_off`, [0.38 + L.wingFold * 0.25, 0, sgn * 0.08], [0, 0, 0], { isPreview: false });

        const thigh = makeMesh(`duck_thigh_${side}`, thighGeo, matBody);
        thigh.position.set(0, -0.010 * S, 0);
        legOff.add(thigh);

        const tarsus = makeMesh(`duck_tarsus_${side}`, tarsusGeo, matBill);
        tarsus.position.set(0, -0.026 * S, 0);
        legOff.add(tarsus);

        if (side === 'r') {
            const rBand = 0.0145 * S;
            const bandGeo = new THREE.CylinderGeometry(rBand, rBand, 0.016 * S, 10);
            const bandMesh = makeMesh('duck_leg_band_r', bandGeo, matBrass, false);
            bandMesh.position.set(0, -0.062 * S, -0.008 * S);
            legOff.add(bandMesh);
            bandGeo.dispose();
        }

        const footX = 0;
        const footY = -0.098 * S;
        const footZ = -0.015 * S;
        const webMesh = makeMesh(`duck_web_${side}`, webGeo, matBill);
        webMesh.position.set(footX, footY, footZ);
        legOff.add(webMesh);

        for (const [tIdx, tAng] of toeAngles.entries()) {
            const toe = makeMesh(`duck_toe_${side}_${tIdx + 1}`, toeGeo, matBill);
            toe.position.set(footX, footY + 0.002 * S, footZ);
            toe.rotation.y = tAng;
            legOff.add(toe);
        }
    }
    webGeo.dispose(); thighGeo.dispose(); tarsusGeo.dispose(); toeGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0.01 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.004 * S, L.billLen * 0.85], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(bodyOffset, { name: 'col_duck_body', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });
    addAutoCollider(wingChains.l.elbowPivot, { name: 'col_duck_wing_l', type: 'box', parentNode: wingChains.l.elbowPivot, layer: 'creature' });
    addAutoCollider(wingChains.r.elbowPivot, { name: 'col_duck_wing_r', type: 'box', parentNode: wingChains.r.elbowPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number((L.chestRx * 2.55).toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}