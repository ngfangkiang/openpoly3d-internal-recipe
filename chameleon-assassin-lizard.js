// Asset: chameleon_assassin_lizard | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Chameleon Assassin Lizard with Curled Tail (Vinyl Chibi Companion · Quadruped Hybrid Rig)
// Features: Curled skinned spiral tail, turret chameleon eyes with synced morphs, casque crest, assassin scarf & kunai gear.

export const meta = {
    id: 'chameleon_assassin_lizard',
    name: 'Chameleon Assassin Lizard',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'chameleon', 'lizard', 'assassin', 'reptile', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_shade', options: ['emerald_shade', 'shadow_indigo', 'crimson_venom'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.27, min: 0.24, max: 0.31, step: 0.01 },
        hasAssassinGear: { type: 'boolean', group: 'structure', default: true },
        hasDorsalCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Assassin', values: { colorway: 'emerald_shade', accentColor: '', bodyLength: 0.27, hasAssassinGear: true, hasDorsalCrest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Hatchling Gecko', values: { colorway: 'emerald_shade', accentColor: '', bodyLength: 0.24, hasAssassinGear: false, hasDorsalCrest: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Venom Master', values: { colorway: 'crimson_venom', accentColor: '', bodyLength: 0.31, hasAssassinGear: true, hasDorsalCrest: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Stalker', values: { colorway: 'shadow_indigo', accentColor: '#00E5FF', bodyLength: 0.28, hasAssassinGear: true, hasDorsalCrest: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wild Chameleon', values: { colorway: 'shadow_indigo', accentColor: '#FF9E2C', bodyLength: 0.29, hasAssassinGear: false, hasDorsalCrest: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'assassin_throwing_kunai', 'alchemy_venom_vial', 'mossy_jungle_branch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeConformedSaddlePad, makeSkinnedLimb, makeSkinnedTube,
        makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
        makeSmoothBlob, makeRoundedBox, makeCanvasDecal, mountSurfaceDecal,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_shade', 'shadow_indigo', 'crimson_venom'], 'emerald_shade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.24, 0.31, 0.27);
    const hasAssassinGear = options.hasAssassinGear !== undefined ? Boolean(options.hasAssassinGear) : true;
    const hasDorsalCrest = options.hasDorsalCrest !== undefined ? Boolean(options.hasDorsalCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasAssassinGear, hasDorsalCrest, nightMode, scale: S });

    const PALETTES = {
        emerald_shade: {
            skin: '#3B9E62', belly: '#DDF2B8', stripe: '#226642', crest: '#2B7D4E',
            cloth: '#2C313D', leather: '#5A3A22', metal: '#B8C4D0', brass: '#D4A24C',
            iris: '#F2B83B', glow: '#00E5FF'
        },
        shadow_indigo: {
            skin: '#3F4F8C', belly: '#C9D8F2', stripe: '#232C54', crest: '#5368B8',
            cloth: '#262430', leather: '#4B3328', metal: '#A8B8CC', brass: '#D9A74A',
            iris: '#00E5FF', glow: '#00E5FF'
        },
        crimson_venom: {
            skin: '#B8424A', belly: '#F7DFC4', stripe: '#6E222B', crest: '#D4623B',
            cloth: '#2A272D', leather: '#4D2F20', metal: '#B4BCC6', brass: '#E0AC48',
            iris: '#FF9E2C', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_shade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.21 * S,
        craniumW: 0.23 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.094 * S,
        chestRy: 0.092 * S,
        legLen: 0.104 * S,
        hipY: 0.145 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        hasAssassinGear,
        hasDorsalCrest
    });

    const matSkin = makeMat('mat_chameleon_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.03, microKind: 'scales',
        aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matBelly = makeMat('mat_chameleon_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matStripe = makeMat('mat_chameleon_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.50, metalness: 0.02, microKind: 'scales'
    });
    const matCrest = makeMat('mat_chameleon_crest', 'secondary_trim', {
        color: pal.crest, roughness: 0.46, metalness: 0.03, microKind: 'scales'
    });
    const matEye = makeMat('mat_chameleon_eye', 'glass_clear', {
        color: '#171A21', roughness: 0.07, metalness: 0.12
    });
    const matIris = makeMat('mat_chameleon_iris', 'emissive_core', {
        color: pal.iris, roughness: 0.14, metalness: 0.06,
        emissive: pal.iris, emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: pal.iris, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.iris, nightEmissiveIntensity: 0.85
    });
    const matCatchlight = makeMat('mat_chameleon_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_chameleon_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matTongue = makeMat('mat_chameleon_tongue', 'organic_skin', {
        color: '#F26D7D', roughness: 0.36, metalness: 0.02
    });
    const matCloth = makeMat('mat_assassin_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_assassin_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matMetal = makeMat('mat_assassin_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_assassin_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matVenom = makeMat('mat_venom_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matClanDecal = makeCanvasDecal('mat_clan_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#242933';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.055;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.065;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        for (let i = 0; i <= 36; i++) {
            const t = i / 36;
            const ang = t * Math.PI * 2.6 - Math.PI * 0.5;
            const rad = w * (0.29 * (1 - t * 0.72));
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_shade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chameleon_skin) matByName.mat_chameleon_skin.color.set(p.skin);
        if (matByName.mat_chameleon_belly) matByName.mat_chameleon_belly.color.set(p.belly);
        if (matByName.mat_chameleon_stripe) matByName.mat_chameleon_stripe.color.set(p.stripe);
        if (matByName.mat_chameleon_crest) matByName.mat_chameleon_crest.color.set(p.crest);
        if (matByName.mat_assassin_cloth) matByName.mat_assassin_cloth.color.set(p.cloth);
        if (matByName.mat_assassin_leather) matByName.mat_assassin_leather.color.set(p.leather);
        if (matByName.mat_assassin_metal) matByName.mat_assassin_metal.color.set(p.metal);
        if (matByName.mat_assassin_brass) matByName.mat_assassin_brass.color.set(p.brass);
        if (matByName.mat_chameleon_iris) {
            matByName.mat_chameleon_iris.color.set(p.iris);
            setDayEmissive(matByName.mat_chameleon_iris, p.iris, 0.18);
            setNightEmissive(matByName.mat_chameleon_iris, p.iris, 0.85);
        }
        if (matByName.mat_venom_glow) {
            matByName.mat_venom_glow.color.set(g);
            setDayEmissive(matByName.mat_venom_glow, g, 0.28);
            setNightEmissive(matByName.mat_venom_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));
    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.95, 0.98, 0.015 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('chameleon_torso', torsoGeo, matSkin)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.82);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.84);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.34, L.torsoLen * 0.62, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('chameleon_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const stripeBands = [
        [L.halfL * 0.22, L.halfL * 0.42],
        [-L.halfL * 0.14, L.halfL * 0.08],
        [-L.halfL * 0.50, -L.halfL * 0.28]
    ];
    for (let i = 0; i < stripeBands.length; i++) {
        const [zA, zB] = stripeBands[i];
        const stGeo = makeConformedSaddlePad(torsoSpec, zA, zB, {
            segZ: 6, segA: 12, spanAngleDeg: 118, thickness: 0.0026 * S, clearance: -0.0004 * S
        });
        bodyPivot.add(makeMesh(`chameleon_stripe_${i}`, stGeo, matStripe));
        stGeo.dispose();
    }

    if (L.hasDorsalCrest) {
        const spineCount = 5;
        for (let i = 0; i < spineCount; i++) {
            const t = i / (spineCount - 1);
            const zPos = L.halfL * (0.48 - t * 1.12);
            const finH = (0.032 - t * 0.011) * S;
            const finL = (0.028 - t * 0.006) * S;
            const sf = torsoSpec.evalSurfaceFrameAt(zPos, 0, -0.007 * S);
            const finGeo = makeBeveledExtrude(
                [[-finL * 0.5, 0], [finL * 0.5, 0], [-finL * 0.18, finH]],
                0.012 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S }
            );
            const finMesh = makeMesh(`chameleon_dorsal_spine_${i}`, finGeo, matCrest);
            finMesh.position.set(sf.pos[0], sf.pos[1], sf.pos[2]);
            finMesh.rotation.set(-0.14, 0, 0);
            bodyPivot.add(finMesh);
            finGeo.dispose();
        }
    }

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.44, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.058 * S, 0.032 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.10, snoutProtrude: 0.12, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('chameleon_head', headGeo, matSkin));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.142 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.04, 0.58);
    const irisGeo = new THREE.SphereGeometry(rEye * 0.62, 10, 8);
    irisGeo.scale(1.0, 1.0, 0.45);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.24, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.11, 6, 6);
    const turretGeo = makeLatheProfile([
        [0, 0], [rEye * 1.24, 0], [rEye * 1.18, rEye * 0.45],
        [rEye * 0.96, rEye * 0.72], [rEye * 0.84, rEye * 0.70], [0, rEye * 0.35]
    ], 14);
    turretGeo.rotateX(Math.PI * 0.5);

    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const turretM = makeMesh(`chameleon_eye_turret_${side}`, turretGeo, matCrest);
        snapToSurface(turretM, headMesh, { parent: headPivot, azimuthDeg: sgn * 30, elevationDeg: -2, normalOffset: -rEye * 0.30 });

        const eyeM = makeMesh(`chameleon_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const irisM = makeMesh(`chameleon_iris_${side}`, irisGeo, matIris, false);
        irisM.position.set(0, 0, rEye * 0.28);
        const clA = makeMesh(`chameleon_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.22, rEye * 0.26, rEye * 0.48);
        const clB = makeMesh(`chameleon_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.22, -rEye * 0.20, rEye * 0.48);
        eyeM.add(irisM, clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 30, elevationDeg: -2, normalOffset: rEye * 0.08 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); irisGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose(); turretGeo.dispose();

    const noseGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.22, scaleY: 0.82, scaleZ: 0.80 });
    const noseMesh = makeMesh('chameleon_nose', noseGeo, matStripe, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -12, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.85, scaleZ: 0.78 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const puff = makeMesh(`chameleon_cheek_puff_${side}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 12, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.32, scaleY: 0.70, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`chameleon_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -17, normalOffset: -0.001 * S });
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

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -L.craniumH * 0.24, L.headLen * 0.14], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    const jawGeo = makeRoundedBox(L.craniumW * 0.44, 0.024 * S, L.headLen * 0.42, 0.009 * S, 2, 2.3);
    const jawMesh = makeMesh('chameleon_lower_jaw', jawGeo, matBelly);
    jawMesh.position.set(0, -0.006 * S, L.headLen * 0.15);
    jawPivot.add(jawMesh);
    jawGeo.dispose();

    const tongueGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.85, scaleY: 0.72, scaleZ: 1.35 });
    const tongueMesh = makeMesh('chameleon_tongue_tip', tongueGeo, matTongue, false);
    tongueMesh.position.set(0, 0.003 * S, L.headLen * 0.30);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const browGeo = makeBeveledExtrude(
        [[-0.022 * S, 0], [0.026 * S, 0], [0.012 * S, 0.028 * S], [-0.018 * S, 0.018 * S]],
        0.014 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.007 * S }
    );
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.068 * S, 0.056 * S, -0.008 * S], {
            role: 'crest_flap', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 15], z: [-18, 18] }
        });
        const tiltZ = side === 'l' ? 0.34 : -0.16;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [-0.12, sgn * 0.22, tiltZ], [0, 0, 0], { isPreview: false });
        const browM = makeMesh(`chameleon_brow_crest_${side}`, browGeo, matCrest);
        browM.position.set(0, -0.008 * S, 0);
        earOff.add(browM);
    }
    browGeo.dispose();

    if (L.hasDorsalCrest) {
        const casqueGeo = makeBeveledExtrude([
            [-0.075 * S, -0.018 * S],
            [0.058 * S, -0.014 * S],
            [0.028 * S, 0.052 * S],
            [-0.052 * S, 0.096 * S],
            [-0.088 * S, 0.068 * S]
        ], 0.044 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S });
        const casqueMesh = markNamedPart(makeMesh('chameleon_casque_crest', casqueGeo, matCrest));
        casqueMesh.position.set(0, L.craniumH * 0.36, -0.024 * S);
        headPivot.add(casqueMesh);
        casqueGeo.dispose();

        const studGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        for (const [idx, pt] of [[0, [-0.042 * S, 0.062 * S]], [1, [-0.012 * S, 0.036 * S]]]) {
            const stud = makeMesh(`chameleon_casque_stud_${idx}`, studGeo, matStripe);
            stud.position.set(0, L.craniumH * 0.36 + pt[1], -0.024 * S + pt[0]);
            headPivot.add(stud);
        }
        studGeo.dispose();
    }

    const pawBaseGeo = makeRoundedBox(0.050 * S, 0.026 * S, 0.056 * S, 0.012 * S, 2, 2.25);
    const toePadGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 0.85, scaleY: 0.72, scaleZ: 1.38 });
    const wrapGeo = makeRoundedBox(0.052 * S, 0.022 * S, 0.052 * S, 0.009 * S, 2, 2.2);
    const legPairLens = { f: L.legLen, r: L.legLen };

    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.022 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matSkin, {
                upperLen: pairLegLen * 0.54, lowerLen: pairLegLen * 0.46,
                rTop: 0.032 * S, rJoint: 0.026 * S, rEnd: 0.022 * S, chubbyFlare: 0.20, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.64), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`chameleon_paw_${prefix}${side}`, pawBaseGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.008 * S);
            leg.lowerBone.add(paw);

            const toeIn = makeMesh(`chameleon_toe_in_${prefix}${side}`, toePadGeo, matSkin);
            toeIn.position.set(leg.endLocalPos[0] - sgn * 0.013 * S, leg.endLocalPos[1] - 0.010 * S, leg.endLocalPos[2] + 0.024 * S);
            toeIn.rotation.y = -sgn * 0.26;
            leg.lowerBone.add(toeIn);

            const toeOut = makeMesh(`chameleon_toe_out_${prefix}${side}`, toePadGeo, matSkin);
            toeOut.position.set(leg.endLocalPos[0] + sgn * 0.014 * S, leg.endLocalPos[1] - 0.010 * S, leg.endLocalPos[2] + 0.022 * S);
            toeOut.rotation.y = sgn * 0.28;
            leg.lowerBone.add(toeOut);

            if (L.hasAssassinGear) {
                const wrapM = makeMesh(`assassin_leg_wrap_${prefix}${side}`, wrapGeo, matCloth);
                wrapM.position.set(0, -pairLegLen * 0.20, 0);
                leg.lowerAttachFrame.add(wrapM);
            }
        }
    }
    pawBaseGeo.dispose(); toePadGeo.dispose(); wrapGeo.dispose();

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.012 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 30], y: [-45, 45] }
    }));

    const tailPts = [[0, 0, 0.028 * S], [0, -0.006 * S, -0.026 * S]];
    const tailRadii = [0.032 * S, 0.028 * S];
    const spiralCenterY = 0.056 * S;
    const spiralCenterZ = -0.098 * S;
    const spiralSteps = 16;
    for (let i = 0; i <= spiralSteps; i++) {
        const u = i / spiralSteps;
        const ang = -Math.PI * 0.55 + u * Math.PI * 2.45;
        const rad = (0.072 * (1 - u * 0.72)) * S;
        const px = Math.sin(u * Math.PI) * 0.008 * S;
        const py = spiralCenterY + Math.sin(ang) * rad;
        const pz = spiralCenterZ + Math.cos(ang) * rad;
        tailPts.push([px, py, pz]);
        tailRadii.push((0.025 * (1 - u * 0.68)) * S);
    }
    const tailRes = makeSkinnedTube('chameleon_curled_tail', tailPts, tailRadii, matSkin, {
        boneCount: 4, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 32, radialSeg: 10
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_curl_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-22, 26], y: [-38, 38] }
        });
    }

    if (L.hasAssassinGear) {
        const cowlPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            cowlPts.push([
                Math.sin(a) * 0.088 * S,
                sFront.cy + 0.032 * S - Math.cos(a) * 0.020 * S,
                L.halfL * 0.64 + Math.cos(a) * 0.078 * S
            ]);
        }
        const cowlGeo = makeTaperedTube(cowlPts, 0.017 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(markNamedPart(makeMesh('assassin_scarf_cowl', cowlGeo, matCloth)));
        cowlGeo.dispose();

        const scarfPivot = makeBonePivot('scarf_pivot', bodyPivot, [0.058 * S, sFront.cy + 0.042 * S, L.halfL * 0.36], {
            role: 'cloth_tail', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-20, 35], y: [-35, 35], z: [-20, 20] }
        });
        const scarfPts = [
            [-0.010 * S, 0, 0.018 * S],
            [0.024 * S, 0.008 * S, -0.055 * S],
            [0.048 * S, -0.012 * S, -0.125 * S],
            [0.062 * S, -0.028 * S, -0.175 * S]
        ];
        const scarfRes = makeSkinnedTube('assassin_scarf_tail', scarfPts, [0.020 * S, 0.022 * S, 0.018 * S, 0.010 * S], matCloth, {
            boneCount: 2, bonePrefix: 'scarf', parent: scarfPivot, profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0]
        });
        for (const b of scarfRes.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
                limitsDeg: { x: [-18, 30], y: [-30, 30] }
            });
        }

        const harnessPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const zLoop = -0.01 * S + Math.cos(a) * 0.016 * S;
            const sl = torsoSpec.evalAtZ(zLoop);
            harnessPts.push([
                Math.sin(a) * (sl.rx + 0.006 * S),
                sl.cy + Math.cos(a) * (sl.ry + 0.006 * S),
                zLoop
            ]);
        }
        const harnessGeo = makeTaperedTube(harnessPts, 0.011 * S, 20, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(markNamedPart(makeMesh('assassin_leather_harness', harnessGeo, matLeather)));
        harnessGeo.dispose();

        const buckleGeo = makeRoundedBox(0.024 * S, 0.022 * S, 0.012 * S, 0.004 * S, 2, 2.2);
        const buckleM = makeMesh('assassin_harness_buckle', buckleGeo, matBrass);
        buckleM.position.set(0, sMid.topY + 0.009 * S, 0.006 * S);
        bodyPivot.add(buckleM);
        buckleGeo.dispose();

        const rMedallion = 0.020 * S;
        const medGeo = makeLatheProfile([
            [0, -0.004 * S], [rMedallion, -0.004 * S], [rMedallion, 0.004 * S], [0, 0.004 * S]
        ], 14);
        medGeo.rotateX(Math.PI * 0.5);
        const medMesh = makeMesh('assassin_clan_medallion', medGeo, matBrass);
        medMesh.position.set(0.018 * S, sFront.cy + 0.012 * S, L.halfL * 0.64 + 0.086 * S);
        bodyPivot.add(medMesh);
        medGeo.dispose();

        mountSurfaceDecal('assassin_clan_emblem_decal', medMesh, matClanDecal, [rMedallion * 1.72, rMedallion * 1.72], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0035, conformToSurface: false
        });

        const sfKunai = torsoSpec.evalSurfaceFrameAt(-0.02 * S, Math.PI * 0.48, 0.008 * S);
        const kunaiGroup = new THREE.Group();
        kunaiGroup.name = 'assassin_kunai_assembly';
        kunaiGroup.position.set(sfKunai.pos[0], sfKunai.pos[1], sfKunai.pos[2]);
        kunaiGroup.rotation.set(-0.35, 0.14, -0.18);

        const sheathGeo = makeRoundedBox(0.018 * S, 0.024 * S, 0.095 * S, 0.005 * S, 2, 2.2);
        const sheathM = makeMesh('assassin_kunai_sheath', sheathGeo, matLeather);
        kunaiGroup.add(sheathM);
        sheathGeo.dispose();

        const hiltGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.044 * S, 0.004 * S, 2, 2.2);
        const hiltM = makeMesh('assassin_kunai_hilt', hiltGeo, matMetal);
        hiltM.position.set(0, 0, 0.062 * S);
        kunaiGroup.add(hiltM);
        hiltGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.011 * S, 0.0032 * S, 6, 12);
        ringGeo.rotateY(Math.PI * 0.5);
        const ringM = makeMesh('assassin_kunai_ring', ringGeo, matBrass);
        ringM.position.set(0, 0, 0.092 * S);
        kunaiGroup.add(ringM);
        ringGeo.dispose();
        bodyPivot.add(kunaiGroup);

        const sfVial = torsoSpec.evalSurfaceFrameAt(-0.015 * S, -Math.PI * 0.48, 0.012 * S);
        const vialGroup = new THREE.Group();
        vialGroup.name = 'assassin_venom_vial';
        vialGroup.position.set(sfVial.pos[0], sfVial.pos[1], sfVial.pos[2]);
        vialGroup.rotation.set(0.22, -0.12, 0.18);

        const rVial = 0.015 * S;
        const vialGlassGeo = makeLatheProfile([
            [0, -0.022 * S], [rVial * 0.85, -0.022 * S], [rVial, -0.006 * S],
            [rVial, 0.012 * S], [rVial * 0.55, 0.020 * S], [rVial * 0.55, 0.028 * S], [0, 0.028 * S]
        ], 12);
        const vialGlassM = makeMesh('assassin_vial_glass', vialGlassGeo, matGlass, false);
        vialGlassM.renderOrder = 2;
        vialGroup.add(vialGlassM);
        vialGlassGeo.dispose();

        const vialCoreGeo = makeLatheProfile([
            [0, -0.018 * S], [rVial * 0.72, -0.018 * S], [rVial * 0.82, -0.004 * S],
            [rVial * 0.80, 0.008 * S], [0, 0.008 * S]
        ], 10);
        const vialCoreM = makeMesh('assassin_vial_venom', vialCoreGeo, matVenom, false);
        vialGroup.add(vialCoreM);
        vialCoreGeo.dispose();

        const corkGeo = makeLatheProfile([
            [0, 0.024 * S], [rVial * 0.46, 0.024 * S], [rVial * 0.54, 0.036 * S], [0, 0.036 * S]
        ], 8);
        const corkM = makeMesh('assassin_vial_cork', corkGeo, matLeather);
        vialGroup.add(corkM);
        corkGeo.dispose();
        bodyPivot.add(vialGroup);

        const tailRingGeo = new THREE.TorusGeometry(0.026 * S, 0.0045 * S, 6, 12);
        const tailRingM = makeMesh('assassin_tail_ring', tailRingGeo, matBrass);
        tailRingM.position.set(0, 0, 0);
        tailRes.bones[1].add(tailRingM);
        tailRingGeo.dispose();
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.52, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, L.headLen * 0.36], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddlebag_l', bodyPivot, [sMid.rx + 0.012 * S, sMid.cy, -0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_chameleon_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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