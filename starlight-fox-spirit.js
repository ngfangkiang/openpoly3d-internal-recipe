// Asset: starlight_fox_spirit | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Chibi Vinyl Starlight Fox Spirit with Articulated Lantern Tail & Synced Facial Morphs
// Unified Skinned Quadruped Rig (body_pivot -> neck/head/ears, 4 legs, curled lantern tail)

export const meta = {
    id: 'starlight_fox_spirit',
    name: 'Starlight Fox Spirit with Lantern Tail',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs', 'lantern_light'],
    sceneTags: ['pet', 'fox', 'spirit', 'starlight', 'lantern', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'astral_indigo', options: ['astral_indigo', 'kitsune_ivory', 'nebula_plum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.23, max: 0.30, step: 0.01 },
        tailStyle: { type: 'select', group: 'structure', default: 'single_lantern', options: ['single_lantern', 'twin_spirit', 'plume_only'] },
        hasStarCollar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Starlight Kitsune',
            values: { colorway: 'astral_indigo', accentColor: '', bodyLength: 0.26, tailStyle: 'single_lantern', hasStarCollar: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Moonlit Kit',
            values: { colorway: 'kitsune_ivory', accentColor: '', bodyLength: 0.23, tailStyle: 'plume_only', hasStarCollar: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Twin-Tail Guardian',
            values: { colorway: 'nebula_plum', accentColor: '', bodyLength: 0.30, tailStyle: 'twin_spirit', hasStarCollar: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Lantern Vigil',
            values: { colorway: 'astral_indigo', accentColor: '#00E5FF', bodyLength: 0.26, tailStyle: 'single_lantern', hasStarCollar: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Ivory Twin-Spirit',
            values: { colorway: 'kitsune_ivory', accentColor: '#FF9E2C', bodyLength: 0.28, tailStyle: 'twin_spirit', hasStarCollar: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['starlight_shrine_lantern', 'celestial_pet_cushion', 'spirit_tea_bowl', 'moonlit_torii_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, makeStrutBetween,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch, makeConformedSaddlePad,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
        makeSmoothBlob, makeRoundedBox, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        attachFacialMorphTargets, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['astral_indigo', 'kitsune_ivory', 'nebula_plum'], 'astral_indigo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.30, 0.26);
    const tailStyle = pick(options.tailStyle, ['single_lantern', 'twin_spirit', 'plume_only'], 'single_lantern');
    const hasStarCollar = options.hasStarCollar !== undefined ? Boolean(options.hasStarCollar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, tailStyle, hasStarCollar, nightMode, scale: S });

    const PALETTES = {
        astral_indigo: {
            coat: '#2F3A6B',
            cream: '#F5EFE6',
            mantle: '#1F274D',
            earInner: '#F2A4B5',
            collar: '#C93B4B',
            brass: '#D4A24C',
            pawPad: '#2A2538',
            glow: '#FF9E2C',
            rune: '#00E5FF'
        },
        kitsune_ivory: {
            coat: '#F4EFE6',
            cream: '#FFFFFF',
            mantle: '#D96052',
            earInner: '#F296A4',
            collar: '#C93B4B',
            brass: '#E0AE50',
            pawPad: '#4A393B',
            glow: '#FF9E2C',
            rune: '#FF3B6B'
        },
        nebula_plum: {
            coat: '#4B3263',
            cream: '#F7ECFA',
            mantle: '#322047',
            earInner: '#F2A4C4',
            collar: '#2F6FD6',
            brass: '#D4A24C',
            pawPad: '#2D213B',
            glow: '#00E5FF',
            rune: '#FF8A80'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.astral_indigo;
    const lanternHex = resolveHex(accentColor, pal.glow);
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.21 * S,
        craniumW: 0.232 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.094 * S,
        chestRy: 0.090 * S,
        legLen: 0.102 * S,
        hipY: 0.142 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        earH: 0.112 * S,
        rLantern: 0.032 * S,
        lanternH: 0.068 * S
    });

    const matCoat = makeMat('mat_fox_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.45, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.08
    });
    const matCream = makeMat('mat_fox_cream', 'organic_skin', {
        color: pal.cream, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matMantle = makeMat('mat_fox_mantle', 'secondary_trim', {
        color: pal.mantle, roughness: 0.52, metalness: 0.03
    });
    const matEarInner = makeMat('mat_fox_ear_inner', 'organic_skin', {
        color: pal.earInner, roughness: 0.50, metalness: 0.0
    });
    const matEye = makeMat('mat_fox_eye', 'glass_clear', {
        color: '#171A26', roughness: 0.07, metalness: 0.12
    });
    const matCatchlight = makeMat('mat_fox_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_fox_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matCollar = makeMat('mat_fox_collar', 'cloth_accent', {
        color: pal.collar, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_fox_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matPawPad = makeMat('mat_fox_paw_pad', 'secondary_trim', {
        color: pal.pawPad, roughness: 0.78, metalness: 0.02
    });
    const matGlass = makeMat('mat_fox_glass', 'glass_clear', {
        color: '#E6F7FF', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matLanternCore = makeMat('mat_fox_lantern_core', 'emissive_core', {
        color: lanternHex, roughness: 0.18, metalness: 0.05,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lanternHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matStarRune = makeMat('mat_fox_star_rune', 'emissive_core', {
        color: pal.brass, roughness: 0.24, metalness: 0.42,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.18,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_fox_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = '#F6D77E';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFF3C4';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 - Math.PI * 0.5;
            const r = i % 2 === 0 ? w * 0.31 : w * 0.11;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#FFE28A';
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * w * 0.27, cy + Math.sin(a) * w * 0.27, w * 0.032, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.25,
        emissive: runeHex, emissiveIntensity: nightMode ? 0.95 : 0.12,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.12,
        nightEmissive: runeHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.astral_indigo;
        const gL = rHex(applied.accentColor, p.glow);
        const gR = rHex(applied.accentColor, p.rune);
        if (matByName.mat_fox_coat) matByName.mat_fox_coat.color.set(p.coat);
        if (matByName.mat_fox_cream) matByName.mat_fox_cream.color.set(p.cream);
        if (matByName.mat_fox_mantle) matByName.mat_fox_mantle.color.set(p.mantle);
        if (matByName.mat_fox_ear_inner) matByName.mat_fox_ear_inner.color.set(p.earInner);
        if (matByName.mat_fox_collar) matByName.mat_fox_collar.color.set(p.collar);
        if (matByName.mat_fox_brass) matByName.mat_fox_brass.color.set(p.brass);
        if (matByName.mat_fox_paw_pad) matByName.mat_fox_paw_pad.color.set(p.pawPad);
        if (matByName.mat_fox_lantern_core) {
            matByName.mat_fox_lantern_core.color.set(gL);
            setDayEmissive(matByName.mat_fox_lantern_core, gL, 0.35);
            setNightEmissive(matByName.mat_fox_lantern_core, gL, 1.65);
        }
        if (matByName.mat_fox_star_rune) {
            matByName.mat_fox_star_rune.color.set(p.brass);
            setDayEmissive(matByName.mat_fox_star_rune, gR, 0.18);
            setNightEmissive(matByName.mat_fox_star_rune, gR, 1.15);
        }
        if (matByName.mat_fox_crest_decal) {
            setDayEmissive(matByName.mat_fox_crest_decal, gR, 0.12);
            setNightEmissive(matByName.mat_fox_crest_decal, gR, 0.95);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.95, 0.98, 0.014 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoMesh = markNamedPart(makeMesh('fox_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.84);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.34, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('fox_belly_patch', bellyGeo, matCream);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const chestFluffGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.08, scaleY: 0.92, scaleZ: 0.78, seed: 11 });
    const chestFluff = makeMesh('fox_chest_fluff', chestFluffGeo, matCream);
    chestFluff.position.set(0, sFront.cy - 0.006 * S, L.halfL * 0.78);
    bodyPivot.add(chestFluff);
    chestFluffGeo.dispose();

    const mantleGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.52, L.halfL * 0.42, {
        segZ: 10, segA: 12, spanAngleDeg: 84, thickness: 0.0024 * S, clearance: -0.0004 * S
    });
    const mantleMesh = markNamedPart(makeMesh('fox_dorsal_mantle', mantleGeo, matMantle));
    bodyPivot.add(mantleMesh);
    mantleGeo.dispose();

    mountSurfaceDecal('fox_back_star_crest', mantleMesh, matCrestDecal, [0.068 * S, 0.068 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.006 * S]
    });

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
        cheekFullness: 0.11, snoutProtrude: 0.12, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('fox_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const cheekTuftGeo = makeBeveledExtrude([
        [0, -0.022 * S], [0.036 * S, -0.008 * S], [0.028 * S, 0.006 * S],
        [0.040 * S, 0.016 * S], [0, 0.024 * S]
    ], 0.018 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tuft = makeMesh(`fox_cheek_tuft_${side}`, cheekTuftGeo, matCream);
        tuft.scale.set(sgn, 1, 1);
        snapToSurface(tuft, headMesh, { parent: headPivot, azimuthDeg: sgn * 72, elevationDeg: -14, normalOffset: -0.008 * S });
    }
    cheekTuftGeo.dispose();

    const rEye = 0.142 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`fox_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`fox_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`fox_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.22, scaleY: 0.84, scaleZ: 0.78 });
    const noseMesh = makeMesh('fox_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.86, scaleZ: 0.80 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`fox_muzzle_${side}`, puffGeo, matCream);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`fox_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const starMarkPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const r = i % 2 === 0 ? 0.016 * S : 0.0065 * S;
        starMarkPts.push([Math.sin(a) * r, Math.cos(a) * r]);
    }
    const foreheadStarGeo = makeBeveledExtrude(starMarkPts, 0.0045 * S, 0.0015 * S, { axis: 'z' });
    const foreheadStar = makeMesh('fox_forehead_star', foreheadStarGeo, matStarRune, false);
    snapToSurface(foreheadStar, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: 24, normalOffset: 0.001 * S });
    foreheadStarGeo.dispose();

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

    const earOuterGeo = makeBeveledExtrude([
        [-0.038 * S, 0], [0.038 * S, 0], [0.014 * S, L.earH * 0.72], [0, L.earH], [-0.014 * S, L.earH * 0.72]
    ], 0.022 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.015 * S });
    const earInnerGeo = makeBeveledExtrude([
        [-0.022 * S, 0.012 * S], [0.022 * S, 0.012 * S], [0, L.earH * 0.76]
    ], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S });
    const earFluffGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.75 });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.066 * S, 0.066 * S, 0.006 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-22, 22], z: [-28, 28] }
        }));
        const tiltZ = side === 'l' ? 0.34 : -0.14;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.08, 0, tiltZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`fox_ear_${side}`, earOuterGeo, matCoat);
        earOuter.position.set(0, -0.018 * S, 0);
        const earInner = makeMesh(`fox_ear_inner_${side}`, earInnerGeo, matEarInner);
        earInner.position.set(0, -0.014 * S, 0.009 * S);
        const earFluff = makeMesh(`fox_ear_fluff_${side}`, earFluffGeo, matCream);
        earFluff.position.set(0, -0.002 * S, 0.012 * S);
        earOff.add(earOuter, earInner, earFluff);
    }
    earOuterGeo.dispose(); earInnerGeo.dispose(); earFluffGeo.dispose();

    if (hasStarCollar) {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.084 * S,
                0.038 * S - Math.cos(a) * 0.022 * S,
                L.halfL * 0.65 + Math.cos(a) * 0.074 * S
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.013 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(markNamedPart(makeMesh('fox_star_collar', collarGeo, matCollar)));
        collarGeo.dispose();

        const rBell = 0.020 * S;
        const bellMesh = makeMesh('fox_collar_bell', new THREE.SphereGeometry(rBell, 10, 8), matBrass);
        bellMesh.position.set(0.016 * S, 0.006 * S, L.halfL * 0.65 + 0.082 * S);
        bodyPivot.add(bellMesh);

        const charmGeo = makeBeveledExtrude(starMarkPts, 0.006 * S, 0.002 * S, { axis: 'z' });
        const charmMesh = makeMesh('fox_collar_star_charm', charmGeo, matStarRune, false);
        charmMesh.position.set(0.016 * S, 0.006 * S, L.halfL * 0.65 + 0.102 * S);
        bodyPivot.add(charmMesh);
        charmGeo.dispose();

        const ribbonTailA = makeTaperedTube([
            [-0.042 * S, 0.028 * S, L.halfL * 0.65 + 0.056 * S],
            [-0.064 * S, 0.006 * S, L.halfL * 0.65 + 0.044 * S],
            [-0.074 * S, -0.026 * S, L.halfL * 0.65 + 0.026 * S]
        ], [0.012 * S, 0.014 * S, 0.009 * S], 10, 6, { profile: 'ribbon', aspect: 0.35 });
        bodyPivot.add(makeMesh('fox_collar_ribbon_l', ribbonTailA, matCollar));
        ribbonTailA.dispose();

        const ribbonTailB = makeTaperedTube([
            [-0.036 * S, 0.024 * S, L.halfL * 0.65 + 0.058 * S],
            [-0.052 * S, -0.008 * S, L.halfL * 0.65 + 0.052 * S],
            [-0.056 * S, -0.034 * S, L.halfL * 0.65 + 0.042 * S]
        ], [0.010 * S, 0.012 * S, 0.007 * S], 10, 6, { profile: 'ribbon', aspect: 0.35 });
        bodyPivot.add(makeMesh('fox_collar_ribbon_s', ribbonTailB, matCollar));
        ribbonTailB.dispose();
    }

    const pawGeo = makeRoundedBox(0.054 * S, 0.030 * S, 0.062 * S, 0.013 * S, 2, 2.25);
    const sockCuffGeo = makeRoundedBox(0.046 * S, 0.018 * S, 0.046 * S, 0.008 * S, 2, 2.2);
    const padGeo = makeSmoothBlob(0.012 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 1.2, scaleY: 0.45, scaleZ: 1.2 });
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
                rTop: 0.033 * S, rJoint: 0.027 * S, rEnd: 0.023 * S,
                chubbyFlare: 0.20, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const cuff = makeMesh(`fox_sock_cuff_${prefix}${side}`, sockCuffGeo, matCream);
            cuff.position.set(0, -pairLegLen * 0.28, 0);
            leg.lowerAttachFrame.add(cuff);

            const paw = makeMesh(`fox_paw_${prefix}${side}`, pawGeo, matCream);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.007 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);

            const pad = makeMesh(`fox_paw_pad_${prefix}${side}`, padGeo, matPawPad, false);
            pad.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.020 * S, leg.endLocalPos[2] + 0.012 * S);
            leg.lowerBone.add(pad);
        }
    }
    pawGeo.dispose(); sockCuffGeo.dispose(); padGeo.dispose();

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.026 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    }));

    const tailPts = tailStyle === 'plume_only'
        ? [
            [0, 0, 0.015 * S],
            [0, 0.055 * S, -0.075 * S],
            [0, 0.135 * S, -0.095 * S],
            [0, 0.195 * S, -0.032 * S]
        ]
        : [
            [0, 0, 0.015 * S],
            [0, 0.068 * S, -0.088 * S],
            [0, 0.168 * S, -0.115 * S],
            [0, 0.235 * S, -0.052 * S]
        ];
    const tailRadii = tailStyle === 'plume_only'
        ? [0.028 * S, 0.052 * S, 0.058 * S, 0.034 * S]
        : [0.026 * S, 0.048 * S, 0.052 * S, 0.024 * S];

    const tailRes = makeSkinnedTube('fox_tail_main', tailPts, tailRadii, matCoat, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 20, radialSeg: 12
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }

    const tailTipGeo = makeSmoothBlob(tailStyle === 'plume_only' ? 0.044 * S : 0.032 * S, {
        wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.05, scaleY: 1.15, scaleZ: 1.25, seed: 23
    });
    const tailTipPlume = makeMesh('fox_tail_tip_plume', tailTipGeo, matCream);
    tailTipPlume.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1], tailRes.tipLocalPos[2] + 0.010 * S);
    tailRes.tipBone.add(tailTipPlume);
    tailTipGeo.dispose();

    let lanternPivot = null;
    if (tailStyle !== 'plume_only') {
        const claspGeo = new THREE.TorusGeometry(0.020 * S, 0.0045 * S, 8, 14);
        const clasp = makeMesh('fox_tail_brass_ring', claspGeo, matBrass);
        clasp.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1] - 0.006 * S, tailRes.tipLocalPos[2] + 0.014 * S);
        clasp.rotation.x = Math.PI * 0.38;
        tailRes.tipBone.add(clasp);
        claspGeo.dispose();

        const hookGeo = makeTaperedTube([
            [0, 0.006 * S, 0],
            [0, 0.014 * S, 0.026 * S],
            [0, -0.014 * S, 0.036 * S]
        ], 0.0042 * S, 10, 8);
        const hookMesh = makeMesh('fox_lantern_hook', hookGeo, matBrass);
        hookMesh.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1] - 0.004 * S, tailRes.tipLocalPos[2] + 0.012 * S);
        tailRes.tipBone.add(hookMesh);
        hookGeo.dispose();

        lanternPivot = markNamedPart(makeBonePivot('lantern_pivot', tailRes.tipBone, [
            tailRes.tipLocalPos[0],
            tailRes.tipLocalPos[1] - 0.018 * S,
            tailRes.tipLocalPos[2] + 0.048 * S
        ], {
            role: 'lantern_swing', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-35, 35], z: [-35, 35] }
        }));

        const rL = L.rLantern;
        const hL = L.lanternH;

        const capProfile = [
            [0, 0.002 * S],
            [rL * 0.35, 0.002 * S],
            [rL * 0.45, -0.006 * S],
            [rL * 1.12, -0.016 * S],
            [rL * 0.96, -0.022 * S],
            [0, -0.022 * S]
        ];
        const capGeo = makeLatheProfile(capProfile, 12);
        lanternPivot.add(markNamedPart(makeMesh('fox_lantern_cap', capGeo, matBrass)));
        capGeo.dispose();

        const baseProfile = [
            [0, -hL - 0.012 * S],
            [rL * 0.88, -hL - 0.012 * S],
            [rL * 0.96, -hL - 0.018 * S],
            [rL * 0.42, -hL - 0.028 * S],
            [0, -hL - 0.032 * S]
        ];
        const baseGeo = makeLatheProfile(baseProfile, 12);
        lanternPivot.add(makeMesh('fox_lantern_base', baseGeo, matBrass));
        baseGeo.dispose();

        const glassProfile = [
            [0, -0.018 * S],
            [rL * 0.72, -0.020 * S],
            [rL * 0.98, -0.020 * S - hL * 0.35],
            [rL * 0.92, -0.020 * S - hL * 0.72],
            [rL * 0.68, -hL - 0.014 * S],
            [0, -hL - 0.014 * S]
        ];
        const glassGeo = makeLatheProfile(glassProfile, 14);
        const glassMesh = markNamedPart(makeMesh('fox_lantern_glass', glassGeo, matGlass, false));
        glassMesh.userData.aoOccluder = false;
        lanternPivot.add(glassMesh);
        glassGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const pxTop = Math.cos(ang) * rL * 0.86;
            const pzTop = Math.sin(ang) * rL * 0.86;
            const pxBot = Math.cos(ang) * rL * 0.78;
            const pzBot = Math.sin(ang) * rL * 0.78;
            makeStrutBetween(
                `fox_lantern_rib_${i}`,
                [pxTop, -0.018 * S, pzTop],
                [pxBot, -hL - 0.015 * S, pzBot],
                0.0028 * S,
                matBrass,
                { embed: 0.004 * S, radialSeg: 6, parent: lanternPivot }
            );
        }

        const flamePts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const r = i % 2 === 0 ? rL * 0.56 : rL * 0.24;
            flamePts.push([Math.sin(a) * r, Math.cos(a) * r]);
        }
        const flameGeo = makeBeveledExtrude(flamePts, rL * 0.42, 0.003 * S, { axis: 'z' });
        const flameMesh = markNamedPart(makeMesh('fox_lantern_star_core', flameGeo, matLanternCore, false));
        flameMesh.position.set(0, -0.018 * S - hL * 0.48, 0);
        flameMesh.userData.aoOccluder = false;
        lanternPivot.add(flameMesh);
        flameGeo.dispose();

        const tasselProfile = [
            [0, -hL - 0.028 * S],
            [0.006 * S, -hL - 0.032 * S],
            [0.011 * S, -hL - 0.056 * S],
            [0.007 * S, -hL - 0.062 * S],
            [0, -hL - 0.064 * S]
        ];
        const tasselGeo = makeLatheProfile(tasselProfile, 8);
        lanternPivot.add(makeMesh('fox_lantern_tassel', tasselGeo, matCollar));
        tasselGeo.dispose();

        addSocket('lantern_fx', lanternPivot, [0, -0.018 * S - hL * 0.48, 0], [0, 0, 0], {
            accepts: ['vfx_status', 'vfx_trail']
        });
    } else {
        const bowGeo = makeRoundedBox(0.044 * S, 0.018 * S, 0.020 * S, 0.006 * S, 2, 2.2);
        const tailBow = makeMesh('fox_tail_plume_bow', bowGeo, matCollar);
        tailBow.position.set(0, 0.018 * S, -0.024 * S);
        tailPivot.add(tailBow);
        bowGeo.dispose();
    }

    if (tailStyle === 'twin_spirit') {
        const auxPivot = markNamedPart(makeBonePivot('tail_aux_pivot', bodyPivot, [-0.032 * S, sRear.cy + 0.018 * S, -L.halfL * 0.80], {
            role: 'tail_secondary', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 35], y: [-45, 45] }
        }));
        const auxPts = [
            [0, 0, 0.014 * S],
            [-0.068 * S, 0.045 * S, -0.062 * S],
            [-0.105 * S, 0.118 * S, -0.068 * S],
            [-0.072 * S, 0.175 * S, -0.018 * S]
        ];
        const auxRes = makeSkinnedTube('fox_tail_aux', auxPts, [0.022 * S, 0.040 * S, 0.044 * S, 0.022 * S], matCoat, {
            boneCount: 3, bonePrefix: 'tail_aux', parent: auxPivot, tubularSeg: 18, radialSeg: 10
        });
        for (const b of auxRes.bones) {
            registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
        }
        const auxTipGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 8, amp: 0.07, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.2, seed: 37 });
        const auxTip = makeMesh('fox_tail_aux_tip', auxTipGeo, matCream);
        auxTip.position.set(auxRes.tipLocalPos[0], auxRes.tipLocalPos[1], auxRes.tipLocalPos[2] + 0.008 * S);
        auxRes.tipBone.add(auxTip);
        auxTipGeo.dispose();

        const wispGeo = makeBeveledExtrude(starMarkPts, 0.008 * S, 0.003 * S, { axis: 'z' });
        const wisp = makeMesh('fox_tail_aux_star', wispGeo, matStarRune, false);
        wisp.position.set(auxRes.tipLocalPos[0], auxRes.tipLocalPos[1] + 0.026 * S, auxRes.tipLocalPos[2] + 0.012 * S);
        wisp.userData.aoOccluder = false;
        auxRes.tipBone.add(wisp);
        wispGeo.dispose();
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.035 * S, L.headLen * 0.52], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_fox_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headPivot, { name: 'col_fox_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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