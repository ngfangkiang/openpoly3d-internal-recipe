// Asset: red_panda_teahouse_mascot | Pack: pet_companion | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'red_panda_teahouse_mascot',
    name: 'Red-Panda Teahouse Mascot Companion',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'red_panda', 'teahouse', 'mascot', 'kawaii', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'autumn_cinnamon', options: ['autumn_cinnamon', 'matcha_chestnut', 'sakura_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.27, min: 0.23, max: 0.31, step: 0.02 },
        collarStyle: { type: 'select', group: 'structure', default: 'teahouse_scarf', options: ['teahouse_scarf', 'brass_bell', 'bare'] },
        hasTeaAccessory: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Teahouse Host',
            values: { colorway: 'autumn_cinnamon', accentColor: '', bodyLength: 0.27, collarStyle: 'teahouse_scarf', hasTeaAccessory: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Teacup Cub',
            values: { colorway: 'sakura_cream', accentColor: '', bodyLength: 0.23, collarStyle: 'brass_bell', hasTeaAccessory: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Tea Loaf',
            values: { colorway: 'matcha_chestnut', accentColor: '', bodyLength: 0.31, collarStyle: 'teahouse_scarf', hasTeaAccessory: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Lantern Bell',
            values: { colorway: 'autumn_cinnamon', accentColor: '#FF9E2C', bodyLength: 0.27, collarStyle: 'brass_bell', hasTeaAccessory: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Panda',
            values: { colorway: 'matcha_chestnut', accentColor: '#00E5FF', bodyLength: 0.29, collarStyle: 'bare', hasTeaAccessory: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['teahouse_bamboo_tray', 'ceramic_matcha_teapot', 'wooden_teahouse_lantern', 'tatami_floor_cushion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch, makeConformedSaddlePad,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeLatheProfile, makeSmoothBlob, makeRoundedBox, makeCanvasDecal,
        mountSurfaceDecal, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['autumn_cinnamon', 'matcha_chestnut', 'sakura_cream'], 'autumn_cinnamon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.31, 0.27);
    const collarStyle = pick(options.collarStyle, ['teahouse_scarf', 'brass_bell', 'bare'], 'teahouse_scarf');
    const hasTeaAccessory = options.hasTeaAccessory !== undefined ? Boolean(options.hasTeaAccessory) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, collarStyle, hasTeaAccessory, nightMode, scale: S });

    const PALETTES = {
        autumn_cinnamon: {
            coat: '#C85228', darkFur: '#38221A', cream: '#FFF5E4',
            apron: '#2E6F40', scarf: '#C93B4B', ceramic: '#86B89A',
            tea: '#5A9E48', bamboo: '#A87C44', brass: '#D4A24C', glow: '#FF9E2C'
        },
        matcha_chestnut: {
            coat: '#A64B28', darkFur: '#2E1D17', cream: '#F7EBD6',
            apron: '#3B7A52', scarf: '#D48A34', ceramic: '#E5DCC8',
            tea: '#4D8F3E', bamboo: '#9C6B3F', brass: '#D8AB54', glow: '#00E5FF'
        },
        sakura_cream: {
            coat: '#D97B66', darkFur: '#4C3029', cream: '#FFF8F0',
            apron: '#C95A6E', scarf: '#3B8C5A', ceramic: '#F2DCE0',
            tea: '#68A858', bamboo: '#B58B52', brass: '#E2B65C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.autumn_cinnamon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.205 * S,
        headLen: 0.210 * S,
        craniumW: 0.236 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.098 * S,
        chestRy: 0.094 * S,
        legLen: 0.102 * S,
        hipY: 0.146 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S
    });

    const matCoat = makeMat('mat_panda_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matDarkFur = makeMat('mat_panda_dark_fur', 'organic_skin', {
        color: pal.darkFur, roughness: 0.50, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.06
    });
    const matCream = makeMat('mat_panda_cream', 'organic_skin', {
        color: pal.cream, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matEye = makeMat('mat_panda_eye', 'glass_clear', { color: '#1A1D24', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_panda_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_panda_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTongue = makeMat('mat_panda_tongue', 'organic_skin', { color: '#F07884', roughness: 0.42, metalness: 0.0 });
    const matScarf = makeMat('mat_panda_scarf', 'cloth_accent', {
        color: pal.scarf, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matApron = makeMat('mat_panda_apron', 'cloth_accent', {
        color: pal.apron, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_panda_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.85
    });
    const matBamboo = makeMat('mat_panda_bamboo', 'wood_natural', {
        color: pal.bamboo, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matCeramic = makeMat('mat_panda_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.28, metalness: 0.06, surfaceFinish: 'glossy'
    });
    const matTea = makeMat('mat_panda_tea', 'secondary_trim', {
        color: pal.tea, roughness: 0.14, metalness: 0.08, surfaceFinish: 'glossy'
    });
    const matLeaf = makeMat('mat_panda_leaf', 'secondary_trim', {
        color: '#56A846', roughness: 0.56, metalness: 0.02
    });
    const matBell = makeMat('mat_panda_bell', 'emissive_core', {
        color: pal.brass, roughness: 0.22, metalness: 0.52,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matTeaCrestDecal = makeCanvasDecal('mat_teahouse_crest_decal', (ctx, w, h) => {
        ctx.fillStyle = '#38221A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = Math.max(4, w * 0.045);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF5E4';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.58, w * 0.22, h * 0.14, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#56A846';
        ctx.lineWidth = Math.max(3, w * 0.032);
        ctx.beginPath();
        ctx.moveTo(w * 0.44, h * 0.36);
        ctx.quadraticCurveTo(w * 0.42, h * 0.28, w * 0.48, h * 0.22);
        ctx.moveTo(w * 0.56, h * 0.36);
        ctx.quadraticCurveTo(w * 0.54, h * 0.28, w * 0.60, h * 0.22);
        ctx.stroke();
        ctx.fillStyle = '#E6B84C';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TEA', w * 0.5, h * 0.80, w * 0.58);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.autumn_cinnamon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_panda_coat) matByName.mat_panda_coat.color.set(p.coat);
        if (matByName.mat_panda_dark_fur) matByName.mat_panda_dark_fur.color.set(p.darkFur);
        if (matByName.mat_panda_cream) matByName.mat_panda_cream.color.set(p.cream);
        if (matByName.mat_panda_scarf) matByName.mat_panda_scarf.color.set(p.scarf);
        if (matByName.mat_panda_apron) matByName.mat_panda_apron.color.set(p.apron);
        if (matByName.mat_panda_ceramic) matByName.mat_panda_ceramic.color.set(p.ceramic);
        if (matByName.mat_panda_tea) matByName.mat_panda_tea.color.set(p.tea);
        if (matByName.mat_panda_bamboo) matByName.mat_panda_bamboo.color.set(p.bamboo);
        if (matByName.mat_panda_brass) matByName.mat_panda_brass.color.set(p.brass);
        if (matByName.mat_panda_bell) {
            matByName.mat_panda_bell.color.set(p.brass);
            setDayEmissive(matByName.mat_panda_bell, g, 0.15);
            setNightEmissive(matByName.mat_panda_bell, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 1.00, 0.014 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    bodyPivot.add(markNamedPart(makeMesh('panda_torso', torsoSpec.makeTorsoGeo(), matCoat)));

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.84);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('panda_belly_patch', bellyGeo, matDarkFur);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const dorsalGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.66, L.halfL * 0.44, {
        segZ: 10, segA: 10, spanAngleDeg: 52, thickness: 0.0024 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('panda_dorsal_stripe', dorsalGeo, matDarkFur));
    dorsalGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.058 * S, 0.032 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.12, snoutProtrude: 0.09, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('panda_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.14 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`panda_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`panda_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`panda_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const browGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.25, scaleY: 0.82, scaleZ: 0.34 });
    const cheekGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.28, scaleY: 0.90, scaleZ: 0.48 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const brow = makeMesh(`panda_brow_${side}`, browGeo, matCream, false);
        brow.userData.aoOccluder = false;
        snapToSurface(brow, headMesh, { parent: headPivot, azimuthDeg: sgn * 23, elevationDeg: 19, normalOffset: -0.002 * S });

        const cheek = makeMesh(`panda_cheek_${side}`, cheekGeo, matCream);
        snapToSurface(cheek, headMesh, { parent: headPivot, azimuthDeg: sgn * 52, elevationDeg: -16, normalOffset: -0.007 * S });
    }
    browGeo.dispose(); cheekGeo.dispose();

    const noseGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.24, scaleY: 0.84, scaleZ: 0.78 });
    const noseMesh = makeMesh('panda_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.88, scaleZ: 0.76 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`panda_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matCream);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, L.headLen * 0.40], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    });
    const tongueGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.05, scaleY: 0.55, scaleZ: 1.10 });
    const tongueMesh = makeMesh('panda_tongue', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, -0.004 * S, 0.010 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`panda_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 39, elevationDeg: -18, normalOffset: -0.001 * S });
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

    const earOuterGeo = makeBeveledExtrude([[-0.042 * S, 0], [0.042 * S, 0], [0, 0.088 * S]], 0.024 * S, 0.009 * S, {
        axis: 'z', cornerRadius: 0.022 * S
    });
    const earInnerGeo = makeBeveledExtrude([[-0.028 * S, 0.008 * S], [0.028 * S, 0.008 * S], [0, 0.068 * S]], 0.012 * S, 0.005 * S, {
        axis: 'z', cornerRadius: 0.014 * S
    });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.072 * S, 0.068 * S, 0.008 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-25, 25] }
        });
        const tiltZ = side === 'l' ? 0.36 : -0.16;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.08, 0, tiltZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`panda_ear_${side}`, earOuterGeo, matDarkFur);
        earOuter.position.set(0, -0.014 * S, 0);
        const earInner = makeMesh(`panda_ear_inner_${side}`, earInnerGeo, matCream);
        earInner.position.set(0, -0.012 * S, 0.008 * S);
        earOff.add(earOuter, earInner);
    }
    earOuterGeo.dispose(); earInnerGeo.dispose();

    if (collarStyle !== 'bare') {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.086 * S,
                0.042 * S - Math.cos(a) * 0.020 * S,
                L.halfL * 0.64 + Math.cos(a) * 0.074 * S
            ]);
        }
        const collarMat = collarStyle === 'teahouse_scarf' ? matScarf : matApron;
        const collarRadius = collarStyle === 'teahouse_scarf' ? 0.016 * S : 0.011 * S;
        const collarGeo = makeTaperedTube(collarPts, collarRadius, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(markNamedPart(makeMesh('panda_collar_band', collarGeo, collarMat)));
        collarGeo.dispose();

        if (collarStyle === 'teahouse_scarf') {
            const knotGeo = makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.2, scaleY: 0.9, scaleZ: 0.8 });
            const knot = makeMesh('panda_scarf_knot', knotGeo, matScarf);
            knot.position.set(0.036 * S, 0.014 * S, L.halfL * 0.64 + 0.074 * S);
            bodyPivot.add(knot);
            knotGeo.dispose();

            const tailGeo = makeBeveledExtrude([[-0.016 * S, 0], [0.016 * S, 0], [0.022 * S, -0.056 * S], [-0.012 * S, -0.050 * S]], 0.008 * S, 0.003 * S, {
                axis: 'z', cornerRadius: 0.006 * S
            });
            const tailA = makeMesh('panda_scarf_tail_a', tailGeo, matScarf);
            tailA.position.set(0.042 * S, 0.010 * S, L.halfL * 0.64 + 0.076 * S);
            tailA.rotation.set(-0.22, 0.25, 0.24);
            const tailB = makeMesh('panda_scarf_tail_b', tailGeo, matScarf);
            tailB.position.set(0.028 * S, 0.008 * S, L.halfL * 0.64 + 0.078 * S);
            tailB.rotation.set(-0.18, -0.15, -0.16);
            bodyPivot.add(tailA, tailB);
            tailGeo.dispose();
        }

        const rBell = collarStyle === 'brass_bell' ? 0.023 * S : 0.018 * S;
        const bellX = collarStyle === 'teahouse_scarf' ? -0.012 * S : 0.010 * S;
        const bellGeo = new THREE.SphereGeometry(rBell, 12, 10);
        const bell = markNamedPart(makeMesh('panda_lantern_bell', bellGeo, matBell, false));
        bell.position.set(bellX, 0.002 * S, L.halfL * 0.64 + 0.084 * S);
        const capGeo = makeLatheProfile([[0, 0], [rBell * 0.85, 0], [rBell * 0.62, rBell * 0.45], [0, rBell * 0.45]], 10);
        const bellCap = makeMesh('panda_bell_cap', capGeo, matBrass);
        bellCap.position.set(0, rBell * 0.72, 0);
        bell.add(bellCap);
        bodyPivot.add(bell);
        bellGeo.dispose(); capGeo.dispose();
    }

    if (hasTeaAccessory) {
        const apronGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.46, L.halfL * 0.34, {
            segZ: 12, segA: 14, spanAngleDeg: 138, thickness: 0.0028 * S, clearance: 0.0008 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('panda_saddle_apron', apronGeo, matApron)));
        apronGeo.dispose();

        const trayY = sMid.topY + 0.002 * S;
        const trayGeo = makeRoundedBox(0.118 * S, 0.016 * S, 0.104 * S, 0.005 * S, 2, 2.3);
        const trayMesh = markNamedPart(makeMesh('panda_tea_tray', trayGeo, matBamboo));
        trayMesh.position.set(0, trayY, -0.008 * S);
        bodyPivot.add(trayMesh);
        trayGeo.dispose();

        const cupGeo = makeLatheProfile([
            [0, 0], [0.020 * S, 0], [0.028 * S, 0.014 * S], [0.032 * S, 0.040 * S],
            [0.029 * S, 0.044 * S], [0.024 * S, 0.038 * S], [0.020 * S, 0.014 * S], [0, 0.014 * S]
        ], 14);
        const cupMesh = markNamedPart(makeMesh('panda_tea_cup', cupGeo, matCeramic));
        cupMesh.position.set(-0.016 * S, trayY + 0.004 * S, -0.006 * S);
        bodyPivot.add(cupMesh);
        cupGeo.dispose();

        const teaGeo = new THREE.CylinderGeometry(0.024 * S, 0.022 * S, 0.008 * S, 12);
        const teaMesh = makeMesh('panda_tea_liquid', teaGeo, matTea, false);
        teaMesh.position.set(-0.016 * S, trayY + 0.034 * S, -0.006 * S);
        bodyPivot.add(teaMesh);
        teaGeo.dispose();

        const handlePts = [[0.024 * S, 0.034 * S, 0], [0.040 * S, 0.030 * S, 0], [0.038 * S, 0.014 * S, 0], [0.022 * S, 0.012 * S, 0]];
        const handleGeo = makeTaperedTube(handlePts, 0.0045 * S, 10, 6);
        const handleMesh = makeMesh('panda_tea_handle', handleGeo, matCeramic);
        cupMesh.add(handleMesh);
        handleGeo.dispose();

        const scrollGeo = makeLatheProfile([
            [0, -0.034 * S], [0.011 * S, -0.034 * S], [0.012 * S, 0.034 * S], [0, 0.034 * S]
        ], 10);
        const scrollMesh = makeMesh('panda_bamboo_scroll', scrollGeo, matBamboo);
        scrollMesh.rotation.x = Math.PI * 0.5;
        scrollMesh.rotation.z = -0.14;
        scrollMesh.position.set(0.032 * S, trayY + 0.015 * S, -0.010 * S);
        bodyPivot.add(scrollMesh);
        scrollGeo.dispose();

        const rBadge = 0.022 * S;
        const badgeGeo = makeLatheProfile([
            [0, -0.005 * S], [rBadge, -0.005 * S], [rBadge, 0.005 * S], [0, 0.005 * S]
        ], 14);
        const badgeMesh = makeMesh('panda_tea_badge', badgeGeo, matBrass);
        badgeMesh.rotation.z = -Math.PI * 0.5;
        badgeMesh.position.set(sMid.rx + 0.002 * S, sMid.cy + 0.016 * S, -0.012 * S);
        bodyPivot.add(badgeMesh);
        badgeGeo.dispose();

        mountSurfaceDecal('panda_tea_badge_decal', badgeMesh, matTeaCrestDecal, [rBadge * 1.78, rBadge * 1.78], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        const leafGeo = makeBeveledExtrude([[0, 0], [0.020 * S, 0.018 * S], [0.004 * S, 0.048 * S], [-0.018 * S, 0.022 * S]], 0.006 * S, 0.002 * S, {
            axis: 'z', cornerRadius: 0.006 * S
        });
        const crownLeaf = markNamedPart(makeMesh('panda_crown_leaf', leafGeo, matLeaf));
        crownLeaf.position.set(0.026 * S, L.craniumH * 0.42, 0.016 * S);
        crownLeaf.rotation.set(0.18, 0.35, -0.42);
        headPivot.add(crownLeaf);
        leafGeo.dispose();

        const budGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        const crownBud = makeMesh('panda_crown_bud', budGeo, matBell, false);
        crownBud.position.set(0.024 * S, L.craniumH * 0.43, 0.022 * S);
        headPivot.add(crownBud);
        budGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.056 * S, 0.032 * S, 0.064 * S, 0.014 * S, 2, 2.25);
    const toeGeo = makeSmoothBlob(0.012 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.80 });
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.024 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matDarkFur, {
                upperLen: pairLegLen * 0.55, lowerLen: pairLegLen * 0.45,
                rTop: 0.035 * S, rJoint: 0.029 * S, rEnd: 0.025 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`panda_paw_${prefix}${side}`, pawGeo, matDarkFur);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            const toeTip = makeMesh(`panda_paw_tip_${prefix}${side}`, toeGeo, matCream);
            toeTip.position.set(0, -0.004 * S, 0.024 * S);
            paw.add(toeTip);
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose(); toeGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.022 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailPts = [
        [0, 0, 0.018 * S],
        [0, 0.028 * S, -0.055 * S],
        [-0.018 * S, 0.068 * S, -0.118 * S],
        [-0.036 * S, 0.105 * S, -0.155 * S]
    ];
    const tailRadii = [0.032 * S, 0.044 * S, 0.042 * S, 0.024 * S];
    const tailRes = makeSkinnedTube('panda_tail', tailPts, tailRadii, matCoat, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 18, radialSeg: 10
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }

    const tailRings = [
        { boneIdx: 0, pos: [0, 0.012 * S, -0.026 * S], rot: [0.42, 0, 0], rMajor: 0.037 * S, mat: matDarkFur },
        { boneIdx: 1, pos: [-0.006 * S, 0.016 * S, -0.024 * S], rot: [0.55, 0.24, 0], rMajor: 0.042 * S, mat: matCream },
        { boneIdx: 1, pos: [-0.012 * S, 0.032 * S, -0.048 * S], rot: [0.58, 0.26, 0], rMajor: 0.041 * S, mat: matDarkFur },
        { boneIdx: 2, pos: [-0.008 * S, 0.018 * S, -0.022 * S], rot: [0.65, 0.30, 0], rMajor: 0.031 * S, mat: matDarkFur }
    ];
    for (let i = 0; i < tailRings.length; i++) {
        const tr = tailRings[i];
        const ringGeo = new THREE.TorusGeometry(tr.rMajor, 0.009 * S, 8, 14);
        const ringMesh = makeMesh(`panda_tail_ring_${i + 1}`, ringGeo, tr.mat);
        ringMesh.position.set(tr.pos[0], tr.pos[1], tr.pos[2]);
        ringMesh.rotation.set(tr.rot[0], tr.rot[1], tr.rot[2]);
        tailRes.bones[tr.boneIdx].add(ringMesh);
        ringGeo.dispose();
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.024 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('back_tray', bodyPivot, [0, sMid.topY + 0.010 * S, -0.008 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_panda_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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