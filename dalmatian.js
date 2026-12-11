// Asset: dalmatian | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Spotted Dalmatian Companion with Floppy Asymmetric Ears, Synced Morphs & Firehouse Collar

export const meta = {
    id: 'dalmatian',
    name: 'Spotted Vinyl Dalmatian',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'dalmatian', 'dog', 'firehouse', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_firehouse', options: ['classic_firehouse', 'liver_mocha', 'royal_blue_spot'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.27, min: 0.23, max: 0.31, step: 0.02 },
        collarStyle: { type: 'select', group: 'structure', default: 'firehouse_tag', options: ['firehouse_tag', 'bandana_knot', 'none'] },
        hasAccessory: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Firehouse Pup', values: { colorway: 'classic_firehouse', accentColor: '', bodyLength: 0.27, collarStyle: 'firehouse_tag', hasAccessory: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Teacup Dalmatian', values: { colorway: 'classic_firehouse', accentColor: '', bodyLength: 0.23, collarStyle: 'none', hasAccessory: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Liver Rescue Pup', values: { colorway: 'liver_mocha', accentColor: '', bodyLength: 0.31, collarStyle: 'firehouse_tag', hasAccessory: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Patrol Pup', values: { colorway: 'royal_blue_spot', accentColor: '#00E5FF', bodyLength: 0.27, collarStyle: 'bandana_knot', hasAccessory: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bandana Scout', values: { colorway: 'liver_mocha', accentColor: '#FF9E2C', bodyLength: 0.29, collarStyle: 'bandana_knot', hasAccessory: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['fire_hydrant_classic', 'cozy_pet_bed', 'food_bowl_kibble', 'golden_mochi_shiba'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeConformedSaddlePad, makeSkinnedLimb, makeSkinnedTube,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeRoundedBox,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_firehouse', 'liver_mocha', 'royal_blue_spot'], 'classic_firehouse');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.31, 0.27);
    const collarStyle = pick(options.collarStyle, ['firehouse_tag', 'bandana_knot', 'none'], 'firehouse_tag');
    const hasAccessory = options.hasAccessory !== undefined ? Boolean(options.hasAccessory) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, collarStyle, hasAccessory, nightMode, scale: S });

    const PALETTES = {
        classic_firehouse: { coat: '#F6F7F9', spot: '#1F242C', belly: '#FFF9F2', collar: '#C93B4B', leather: '#5A3A22', brass: '#E0AE48', glow: '#FF9E2C' },
        liver_mocha: { coat: '#FAF4EB', spot: '#6B4226', belly: '#FFFBF5', collar: '#3B8C5A', leather: '#6E4726', brass: '#D4A24C', glow: '#FF9E2C' },
        royal_blue_spot: { coat: '#EEF5FB', spot: '#263859', belly: '#FFFFFF', collar: '#2F6FD6', leather: '#3A414A', brass: '#B8C4D0', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_firehouse;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.21 * S,
        craniumW: 0.232 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.094 * S,
        chestRy: 0.090 * S,
        legLen: 0.105 * S,
        hipY: 0.148 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S
    });

    const matCoat = makeMat('mat_dal_coat', 'organic_skin', { color: pal.coat, roughness: 0.44, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matSpot = makeMat('mat_dal_spot', 'organic_skin', { color: pal.spot, roughness: 0.46, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.04 });
    const matBelly = makeMat('mat_dal_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matEye = makeMat('mat_dal_eye', 'glass_clear', { color: '#181B22', roughness: 0.07, metalness: 0.12 });
    const matCatchlight = makeMat('mat_dal_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_dal_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTongue = makeMat('mat_dal_tongue', 'organic_skin', { color: '#F26B7A', roughness: 0.36, metalness: 0.02 });
    const matCollar = makeMat('mat_dal_collar', 'cloth_accent', { color: pal.collar, roughness: 0.72, metalness: 0.04, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_dal_leather', 'secondary_trim', { color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_dal_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.85 });
    const matGlow = makeMat('mat_dal_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const badgeDecalMat = makeCanvasDecal('mat_dal_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#D9A33E';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#7A5218';
        ctx.lineWidth = w * 0.05;
        ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.57, w * 0.16, 0, Math.PI * 2);
        ctx.fill();
        const toes = [[-0.17, -0.05], [-0.06, -0.17], [0.06, -0.17], [0.17, -0.05]];
        for (const [tx, ty] of toes) {
            ctx.beginPath();
            ctx.arc(w * (0.5 + tx), h * (0.52 + ty), w * 0.065, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_firehouse;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dal_coat) matByName.mat_dal_coat.color.set(p.coat);
        if (matByName.mat_dal_spot) matByName.mat_dal_spot.color.set(p.spot);
        if (matByName.mat_dal_belly) matByName.mat_dal_belly.color.set(p.belly);
        if (matByName.mat_dal_collar) matByName.mat_dal_collar.color.set(p.collar);
        if (matByName.mat_dal_leather) matByName.mat_dal_leather.color.set(p.leather);
        if (matByName.mat_dal_brass) matByName.mat_dal_brass.color.set(p.brass);
        if (matByName.mat_dal_glow) {
            matByName.mat_dal_glow.color.set(g);
            setDayEmissive(matByName.mat_dal_glow, g, 0.18);
            setNightEmissive(matByName.mat_dal_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));
    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.94, 0.98, 0.014 * S, { dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08 });
    bodyPivot.add(markNamedPart(makeMesh('dal_torso', torsoSpec.makeTorsoGeo(), matCoat)));

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.torsoLen * 0.60, 0.007 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.85 });
    const bellyPatch = makeMesh('dal_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const zAxis = new THREE.Vector3(0, 0, 1);
    const torsoSpots = [
        { z: 0.42, ang: 0.42, r: 0.022, sx: 1.18, sy: 0.92 },
        { z: 0.16, ang: -0.58, r: 0.025, sx: 1.12, sy: 0.88 },
        { z: -0.18, ang: 0.72, r: 0.024, sx: 1.24, sy: 0.86 },
        { z: -0.46, ang: -0.35, r: 0.021, sx: 1.08, sy: 0.95 },
        { z: 0.28, ang: 1.32, r: 0.019, sx: 1.15, sy: 0.90 },
        { z: -0.06, ang: 1.48, r: 0.016, sx: 1.05, sy: 1.05 },
        { z: -0.36, ang: 1.25, r: 0.022, sx: 1.20, sy: 0.88 },
        { z: 0.34, ang: -1.35, r: 0.020, sx: 1.10, sy: 0.94 },
        { z: -0.02, ang: -1.52, r: 0.023, sx: 1.18, sy: 0.84 },
        { z: -0.42, ang: -1.18, r: 0.017, sx: 1.06, sy: 0.96 },
        { z: -0.66, ang: 0.22, r: 0.018, sx: 1.15, sy: 0.92 },
        { z: 0.56, ang: -0.18, r: 0.016, sx: 1.12, sy: 0.88 }
    ];
    for (let i = 0; i < torsoSpots.length; i++) {
        const sp = torsoSpots[i];
        const rSpot = sp.r * S;
        const frame = torsoSpec.evalSurfaceFrameAt(sp.z * L.halfL, sp.ang, -0.0004 * S);
        const spotGeo = makeSmoothBlob(rSpot, { wSeg: 10, hSeg: 6, amp: 0.05, scaleX: sp.sx, scaleY: sp.sy, scaleZ: 0.0020 * S / rSpot, seed: 100 + i });
        const spotMesh = makeMesh(`dal_torso_spot_${i + 1}`, spotGeo, matSpot, false);
        spotMesh.userData.aoOccluder = false;
        spotMesh.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
        const nVec = new THREE.Vector3(frame.normal[0], frame.normal[1], frame.normal[2]).normalize();
        spotMesh.quaternion.setFromUnitVectors(zAxis, nVec);
        bodyPivot.add(spotMesh);
        spotGeo.dispose();
    }

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.060 * S, 0.030 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));
    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.10, snoutProtrude: 0.11, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('dal_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const eyePatchGeo = makeSmoothBlob(0.036 * S, { wSeg: 12, hSeg: 8, amp: 0.04, scaleX: 1.12, scaleY: 1.06, scaleZ: 0.065 });
    const eyePatch = makeMesh('dal_head_eyepatch_l', eyePatchGeo, matSpot, false);
    eyePatch.userData.aoOccluder = false;
    snapToSurface(eyePatch, headMesh, { parent: headPivot, azimuthDeg: 28, elevationDeg: -2, normalOffset: -0.0006 * S });
    eyePatchGeo.dispose();

    const headSpots = [
        { az: -36, el: 34, r: 0.020, sx: 1.18, sy: 0.90 },
        { az: 145, el: 18, r: 0.024, sx: 1.12, sy: 0.94 },
        { az: -152, el: -6, r: 0.018, sx: 1.15, sy: 0.88 }
    ];
    for (let i = 0; i < headSpots.length; i++) {
        const hs = headSpots[i];
        const rHs = hs.r * S;
        const hsGeo = makeSmoothBlob(rHs, { wSeg: 10, hSeg: 6, amp: 0.04, scaleX: hs.sx, scaleY: hs.sy, scaleZ: 0.0020 * S / rHs, seed: 200 + i });
        const hsMesh = makeMesh(`dal_head_spot_${i + 1}`, hsGeo, matSpot, false);
        hsMesh.userData.aoOccluder = false;
        snapToSurface(hsMesh, headMesh, { parent: headPivot, azimuthDeg: hs.az, elevationDeg: hs.el, normalOffset: -0.0004 * S });
        hsGeo.dispose();
    }

    const rEye = 0.14 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`dal_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`dal_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`dal_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.28, scaleY: 0.85, scaleZ: 0.78 });
    const noseMesh = makeMesh('dal_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.15, scaleY: 0.88, scaleZ: 0.78 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`dal_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, L.headLen * 0.40], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    });
    const tongueGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 0.92, scaleY: 0.45, scaleZ: 1.32 });
    const tongueMesh = makeMesh('dal_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, -0.004 * S, 0.014 * S);
    tongueMesh.rotation.x = 0.25;
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`dal_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 40, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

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

    const earPts = [[-0.032 * S, 0], [0.034 * S, 0], [0.042 * S, -0.068 * S], [0.010 * S, -0.106 * S], [-0.030 * S, -0.072 * S]];
    const earGeo = makeBeveledExtrude(earPts, 0.020 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.018 * S });
    const earSpotGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.10, scaleY: 1.25, scaleZ: 0.14 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.088 * S, 0.062 * S, -0.004 * S], {
            role: 'ear_flop', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 22], z: [-28, 28] }
        });
        const tiltZ = side === 'l' ? 0.34 : -0.16;
        const tiltX = side === 'l' ? 0.16 : 0.06;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [tiltX, sgn * 0.24, tiltZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`dal_ear_${side}`, earGeo, side === 'r' ? matSpot : matCoat);
        earMesh.position.set(0, 0.006 * S, 0);
        earOff.add(earMesh);
        const earSpot = makeMesh(`dal_ear_spot_${side}`, earSpotGeo, side === 'r' ? matCoat : matSpot, false);
        earSpot.userData.aoOccluder = false;
        earSpot.position.set(sgn * 0.004 * S, -0.052 * S, 0.011 * S);
        earOff.add(earSpot);
    }
    earGeo.dispose(); earSpotGeo.dispose();

    if (collarStyle !== 'none') {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([Math.sin(a) * 0.083 * S, 0.038 * S - Math.cos(a) * 0.020 * S, L.halfL * 0.65 + Math.cos(a) * 0.072 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(markNamedPart(makeMesh('dal_collar', collarGeo, matCollar)));
        collarGeo.dispose();

        if (collarStyle === 'firehouse_tag') {
            const buckleGeo = makeRoundedBox(0.026 * S, 0.018 * S, 0.016 * S, 0.004 * S, 2, 2.2);
            const buckle = makeMesh('dal_collar_buckle', buckleGeo, matBrass);
            buckle.position.set(0, 0.058 * S, L.halfL * 0.65 - 0.074 * S);
            bodyPivot.add(buckle);
            buckleGeo.dispose();

            const tagRingGeo = new THREE.TorusGeometry(0.008 * S, 0.0028 * S, 6, 12);
            const tagRing = makeMesh('dal_tag_ring', tagRingGeo, matBrass);
            tagRing.position.set(0.012 * S, 0.012 * S, L.halfL * 0.65 + 0.078 * S);
            bodyPivot.add(tagRing);
            tagRingGeo.dispose();

            const rTag = 0.020 * S;
            const tagGeo = new THREE.CylinderGeometry(rTag, rTag, 0.006 * S, 16);
            const tagMesh = makeMesh('dal_firehouse_tag', tagGeo, matBrass);
            tagMesh.rotation.x = Math.PI * 0.5;
            tagMesh.position.set(0.014 * S, -0.004 * S, L.halfL * 0.65 + 0.082 * S);
            bodyPivot.add(tagMesh);
            mountSurfaceDecal('dal_tag_emblem', tagMesh, badgeDecalMat, [rTag * 1.76, rTag * 1.76], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045
            });
            tagGeo.dispose();

            const gemGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
            const gem = makeMesh('dal_tag_beacon', gemGeo, matGlow, false);
            gem.position.set(0.014 * S, 0.016 * S, L.halfL * 0.65 + 0.084 * S);
            bodyPivot.add(gem);
            gemGeo.dispose();
        } else {
            const bibGeo = makeBeveledExtrude([[-0.048 * S, 0], [0.048 * S, 0], [0.006 * S, -0.062 * S]], 0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S });
            const bib = makeMesh('dal_bandana_bib', bibGeo, matCollar);
            bib.position.set(0.008 * S, 0.016 * S, L.halfL * 0.65 + 0.070 * S);
            bib.rotation.set(-0.28, 0.10, 0.08);
            bodyPivot.add(bib);
            bibGeo.dispose();

            const knotGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.90 });
            const knot = makeMesh('dal_bandana_knot', knotGeo, matCollar);
            knot.position.set(0, 0.060 * S, L.halfL * 0.65 - 0.076 * S);
            bodyPivot.add(knot);
            knotGeo.dispose();

            const tailEarGeo = makeBeveledExtrude([[-0.010 * S, 0], [0.010 * S, 0], [0.004 * S, -0.036 * S]], 0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.004 * S });
            for (const sgn of [-1, 1]) {
                const kt = makeMesh(`dal_bandana_tail_${sgn > 0 ? 'l' : 'r'}`, tailEarGeo, matCollar);
                kt.position.set(sgn * 0.012 * S, 0.056 * S, L.halfL * 0.65 - 0.080 * S);
                kt.rotation.set(0.45, 0, sgn * 0.36);
                bodyPivot.add(kt);
            }
            tailEarGeo.dispose();
        }
    }

    if (hasAccessory) {
        const strapGeo = makeConformedSaddlePad(torsoSpec, -0.022 * S, 0.022 * S, {
            segZ: 4, segA: 18, spanAngleDeg: 260, thickness: 0.005 * S, clearance: 0.0015 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('dal_harness_strap', strapGeo, matLeather)));
        strapGeo.dispose();

        const pFrame = torsoSpec.evalSurfaceFrameAt(-0.006 * S, 1.38, 0.008 * S);
        const pouchGeo = makeRoundedBox(0.026 * S, 0.044 * S, 0.054 * S, 0.008 * S, 2, 2.25);
        const pouch = makeMesh('dal_rescue_pouch', pouchGeo, matLeather);
        pouch.position.set(pFrame.pos[0], pFrame.pos[1], pFrame.pos[2]);
        pouch.rotation.z = -0.18;
        bodyPivot.add(pouch);
        pouchGeo.dispose();

        const flapGeo = makeRoundedBox(0.028 * S, 0.016 * S, 0.056 * S, 0.005 * S, 2, 2.2);
        const flap = makeMesh('dal_pouch_flap', flapGeo, matCollar);
        flap.position.set(pFrame.pos[0] + 0.004 * S, pFrame.pos[1] + 0.016 * S, pFrame.pos[2]);
        flap.rotation.z = -0.18;
        bodyPivot.add(flap);
        flapGeo.dispose();

        const claspGeo = makeRoundedBox(0.010 * S, 0.010 * S, 0.014 * S, 0.002 * S, 2, 2.2);
        const clasp = makeMesh('dal_pouch_clasp', claspGeo, matBrass);
        clasp.position.set(pFrame.pos[0] + 0.016 * S, pFrame.pos[1] + 0.008 * S, pFrame.pos[2]);
        bodyPivot.add(clasp);
        claspGeo.dispose();

        const rLantern = 0.013 * S;
        const lanternCapGeo = new THREE.CylinderGeometry(rLantern * 0.92, rLantern * 1.08, 0.010 * S, 10);
        const lanternCap = makeMesh('dal_lantern_cap', lanternCapGeo, matBrass);
        lanternCap.position.set(pFrame.pos[0] + 0.012 * S, pFrame.pos[1] + 0.014 * S, pFrame.pos[2] + 0.036 * S);
        bodyPivot.add(lanternCap);
        lanternCapGeo.dispose();

        const lanternCoreGeo = new THREE.SphereGeometry(rLantern * 0.78, 10, 8);
        const lanternCore = makeMesh('dal_lantern_core', lanternCoreGeo, matGlow, false);
        lanternCore.position.set(pFrame.pos[0] + 0.012 * S, pFrame.pos[1] + 0.002 * S, pFrame.pos[2] + 0.036 * S);
        bodyPivot.add(lanternCore);
        lanternCoreGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.054 * S, 0.032 * S, 0.062 * S, 0.014 * S, 2, 2.3);
    const toeDotGeo = makeSmoothBlob(0.009 * S, { wSeg: 6, hSeg: 6, amp: 0.02, scaleX: 1.0, scaleY: 0.85, scaleZ: 0.65 });
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.024 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.55, lowerLen: pairLegLen * 0.45,
                rTop: 0.033 * S, rJoint: 0.027 * S, rEnd: 0.023 * S, chubbyFlare: 0.20, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            const paw = makeMesh(`dal_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);

            const toeAccent = makeMesh(`dal_paw_spot_${prefix}${side}`, toeDotGeo, (prefix === 'f' && side === 'r') || (prefix === 'r' && side === 'l') ? matSpot : matCoat, false);
            toeAccent.userData.aoOccluder = false;
            toeAccent.position.set(leg.endLocalPos[0] + sgn * 0.008 * S, leg.endLocalPos[1] + 0.002 * S, leg.endLocalPos[2] + 0.036 * S);
            leg.lowerBone.add(toeAccent);
        }
    }
    pawGeo.dispose(); toeDotGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.028 * S, -L.halfL * 0.84], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailRes = makeSkinnedTube('dal_tail', [
        [0, 0, 0],
        [0, 0.038 * S, -0.056 * S],
        [0, 0.095 * S, -0.090 * S],
        [0, 0.132 * S, -0.072 * S]
    ], [0.022 * S, 0.020 * S, 0.015 * S, 0.009 * S], matCoat, { boneCount: 3, bonePrefix: 'tail', parent: tailPivot });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-42, 42] } });
    }
    const tailSpotGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.05, scaleY: 1.15, scaleZ: 0.92 });
    const tailSpot = makeMesh('dal_tail_spot', tailSpotGeo, matSpot, false);
    tailSpot.userData.aoOccluder = false;
    tailSpot.position.set(0.004 * S, 0.012 * S, -0.006 * S);
    tailRes.bones[1].add(tailSpot);
    tailSpotGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.024 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_pet_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_pet_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((legPairLens.f + legPairLens.r) * 0.5).toFixed(4)),
            frontLegLength: Number(legPairLens.f.toFixed(4)),
            rearLegLength: Number(legPairLens.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4))
        }
    });
}