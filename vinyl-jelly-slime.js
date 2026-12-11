// Asset: vinyl_jelly_slime | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Kawaii designer-vinyl RPG slime companion with translucent jelly droplets,
// melting pseudopod lobes, synced facial morphs, and swappable crown/sprout/crystal headgear.

export const meta = {
    id: 'vinyl_jelly_slime',
    name: 'Vinyl Jelly Slime',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['slime', 'pet', 'fantasy', 'rpg', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aqua_mint', options: ['aqua_mint', 'berry_rose', 'amber_honey', 'shadow_grape'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.86, max: 1.16, step: 0.02 },
        crownStyle: { type: 'select', group: 'structure', default: 'king_crown', options: ['king_crown', 'leaf_sprout', 'crystal_horn', 'none'] },
        hasRibbonBow: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'King Aqua Slime', values: { colorway: 'aqua_mint', accentColor: '', bodyPlumpness: 1.0, crownStyle: 'king_crown', hasRibbonBow: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sprout Baby Slime', values: { colorway: 'aqua_mint', accentColor: '', bodyPlumpness: 0.88, crownStyle: 'leaf_sprout', hasRibbonBow: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Honey Blob', values: { colorway: 'amber_honey', accentColor: '', bodyPlumpness: 1.16, crownStyle: 'king_crown', hasRibbonBow: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Arcane Crystal Slime', values: { colorway: 'shadow_grape', accentColor: '#00E5FF', bodyPlumpness: 1.02, crownStyle: 'crystal_horn', hasRibbonBow: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Berry Jelly', values: { colorway: 'berry_rose', accentColor: '#FF9E2C', bodyPlumpness: 1.06, crownStyle: 'none', hasRibbonBow: false, nightMode: false, scale: 0.98 } }
    },
    relatedAssets: ['golden_mochi_shiba', 'alchemist_potion_flask', 'dungeon_treasure_chest', 'glowing_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch, makeConformedSaddlePad,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeLatheProfile, makeSmoothBlob, makeRoundedBox, makeFaceted,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aqua_mint', 'berry_rose', 'amber_honey', 'shadow_grape'], 'aqua_mint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyPlumpness = clamp(options.bodyPlumpness, 0.86, 1.16, 1.0);
    const crownStyle = pick(options.crownStyle, ['king_crown', 'leaf_sprout', 'crystal_horn', 'none'], 'king_crown');
    const hasRibbonBow = options.hasRibbonBow !== undefined ? Boolean(options.hasRibbonBow) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyPlumpness, crownStyle, hasRibbonBow, nightMode, scale: S });

    const PALETTES = {
        aqua_mint: { body: '#3EC9C4', belly: '#B8F4EE', drop: '#7DF2EC', ribbon: '#C93B4B', brass: '#E2B44B', glow: '#00E5FF' },
        berry_rose: { body: '#E86898', belly: '#FFD6E6', drop: '#FFA3C7', ribbon: '#2F6FD6', brass: '#E6B856', glow: '#FF3B6B' },
        amber_honey: { body: '#F0A43B', belly: '#FFF0C2', drop: '#FFD074', ribbon: '#3B8C5A', brass: '#D4A24C', glow: '#FF9E2C' },
        shadow_grape: { body: '#6B52B8', belly: '#D6C8FF', drop: '#A88CFF', ribbon: '#C93B4B', brass: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.aqua_mint;
    const glowHex = resolveHex(accentColor, pal.glow);

    const torsoBaseLen = 0.25 * bodyPlumpness;
    const L = strictLayout({
        S,
        bodyPlumpness,
        craniumH: 0.215 * S,
        headLen: 0.215 * S,
        craniumW: 0.245 * bodyPlumpness * S,
        torsoLen: torsoBaseLen * S,
        halfL: torsoBaseLen * 0.5 * S,
        chestRx: 0.118 * bodyPlumpness * S,
        chestRy: 0.082 * S,
        legLen: 0.088 * S,
        hipY: 0.112 * S,
        frontZ: torsoBaseLen * 0.28 * S,
        rearZ: -torsoBaseLen * 0.28 * S
    });

    const matSlime = makeMat('mat_slime_body', 'organic_skin', {
        color: pal.body, roughness: 0.38, metalness: 0.04,
        clearcoat: 0.55, clearcoatRoughness: 0.14,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.09
    });
    const matBelly = makeMat('mat_slime_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.44, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matJellyDrop = makeMat('mat_slime_drop', 'glass_clear', {
        color: pal.drop, roughness: 0.08, metalness: 0.08,
        transparent: true, opacity: 0.62, depthWrite: false
    });
    const matEye = makeMat('mat_slime_eye', 'glass_clear', {
        color: '#1A1D24', roughness: 0.07, metalness: 0.10
    });
    const matCatchlight = makeMat('mat_slime_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_slime_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matCloth = makeMat('mat_slime_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_slime_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.85
    });
    const matLeaf = makeMat('mat_slime_leaf', 'organic_skin', {
        color: '#56A846', roughness: 0.72, metalness: 0.02, aoShadowTint: 'warm_peach'
    });
    const matGemCore = makeMat('mat_slime_gem', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.22,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aqua_mint;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_slime_body) matByName.mat_slime_body.color.set(p.body);
        if (matByName.mat_slime_belly) matByName.mat_slime_belly.color.set(p.belly);
        if (matByName.mat_slime_drop) matByName.mat_slime_drop.color.set(p.drop);
        if (matByName.mat_slime_ribbon) matByName.mat_slime_ribbon.color.set(p.ribbon);
        if (matByName.mat_slime_brass) matByName.mat_slime_brass.color.set(p.brass);
        if (matByName.mat_slime_gem) {
            matByName.mat_slime_gem.color.set(g);
            setDayEmissive(matByName.mat_slime_gem, g, 0.18);
            setNightEmissive(matByName.mat_slime_gem, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.98, 1.0, 0.010 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.10
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('slime_base_torso', torsoGeo, matSlime)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.42, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.88 });
    const bellyPatch = makeMesh('slime_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const sheenGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.72, L.halfL * 0.55, {
        spanAngleDeg: 92, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('slime_dorsal_sheen', sheenGeo, matBelly));
    sheenGeo.dispose();

    const skirtGeo = makeLatheProfile([
        [0, -0.022 * S],
        [L.chestRx * 1.12, -0.020 * S],
        [L.chestRx * 1.16, -0.006 * S],
        [L.chestRx * 0.96, 0.016 * S],
        [0, 0.022 * S]
    ], 18, [1.0, 1.0, L.halfL / Math.max(0.01, L.chestRx) * 0.96]);
    const skirtMesh = makeMesh('slime_puddle_skirt', skirtGeo, matBelly);
    skirtMesh.position.set(0, sMid.botY + 0.012 * S, 0);
    bodyPivot.add(skirtMesh);
    skirtGeo.dispose();

    const rimDropGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.18 });
    const rimAngles = [0.42, 1.38, 2.52, -2.42, -1.32, -0.46];
    for (const [idx, ang] of rimAngles.entries()) {
        const sc = 0.82 + (idx % 3) * 0.16;
        const dropM = makeMesh(`slime_rim_drop_${idx + 1}`, rimDropGeo, idx % 2 === 0 ? matJellyDrop : matSlime);
        dropM.position.set(
            Math.sin(ang) * L.chestRx * 1.04,
            sMid.botY + 0.008 * S,
            Math.cos(ang) * L.halfL * 0.94
        );
        dropM.scale.set(sc, sc, sc);
        dropM.rotation.y = ang;
        bodyPivot.add(dropM);
    }
    rimDropGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.32);
    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.34, L.halfL * 0.14], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 22], y: [-32, 32], z: [-16, 16] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.048 * S, 0.012 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-40, 40], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true,
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        cheekFullness: 0.12,
        snoutProtrude: 0.06,
        faceFlatten: 0.10,
        crownTaper: 0.18
    });
    const headMesh = markNamedPart(makeMesh('slime_head_dome', headGeo, matSlime));
    headPivot.add(headMesh);
    headGeo.dispose();

    const peakGeo = makeLatheProfile([
        [0, 0],
        [0.056 * S, 0.002 * S],
        [0.042 * S, 0.022 * S],
        [0.020 * S, 0.042 * S],
        [0.006 * S, 0.052 * S],
        [0, 0.055 * S]
    ], 14);
    const peakMesh = makeMesh('slime_top_peak', peakGeo, matSlime);
    peakMesh.position.set(0, L.craniumH * 0.38, -0.008 * S);
    peakMesh.rotation.x = -0.10;
    headPivot.add(peakMesh);
    peakGeo.dispose();

    const rEye = 0.142 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.08, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`slime_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`slime_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`slime_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -4, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.65 });
    const noseMesh = makeMesh('slime_nose_dot', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.0008 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.85, scaleZ: 0.72 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`slime_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 10, elevationDeg: -20, normalOffset: -0.005 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.70, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`slime_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -18, normalOffset: -0.001 * S });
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

    const bubbleGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
    const bubblePlacements = [
        { az: 52, el: 28, sc: 1.08 },
        { az: -58, el: 18, sc: 0.86 },
        { az: 142, el: 24, sc: 1.15 },
        { az: -135, el: 10, sc: 0.92 },
        { az: 175, el: 42, sc: 0.78 }
    ];
    for (const [idx, bp] of bubblePlacements.entries()) {
        const bub = makeMesh(`slime_bubble_${idx + 1}`, bubbleGeo, matJellyDrop, false);
        bub.userData.aoOccluder = false;
        bub.scale.set(bp.sc, bp.sc * 0.88, bp.sc * 0.72);
        snapToSurface(bub, headMesh, { parent: headPivot, azimuthDeg: bp.az, elevationDeg: bp.el, normalOffset: -0.005 * S });
    }
    bubbleGeo.dispose();

    const earDropGeo = makeLatheProfile([
        [0, -0.014 * S],
        [0.022 * S, -0.008 * S],
        [0.025 * S, 0.010 * S],
        [0.019 * S, 0.032 * S],
        [0.011 * S, 0.048 * S],
        [0, 0.054 * S]
    ], 12);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.076 * bodyPlumpness * S, 0.064 * S, -0.006 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-22, 22], z: [-28, 28] }
        });
        const tiltZ = side === 'l' ? 0.56 : -0.34;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [-0.08, 0, tiltZ], [0, 0, 0], { isPreview: false });
        const earM = makeMesh(`slime_ear_drop_${side}`, earDropGeo, matJellyDrop);
        earM.position.set(0, -0.004 * S, 0);
        earOff.add(earM);
    }
    earDropGeo.dispose();

    if (crownStyle === 'king_crown') {
        const crownHost = makeBoneOffset(headPivot, 'slime_crown_off', [0.06, 0.14, -0.12], [0.012 * S, L.craniumH * 0.48, 0.006 * S], { isPreview: false });
        const rCrown = 0.044 * S;
        const bandGeo = makeLatheProfile([
            [0, 0],
            [rCrown * 0.94, 0.002 * S],
            [rCrown * 1.02, 0.012 * S],
            [rCrown * 1.06, 0.024 * S],
            [rCrown * 0.92, 0.028 * S],
            [0, 0.026 * S]
        ], 16);
        crownHost.add(makeMesh('slime_crown_band', bandGeo, matBrass));
        bandGeo.dispose();

        const cushionGeo = makeSmoothBlob(rCrown * 0.78, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0 });
        const cushion = makeMesh('slime_crown_cushion', cushionGeo, matCloth);
        cushion.position.set(0, 0.024 * S, 0);
        crownHost.add(cushion);
        cushionGeo.dispose();

        const prongGeo = makeBeveledExtrude([[-0.011 * S, 0], [0.011 * S, 0], [0, 0.026 * S]], 0.008 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S });
        const tipBeadGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        for (let i = 0; i < 5; i++) {
            const ang = (i / 5) * Math.PI * 2;
            const px = Math.sin(ang) * rCrown * 0.96;
            const pz = Math.cos(ang) * rCrown * 0.96;
            const prong = makeMesh(`slime_crown_prong_${i + 1}`, prongGeo, matBrass);
            prong.position.set(px, 0.020 * S, pz);
            prong.rotation.y = ang;
            prong.rotation.x = 0.14;
            crownHost.add(prong);
            const bead = makeMesh(`slime_crown_bead_${i + 1}`, tipBeadGeo, matBrass);
            bead.position.set(px * 1.06, 0.046 * S, pz * 1.06);
            crownHost.add(bead);
        }
        prongGeo.dispose();
        tipBeadGeo.dispose();

        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0));
        const gemM = makeMesh('slime_crown_gem', gemGeo, matGemCore, false);
        gemM.position.set(0, 0.016 * S, rCrown * 1.04);
        gemM.scale.set(0.85, 1.15, 0.65);
        crownHost.add(gemM);
        gemGeo.dispose();
    } else if (crownStyle === 'leaf_sprout') {
        const sproutHost = makeBoneOffset(headPivot, 'slime_sprout_off', [0.04, 0.18, -0.08], [0, L.craniumH * 0.46, 0], { isPreview: false });
        const stemGeo = makeTaperedTube([[0, -0.012 * S, 0], [0.004 * S, 0.026 * S, 0.002 * S], [0.012 * S, 0.056 * S, 0.006 * S]], [0.008 * S, 0.006 * S, 0.004 * S], 10, 8);
        sproutHost.add(makeMesh('slime_sprout_stem', stemGeo, matLeaf));
        stemGeo.dispose();

        const leafGeo = makeBeveledExtrude([
            [0, 0], [0.018 * S, 0.016 * S], [0.014 * S, 0.044 * S], [0, 0.062 * S], [-0.014 * S, 0.044 * S], [-0.018 * S, 0.016 * S]
        ], 0.007 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.006 * S });
        const leafL = makeMesh('slime_sprout_leaf_l', leafGeo, matLeaf);
        leafL.position.set(0.010 * S, 0.050 * S, 0.004 * S);
        leafL.rotation.set(0.35, 0.25, -0.78);
        const leafR = makeMesh('slime_sprout_leaf_r', leafGeo, matLeaf);
        leafR.position.set(0.010 * S, 0.048 * S, 0.004 * S);
        leafR.rotation.set(0.28, -0.22, 0.68);
        leafR.scale.set(0.82, 0.82, 0.82);
        sproutHost.add(leafL, leafR);
        leafGeo.dispose();

        const dewGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
        const dew = makeMesh('slime_sprout_dew', dewGeo, matGemCore, false);
        dew.position.set(0.036 * S, 0.068 * S, 0.016 * S);
        sproutHost.add(dew);
        dewGeo.dispose();
    } else if (crownStyle === 'crystal_horn') {
        const hornHost = makeBoneOffset(headPivot, 'slime_crystal_off', [0.08, 0, -0.10], [0.008 * S, L.craniumH * 0.44, 0.012 * S], { isPreview: false });
        const baseGeo = makeLatheProfile([[0, -0.010 * S], [0.036 * S, -0.006 * S], [0.032 * S, 0.008 * S], [0, 0.012 * S]], 12);
        hornHost.add(makeMesh('slime_crystal_base', baseGeo, matBrass));
        baseGeo.dispose();

        const mainCryGeo = makeFaceted(makeLatheProfile([[0, 0], [0.022 * S, 0.006 * S], [0.016 * S, 0.056 * S], [0, 0.082 * S]], 6));
        hornHost.add(makeMesh('slime_crystal_main', mainCryGeo, matGemCore, false));
        mainCryGeo.dispose();

        const sideCryGeo = makeFaceted(makeLatheProfile([[0, 0], [0.014 * S, 0.004 * S], [0.010 * S, 0.036 * S], [0, 0.052 * S]], 6));
        for (const [idx, sgn] of [1, -1].entries()) {
            const sh = makeMesh(`slime_crystal_shard_${sgn > 0 ? 'l' : 'r'}`, sideCryGeo, matGemCore, false);
            sh.position.set(sgn * 0.016 * S, 0.002 * S, -0.006 * S);
            sh.rotation.set(-0.18 + idx * 0.12, 0, -sgn * 0.46);
            hornHost.add(sh);
        }
        sideCryGeo.dispose();
    }

    if (hasRibbonBow) {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * L.chestRx * 0.88,
                sMid.cy + L.chestRy * 0.46 - Math.cos(a) * 0.014 * S,
                L.halfL * 0.14 + Math.cos(a) * L.halfL * 0.78
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.012 * S, 18, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('slime_collar_band', collarGeo, matCloth));
        collarGeo.dispose();

        const bowHost = makeBoneOffset(bodyPivot, 'slime_bow_off', [0.18, 0.34, 0.08], [0.042 * S, sMid.cy + L.chestRy * 0.36, L.halfL * 0.88], { isPreview: false });
        const wingGeo = makeBeveledExtrude([[0, 0], [0.026 * S, 0.015 * S], [0.030 * S, -0.014 * S], [0, -0.006 * S]], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S });
        const bowL = makeMesh('slime_bow_l', wingGeo, matCloth);
        bowL.position.set(0.004 * S, 0, 0);
        const bowR = makeMesh('slime_bow_r', wingGeo, matCloth);
        bowR.position.set(-0.004 * S, 0, 0);
        bowR.rotation.y = Math.PI;
        wingGeo.dispose();

        const knotGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.014 * S, 0.005 * S, 2, 2.25);
        const knot = makeMesh('slime_bow_knot', knotGeo, matBrass);
        knotGeo.dispose();

        const charmGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
        const charm = makeMesh('slime_charm_gem', charmGeo, matGemCore, false);
        charm.position.set(0, -0.018 * S, 0.004 * S);
        charmGeo.dispose();

        bowHost.add(bowL, bowR, knot, charm);
    }

    const pawGeo = makeRoundedBox(0.056 * S, 0.026 * S, 0.062 * S, 0.012 * S, 2, 2.35);
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.32;
        const pairLegLen = Math.max(0.048 * S, L.hipY + originY - 0.020 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matSlime, {
                upperLen: pairLegLen * 0.54, lowerLen: pairLegLen * 0.46,
                rTop: 0.032 * S, rJoint: 0.028 * S, rEnd: 0.025 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.64), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            const paw = makeMesh(`slime_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.006 * S, leg.endLocalPos[2] + 0.008 * S);
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose();

    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);
    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.014 * S, -L.halfL * 0.82], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-22, 30], y: [-40, 40] }
    });
    const tailRes = makeSkinnedTube(
        'slime_tail',
        [[0, 0, 0.020 * S], [0, 0.022 * S, -0.048 * S], [0, 0.056 * S, -0.072 * S]],
        [0.030 * S, 0.026 * S, 0.016 * S],
        matSlime,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-22, 28], y: [-38, 38] } });
    }
    const tailTipGeo = makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.0, scaleY: 1.05, scaleZ: 1.15 });
    const tailTip = makeMesh('slime_tail_tip_drop', tailTipGeo, matJellyDrop);
    tailTip.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1], tailRes.tipLocalPos[2]);
    tailRes.tipBone.add(tailTip);
    tailTipGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.52, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.032 * S, L.headLen * 0.50], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_slime_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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