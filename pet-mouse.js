// Asset: pet_mouse | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Mochi Pocket Mouse (#2A pet_companion · quadruped_creature) with giant rounded ears, S-curved skinned tail, synced facial morphs, and optional cheese-charm satchel.
export const meta = {
    id: 'pet_mouse',
    name: 'Mochi Pocket Mouse',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'mouse', 'rodent', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cream_latte', options: ['cream_latte', 'silver_mist', 'cinnamon_harvest'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.25, min: 0.22, max: 0.29, step: 0.01 },
        earStyle: { type: 'select', group: 'structure', default: 'round_classic', options: ['round_classic', 'plush_folded', 'royal_tufted'] },
        hasCheeseSatchel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Latte Mouse',
            values: { colorway: 'cream_latte', accentColor: '', bodyLength: 0.25, earStyle: 'round_classic', hasCheeseSatchel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Pip',
            values: { colorway: 'cream_latte', accentColor: '', bodyLength: 0.22, earStyle: 'plush_folded', hasCheeseSatchel: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Harvest Baker',
            values: { colorway: 'cinnamon_harvest', accentColor: '', bodyLength: 0.29, earStyle: 'royal_tufted', hasCheeseSatchel: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Starlight Squeak',
            values: { colorway: 'silver_mist', accentColor: '#00E5FF', bodyLength: 0.26, earStyle: 'round_classic', hasCheeseSatchel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Fold-Ear Mist',
            values: { colorway: 'silver_mist', accentColor: '#FF9E2C', bodyLength: 0.27, earStyle: 'plush_folded', hasCheeseSatchel: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cheese_wedge_pickup', 'cozy_pet_bed', 'wooden_garden_fence', 'golden_mochi_shiba'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch, makeConformedSaddlePad,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, makeCanvasDecal, mountSurfaceDecal,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cream_latte', 'silver_mist', 'cinnamon_harvest'], 'cream_latte');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.22, 0.29, 0.25);
    const earStyle = pick(options.earStyle, ['round_classic', 'plush_folded', 'royal_tufted'], 'round_classic');
    const hasCheeseSatchel = options.hasCheeseSatchel !== undefined ? Boolean(options.hasCheeseSatchel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, earStyle, hasCheeseSatchel, nightMode, scale: S });

    const PALETTES = {
        cream_latte: {
            coat: '#DFC7A9', belly: '#FFF7EA', stripe: '#B89670', pink: '#F5A9B8',
            cloth: '#C93B4B', leather: '#6E4726', charm: '#F2C14E', glow: '#FF9E2C'
        },
        silver_mist: {
            coat: '#B4BCC8', belly: '#F2F6FA', stripe: '#7E8796', pink: '#F4A6B8',
            cloth: '#2F6FD6', leather: '#4B4453', charm: '#F5CB5C', glow: '#00E5FF'
        },
        cinnamon_harvest: {
            coat: '#C98456', belly: '#FFF2DF', stripe: '#8F5330', pink: '#F29CA8',
            cloth: '#3B8C5A', leather: '#5A3A22', charm: '#EAB844', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cream_latte;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.195 * S,
        headLen: 0.21 * S,
        craniumW: 0.224 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.094 * S,
        chestRy: 0.090 * S,
        legLen: 0.095 * S,
        hipY: 0.138 * S,
        frontZ: bodyLength * 0.29 * S,
        rearZ: -bodyLength * 0.29 * S,
        rEar: 0.058 * S,
        hasCheeseSatchel: hasCheeseSatchel ? 1 : 0
    });

    const matCoat = makeMat('mat_mouse_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matBelly = makeMat('mat_mouse_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matStripe = makeMat('mat_mouse_stripe', 'organic_skin', {
        color: pal.stripe, roughness: 0.50, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.05
    });
    const matPink = makeMat('mat_mouse_pink', 'organic_skin', {
        color: pal.pink, roughness: 0.44, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.05
    });
    const matEye = makeMat('mat_mouse_eye', 'glass_clear', {
        color: '#191C22', roughness: 0.07, metalness: 0.10
    });
    const matCatchlight = makeMat('mat_mouse_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_mouse_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matTooth = makeMat('mat_mouse_tooth', 'secondary_trim', {
        color: '#FFFDF7', roughness: 0.28, metalness: 0.04
    });
    const matCloth = makeMat('mat_mouse_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_mouse_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_mouse_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.55, hdrMetalness: 0.85
    });
    const matCharm = makeMat('mat_mouse_charm', 'emissive_core', {
        color: pal.charm, roughness: 0.24, metalness: 0.42,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCheeseBadge = makeCanvasDecal('decal_cheese_badge', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.05;
        ctx.strokeStyle = '#D4A24C';
        ctx.stroke();
        ctx.fillStyle = '#F2C14E';
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.68);
        ctx.lineTo(w * 0.76, h * 0.62);
        ctx.lineTo(w * 0.48, h * 0.28);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#D48A29';
        ctx.beginPath();
        ctx.arc(w * 0.48, h * 0.54, w * 0.06, 0, Math.PI * 2);
        ctx.arc(w * 0.60, h * 0.58, w * 0.045, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cream_latte;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mouse_coat) matByName.mat_mouse_coat.color.set(p.coat);
        if (matByName.mat_mouse_belly) matByName.mat_mouse_belly.color.set(p.belly);
        if (matByName.mat_mouse_stripe) matByName.mat_mouse_stripe.color.set(p.stripe);
        if (matByName.mat_mouse_pink) matByName.mat_mouse_pink.color.set(p.pink);
        if (matByName.mat_mouse_cloth) matByName.mat_mouse_cloth.color.set(p.cloth);
        if (matByName.mat_mouse_leather) matByName.mat_mouse_leather.color.set(p.leather);
        if (matByName.mat_mouse_charm) {
            matByName.mat_mouse_charm.color.set(p.charm);
            setDayEmissive(matByName.mat_mouse_charm, g, 0.12);
            setNightEmissive(matByName.mat_mouse_charm, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.95, 1.0, 0.015 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    bodyPivot.add(markNamedPart(makeMesh('mouse_torso', torsoSpec.makeTorsoGeo(), matCoat)));

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.34, L.torsoLen * 0.60, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('mouse_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const stripeGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.64, L.halfL * 0.42, {
        segZ: 10, segA: 10, spanAngleDeg: 26, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('mouse_dorsal_stripe', stripeGeo, matStripe));
    stripeGeo.dispose();

    const rumpTuftGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.25 });
    const rumpTuft = makeMesh('mouse_rump_tuft', rumpTuftGeo, matCoat);
    rumpTuft.position.set(0, sRear.topY - 0.012 * S, -L.halfL * 0.78);
    bodyPivot.add(rumpTuft);
    rumpTuftGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.44, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.056 * S, 0.032 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.13, faceFlatten: 0.08
    });
    const headMesh = markNamedPart(makeMesh('mouse_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.142 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`mouse_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`mouse_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`mouse_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.0155 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.18, scaleY: 0.90, scaleZ: 0.85 });
    const noseMesh = makeMesh('mouse_nose', noseGeo, matPink, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -12, normalOffset: 0.002 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.0185 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.16, scaleY: 0.86, scaleZ: 0.78 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`mouse_muzzle_${side}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -19, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.032 * S, L.headLen * 0.34], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 26] }
    });
    const toothGeo = makeRoundedBox(0.0075 * S, 0.011 * S, 0.005 * S, 0.002 * S, 2, 2.2);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tooth = makeMesh(`mouse_tooth_${side}`, toothGeo, matTooth, false);
        tooth.position.set(sgn * 0.0042 * S, -0.003 * S, 0.034 * S);
        jawPivot.add(tooth);
    }
    toothGeo.dispose();

    const tongueGeo = makeSmoothBlob(0.009 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.1, scaleY: 0.55, scaleZ: 1.25 });
    const tongueMesh = makeMesh('mouse_tongue', tongueGeo, matPink, false);
    tongueMesh.position.set(0, -0.009 * S, 0.025 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.70, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`mouse_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 40, elevationDeg: -17, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const [idx, elev] of [[-14, 0.004], [-21, -0.004]].entries()) {
            const wPts = [
                [0, 0, -0.006 * S],
                [sgn * 0.022 * S, elev[1] * S, 0.005 * S],
                [sgn * 0.044 * S, (elev[1] - 0.004) * S, -0.002 * S]
            ];
            const wGeo = makeTaperedTube(wPts, [0.0032 * S, 0.0024 * S, 0.0014 * S], 8, 6);
            const wMesh = makeMesh(`mouse_whisker_${side}${idx + 1}`, wGeo, matStripe, false);
            snapToSurface(wMesh, headMesh, { parent: headPivot, azimuthDeg: sgn * 24, elevationDeg: elev[0], normalOffset: -0.003 * S });
            wGeo.dispose();
        }
    }

    const cheekTuftGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.1, scaleY: 0.78, scaleZ: 0.9 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tuft = makeMesh(`mouse_cheek_tuft_${side}`, cheekTuftGeo, matCoat);
        snapToSurface(tuft, headMesh, { parent: headPivot, azimuthDeg: sgn * 68, elevationDeg: -12, normalOffset: -0.006 * S });
    }
    cheekTuftGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    const earOuterPts = [];
    const earInnerPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const rx = L.rEar * (0.98 + 0.06 * Math.sin(a));
        const ry = L.rEar * 1.02;
        earOuterPts.push([Math.cos(a) * rx, L.rEar * 0.78 + Math.sin(a) * ry]);
        earInnerPts.push([Math.cos(a) * rx * 0.68, L.rEar * 0.78 + Math.sin(a) * ry * 0.68]);
    }
    const earOuterGeo = makeBeveledExtrude(earOuterPts, 0.016 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.012 * S });
    const earInnerGeo = makeBeveledExtrude(earInnerPts, 0.007 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.008 * S });
    const earTuftGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 0.75, scaleY: 1.35, scaleZ: 0.72 });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.072 * S, 0.060 * S, -0.004 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-22, 24], z: [-28, 28] }
        }));
        let rotX = 0.10;
        let rotY = -sgn * 0.24;
        let rotZ = side === 'l' ? -0.34 : 0.18;
        if (earStyle === 'plush_folded' && side === 'l') {
            rotX = 0.56;
            rotZ = -0.46;
        }
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [rotX, rotY, rotZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`mouse_ear_outer_${side}`, earOuterGeo, matCoat);
        earOuter.position.set(0, -0.014 * S, 0);
        earOff.add(earOuter);

        const earInner = makeMesh(`mouse_ear_inner_${side}`, earInnerGeo, matPink);
        earInner.position.set(0, -0.014 * S, 0.0075 * S);
        earOff.add(earInner);

        if (earStyle === 'royal_tufted') {
            const eTuft = makeMesh(`mouse_ear_tuft_${side}`, earTuftGeo, matBelly);
            eTuft.position.set(sgn * 0.008 * S, L.rEar * 1.56, 0);
            earOff.add(eTuft);
            if (side === 'l') {
                const cuffPts = [];
                for (let k = 0; k < 10; k++) {
                    const ang = (k / 10) * Math.PI * 2;
                    cuffPts.push([Math.cos(ang) * 0.012 * S, Math.sin(ang) * 0.005 * S, Math.sin(ang) * 0.013 * S]);
                }
                const cuffGeo = makeTaperedTube(cuffPts, 0.0038 * S, 12, 6, { closed: true });
                const cuffM = makeMesh('mouse_ear_cuff_l', cuffGeo, matBrass);
                cuffM.position.set(L.rEar * 0.88, L.rEar * 0.65, 0);
                earOff.add(cuffM);
                cuffGeo.dispose();
            }
        }
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();
    earTuftGeo.dispose();

    if (hasCheeseSatchel) {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.082 * S,
                0.036 * S - Math.cos(a) * 0.022 * S,
                L.halfL * 0.64 + Math.cos(a) * 0.070 * S
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.013 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('mouse_collar_ribbon', collarGeo, matCloth));
        collarGeo.dispose();

        const claspGeo = makeRoundedBox(0.018 * S, 0.016 * S, 0.012 * S, 0.004 * S, 2, 2.2);
        const clasp = makeMesh('mouse_collar_clasp', claspGeo, matBrass);
        clasp.position.set(0.016 * S, 0.018 * S, L.halfL * 0.64 + 0.072 * S);
        bodyPivot.add(clasp);
        claspGeo.dispose();

        const cheesePts = [
            [-0.018 * S, -0.012 * S],
            [0.020 * S, -0.012 * S],
            [0.004 * S, 0.018 * S]
        ];
        const charmGeo = makeBeveledExtrude(cheesePts, 0.012 * S, 0.0035 * S, { axis: 'z', cornerRadius: 0.004 * S });
        const charm = makeMesh('mouse_cheese_charm', charmGeo, matCharm, false);
        charm.position.set(0.016 * S, -0.002 * S, L.halfL * 0.64 + 0.082 * S);
        charm.rotation.z = -0.14;
        bodyPivot.add(charm);
        charmGeo.dispose();

        const sSatchel = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.12, Math.PI * 0.44, 0.006 * S);
        const satchelGrp = new THREE.Group();
        satchelGrp.name = 'mouse_satchel_grp';
        satchelGrp.position.set(sSatchel.pos[0], sSatchel.pos[1], sSatchel.pos[2]);
        satchelGrp.rotation.set(0.06, -0.10, -0.22);
        bodyPivot.add(satchelGrp);

        const pouchGeo = makeRoundedBox(0.032 * S, 0.048 * S, 0.056 * S, 0.008 * S, 2, 2.25);
        const pouchMesh = makeMesh('mouse_satchel_pouch', pouchGeo, matLeather);
        satchelGrp.add(pouchMesh);
        pouchGeo.dispose();

        const flapGeo = makeRoundedBox(0.038 * S, 0.024 * S, 0.060 * S, 0.006 * S, 2, 2.2);
        const flapMesh = makeMesh('mouse_satchel_flap', flapGeo, matCloth);
        flapMesh.position.set(0.003 * S, 0.014 * S, 0);
        satchelGrp.add(flapMesh);
        flapGeo.dispose();

        const buckleGeo = makeRoundedBox(0.008 * S, 0.012 * S, 0.014 * S, 0.0025 * S, 2, 2.2);
        const buckleMesh = makeMesh('mouse_satchel_buckle', buckleGeo, matBrass);
        buckleMesh.position.set(0.021 * S, 0.002 * S, 0);
        satchelGrp.add(buckleMesh);
        buckleGeo.dispose();

        mountSurfaceDecal('mouse_satchel_badge', flapMesh, matCheeseBadge, [0.020 * S, 0.020 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    const pawGeo = makeRoundedBox(0.052 * S, 0.028 * S, 0.060 * S, 0.012 * S, 2, 2.25);
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.022 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.55, lowerLen: pairLegLen * 0.45,
                rTop: 0.032 * S, rJoint: 0.026 * S, rEnd: 0.021 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`mouse_paw_${prefix}${side}`, pawGeo, matPink);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.007 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose();

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.008 * S, -L.halfL * 0.84], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-50, 50] }
    }));
    const tailPts = [
        [0, 0, 0.025 * S],
        [0.004 * S, -0.012 * S, -0.058 * S],
        [0.026 * S, 0.016 * S, -0.125 * S],
        [0.012 * S, 0.072 * S, -0.158 * S],
        [-0.008 * S, 0.098 * S, -0.128 * S]
    ];
    const tailRes = makeSkinnedTube('mouse_tail', tailPts, [0.016 * S, 0.014 * S, 0.012 * S, 0.010 * S, 0.0085 * S], matPink, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 18, radialSeg: 8
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 30], y: [-45, 45] }
        });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.006 * S, 0.032 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_mouse_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((legPairLens.f + legPairLens.r) * 0.5).toFixed(4)),
            frontLegLength: Number(legPairLens.f.toFixed(4)),
            rearLegLength: Number(legPairLens.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4))
        }
    });
}