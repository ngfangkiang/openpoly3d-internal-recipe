// Asset: golden_slime | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Kawaii vinyl_chibi royal golden slime companion with translucent honey-gold glaze, tilted crown, and treasure core.

export const meta = {
    id: 'golden_slime',
    name: 'Golden Slime',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs', 'translucent_glaze'],
    sceneTags: ['pet', 'slime', 'golden', 'fantasy', 'rpg', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_gold', options: ['royal_gold', 'honey_amber', 'celestial_platinum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.86, max: 1.16, step: 0.05 },
        crownStyle: { type: 'select', group: 'structure', default: 'royal_crown', options: ['royal_crown', 'gem_tiara', 'bare_slime'] },
        hasTreasureCore: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Golden Slime',
            values: { colorway: 'royal_gold', accentColor: '', plumpness: 1.0, crownStyle: 'royal_crown', hasTreasureCore: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mini Honey Drop',
            values: { colorway: 'honey_amber', accentColor: '', plumpness: 0.88, crownStyle: 'bare_slime', hasTreasureCore: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'King Treasure Slime',
            values: { colorway: 'royal_gold', accentColor: '#FF3B6B', plumpness: 1.15, crownStyle: 'royal_crown', hasTreasureCore: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Starlight Platinum',
            values: { colorway: 'celestial_platinum', accentColor: '#00E5FF', plumpness: 1.0, crownStyle: 'gem_tiara', hasTreasureCore: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Amber Tiara Slime',
            values: { colorway: 'honey_amber', accentColor: '#FF9E2C', plumpness: 1.08, crownStyle: 'gem_tiara', hasTreasureCore: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['slime_treasure_chest', 'golden_coin_pile', 'alchemist_slime_jar', 'royal_velvet_cushion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeLatheProfile, makeSmoothBlob, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, snapToSurface, attachFacialMorphTargets,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_gold', 'honey_amber', 'celestial_platinum'], 'royal_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.86, 1.16, 1.0);
    const crownStyle = pick(options.crownStyle, ['royal_crown', 'gem_tiara', 'bare_slime'], 'royal_crown');
    const hasTreasureCore = options.hasTreasureCore !== undefined ? Boolean(options.hasTreasureCore) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, plumpness, crownStyle, hasTreasureCore, nightMode, scale: S });

    const PALETTES = {
        royal_gold: {
            body: '#F2B83B', belly: '#FFF3C4', glaze: '#FFE169',
            metal: '#E6B84C', velvet: '#C93B4B', gem: '#FF3B6B', bubble: '#FFF9E0'
        },
        honey_amber: {
            body: '#E8922D', belly: '#FFEBC2', glaze: '#FFC857',
            metal: '#D4A24C', velvet: '#3B8C5A', gem: '#FF9E2C', bubble: '#FFF5DB'
        },
        celestial_platinum: {
            body: '#DCE6F2', belly: '#FFFFFF', glaze: '#B8E8FF',
            metal: '#C8D4E3', velvet: '#2F6FD6', gem: '#00E5FF', bubble: '#EEF9FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_gold;
    const gemHex = resolveHex(accentColor, pal.gem);

    const torsoLenVal = 0.255 * plumpness * S;
    const L = strictLayout({
        S,
        plumpness,
        craniumH: 0.205 * S,
        headLen: 0.210 * plumpness * S,
        craniumW: 0.242 * plumpness * S,
        torsoLen: torsoLenVal,
        halfL: torsoLenVal * 0.5,
        chestRx: 0.118 * plumpness * S,
        chestRy: 0.102 * S,
        legLen: 0.088 * S,
        hipY: 0.126 * S,
        frontZ: torsoLenVal * 0.28,
        rearZ: -torsoLenVal * 0.28,
        rPuddle: 0.162 * plumpness * S
    });

    const matBody = makeMat('mat_slime_body', 'organic_skin', {
        color: pal.body, roughness: 0.42, metalness: 0.08,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matBelly = makeMat('mat_slime_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matGlaze = makeMat('mat_slime_glaze', 'glass_clear', {
        color: pal.glaze, roughness: 0.09, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false,
        side: THREE.FrontSide, transparentLayer: 'outer', clearcoat: 0.85, clearcoatRoughness: 0.08
    });
    const matGoldMetal = makeMat('mat_slime_gold_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matVelvet = makeMat('mat_slime_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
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
    const matGem = makeMat('mat_slime_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matBubble = makeMat('mat_slime_bubble', 'glass_clear', {
        color: pal.bubble, roughness: 0.08, metalness: 0.06,
        transparent: true, opacity: 0.52, depthWrite: false,
        side: THREE.FrontSide, transparentLayer: 'inner'
    });

    const matCoinDecal = makeCanvasDecal('mat_slime_coin_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F2C14E';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#9C6B1E';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.37, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF3B0';
        ctx.beginPath();
        const cx = w * 0.5;
        const cy = h * 0.52;
        ctx.moveTo(cx - w * 0.18, cy + h * 0.14);
        ctx.lineTo(cx - w * 0.22, cy - h * 0.12);
        ctx.lineTo(cx - w * 0.08, cy - h * 0.02);
        ctx.lineTo(cx, cy - h * 0.18);
        ctx.lineTo(cx + w * 0.08, cy - h * 0.02);
        ctx.lineTo(cx + w * 0.22, cy - h * 0.12);
        ctx.lineTo(cx + w * 0.18, cy + h * 0.14);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_slime_body) matByName.mat_slime_body.color.set(p.body);
        if (matByName.mat_slime_belly) matByName.mat_slime_belly.color.set(p.belly);
        if (matByName.mat_slime_glaze) matByName.mat_slime_glaze.color.set(p.glaze);
        if (matByName.mat_slime_gold_metal) matByName.mat_slime_gold_metal.color.set(p.metal);
        if (matByName.mat_slime_velvet) matByName.mat_slime_velvet.color.set(p.velvet);
        if (matByName.mat_slime_bubble) matByName.mat_slime_bubble.color.set(p.bubble);
        if (matByName.mat_slime_gem) {
            matByName.mat_slime_gem.color.set(g);
            setDayEmissive(matByName.mat_slime_gem, g, 0.22);
            setNightEmissive(matByName.mat_slime_gem, g, 1.45);
        }
    });

    // 1. Unified Bone Root & Plump Slime Loaf Torso
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-30, 30], z: [-16, 16] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.98, 1.0, 0.012 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.14
    });
    const torsoMesh = markNamedPart(makeMesh('slime_torso_core', torsoSpec.makeTorsoGeo(), matBody));
    bodyPivot.add(torsoMesh);

    const torsoGlazeGeo = torsoSpec.makeTorsoGeo();
    torsoGlazeGeo.scale(1.07, 1.07, 1.06);
    const torsoGlaze = makeMesh('slime_outer_gel_body', torsoGlazeGeo, matGlaze, false);
    torsoGlaze.userData.aoOccluder = false;
    bodyPivot.add(torsoGlaze);
    torsoGlazeGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.torsoLen * 0.60, 0.008 * S, 1 / (sMid.rx * 1.06), 0, { oval: 0.88 });
    const bellyPatch = makeMesh('slime_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.003 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    // Sculpted Melted Slime Puddle Skirt & Organic Drip Lobes
    const skirtProfile = [
        [0, -0.006 * S],
        [L.rPuddle * 0.96, -0.006 * S],
        [L.rPuddle, 0.008 * S],
        [L.rPuddle * 0.90, 0.028 * S],
        [L.rPuddle * 0.68, 0.044 * S],
        [0, 0.046 * S]
    ];
    const skirtGeo = makeLatheProfile(skirtProfile, 22, [1.0, 1.0, 1.08]);
    const skirtMesh = markNamedPart(makeMesh('slime_puddle_skirt', skirtGeo, matBody));
    skirtMesh.position.set(0, sMid.botY + 0.004 * S, -0.005 * S);
    bodyPivot.add(skirtMesh);
    skirtGeo.dispose();

    const lobeAngles = [0.22, 1.18, 2.28, 3.35, 4.48, 5.42];
    const lobeGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.25, scaleY: 0.55, scaleZ: 1.15, seed: 17 });
    for (let i = 0; i < lobeAngles.length; i++) {
        const ang = lobeAngles[i];
        const rOrbit = L.rPuddle * (0.78 + (i % 2) * 0.09);
        const lobe = makeMesh(`slime_puddle_lobe_${i + 1}`, lobeGeo, i % 2 === 0 ? matBody : matGlaze, i % 2 === 0);
        lobe.position.set(Math.sin(ang) * rOrbit, sMid.botY + 0.012 * S, Math.cos(ang) * rOrbit * 1.06);
        lobe.rotation.y = ang + (rand() - 0.5) * 0.2;
        if (i % 2 !== 0) lobe.userData.aoOccluder = false;
        bodyPivot.add(lobe);
    }
    lobeGeo.dispose();

    // Dorsal Glossy Gel Ridges (Back-3/4 & Top-Down Detail)
    const ridgeGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.9, scaleY: 0.62, scaleZ: 1.55, seed: 31 });
    for (let i = 0; i < 2; i++) {
        const zR = -L.halfL * (0.28 + i * 0.30);
        const sR = torsoSpec.evalAtZ(zR);
        const ridge = makeMesh(`slime_dorsal_crest_${i + 1}`, ridgeGeo, matGlaze, false);
        ridge.userData.aoOccluder = false;
        ridge.position.set((i === 0 ? 0.016 : -0.014) * S, sR.topY - 0.004 * S, zR);
        ridge.rotation.set(-0.18, (i === 0 ? 0.14 : -0.18), 0);
        bodyPivot.add(ridge);
    }
    ridgeGeo.dispose();

    // 2. Expressive Upper Slime Dome (Head) & Kawaii Facial Golden Triangle
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.65);
    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.34, L.halfL * 0.24], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 22], y: [-30, 30], z: [-18, 18] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.052 * S, 0.012 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-40, 40], z: [-22, 22] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true,
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        cheekFullness: 0.12,
        snoutProtrude: 0.05,
        faceFlatten: 0.08
    });
    const headMesh = markNamedPart(makeMesh('slime_head_core', headGeo, matBody));
    headPivot.add(headMesh);
    headGeo.dispose();

    const headGlazeGeo = makeCreatureHeadLoft({
        stylizedPet: true,
        headLen: L.headLen * 1.07,
        craniumW: L.craniumW * 1.07,
        craniumH: L.craniumH * 1.07,
        cheekFullness: 0.12,
        snoutProtrude: 0.05,
        faceFlatten: 0.08
    });
    const headGlaze = makeMesh('slime_head_gel_dome', headGlazeGeo, matGlaze, false);
    headGlaze.userData.aoOccluder = false;
    headPivot.add(headGlaze);
    headGlazeGeo.dispose();

    // Eyes with Dual Catchlights (Snapped to Head Surface)
    const rEye = 0.145 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.08, 0.50);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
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
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 27, elevationDeg: -2, normalOffset: -rEye * 0.16 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    // Button Nose, :3 Muzzle Puffs & Soft Coral Blush
    const noseGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.72 });
    const noseMesh = makeMesh('slime_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.002 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.86, scaleZ: 0.74 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`slime_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.005 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.70, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`slime_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 39, elevationDeg: -18, normalOffset: 0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH,
        isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    // Wiggling Asymmetric Slime-Droplet Ear Tufts
    const dropEarProfile = [
        [0, 0],
        [0.022 * S, 0.008 * S],
        [0.025 * S, 0.028 * S],
        [0.016 * S, 0.056 * S],
        [0.006 * S, 0.078 * S],
        [0, 0.086 * S]
    ];
    const dropEarGeo = makeLatheProfile(dropEarProfile, 12, [1.0, 1.0, 0.78]);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.074 * S, 0.064 * S, -0.008 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-22, 22], z: [-28, 28] }
        });
        const tiltZ = side === 'l' ? 0.42 : -0.22;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [-0.10, 0, tiltZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`slime_droplet_ear_${side}`, dropEarGeo, matBody);
        earMesh.position.set(0, -0.014 * S, 0);
        earOff.add(earMesh);
    }
    dropEarGeo.dispose();

    // 3. Structure Knob: Royal Crown / Gem Tiara / Bare Teardrop Tip
    const crownPivot = markNamedPart(makeBonePivot('crown_pivot', headPivot, [0, L.craniumH * 0.46, 0.004 * S], {
        role: 'accessory_bob', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 12], z: [-15, 15] }
    }));

    if (crownStyle === 'royal_crown') {
        const crownOff = makeOffsetGroup(crownPivot, 'crown_tilt_offset', { rot: [0.06, 0.14, 0.18], pos: [0.010 * S, -0.010 * S, 0.004 * S] });
        const rCrown = 0.054 * S;
        const bandProfile = [
            [0, 0],
            [rCrown * 0.96, 0],
            [rCrown * 1.02, 0.010 * S],
            [rCrown * 1.04, 0.024 * S],
            [rCrown * 0.96, 0.032 * S],
            [0, 0.032 * S]
        ];
        const bandGeo = makeLatheProfile(bandProfile, 18);
        crownOff.add(markNamedPart(makeMesh('slime_crown_band', bandGeo, matGoldMetal)));
        bandGeo.dispose();

        const velvetGeo = makeSmoothBlob(rCrown * 0.84, { wSeg: 12, hSeg: 8, amp: 0.02, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.0 });
        const velvetDome = makeMesh('slime_crown_velvet', velvetGeo, matVelvet);
        velvetDome.position.set(0, 0.032 * S, 0);
        crownOff.add(velvetDome);
        velvetGeo.dispose();

        const prongGeo = makeBeveledExtrude([
            [-0.015 * S, 0], [0.015 * S, 0], [0.010 * S, 0.034 * S], [0, 0.052 * S], [-0.010 * S, 0.034 * S]
        ], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S });
        const rPearl = 0.009 * S;
        const pearlGeo = new THREE.SphereGeometry(rPearl, 8, 6);
        const rawGemGeo = new THREE.OctahedronGeometry(0.011 * S, 0);
        const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(rawGemGeo), 0.14);

        for (let i = 0; i < 5; i++) {
            const ang = (i / 5) * Math.PI * 2;
            const prong = makeMesh(`slime_crown_prong_${i + 1}`, prongGeo, matGoldMetal);
            prong.position.set(Math.sin(ang) * (rCrown * 0.96), 0.024 * S, Math.cos(ang) * (rCrown * 0.96));
            prong.rotation.y = ang;
            prong.rotation.x = -0.14;
            crownOff.add(prong);

            const pearl = makeMesh(`slime_crown_pearl_${i + 1}`, pearlGeo, matGoldMetal);
            pearl.position.set(Math.sin(ang) * (rCrown * 1.04), 0.075 * S, Math.cos(ang) * (rCrown * 1.04));
            crownOff.add(pearl);

            if (i === 0 || i === 1 || i === 4) {
                const gem = makeMesh(`slime_crown_gem_${i + 1}`, crownGemGeo, matGem, false);
                gem.position.set(Math.sin(ang) * (rCrown * 1.05), 0.016 * S, Math.cos(ang) * (rCrown * 1.05));
                gem.rotation.y = ang;
                crownOff.add(gem);
            }
        }
        prongGeo.dispose();
        pearlGeo.dispose();
        crownGemGeo.dispose();
    } else if (crownStyle === 'gem_tiara') {
        const tiaraOff = makeOffsetGroup(crownPivot, 'tiara_tilt_offset', { rot: [0.12, 0, 0.10], pos: [0.006 * S, -0.010 * S, 0.026 * S] });
        const arcPts = [
            [-0.056 * S, 0.002 * S, -0.022 * S],
            [-0.036 * S, 0.022 * S, 0.008 * S],
            [0, 0.044 * S, 0.020 * S],
            [0.036 * S, 0.022 * S, 0.008 * S],
            [0.056 * S, 0.002 * S, -0.022 * S]
        ];
        const tiaraGeo = makeTaperedTube(arcPts, [0.006 * S, 0.009 * S, 0.012 * S, 0.009 * S, 0.006 * S], 14, 8, { profile: 'd_trim' });
        tiaraOff.add(markNamedPart(makeMesh('slime_tiara_arch', tiaraGeo, matGoldMetal)));
        tiaraGeo.dispose();

        const rawTiaraGem = new THREE.OctahedronGeometry(0.016 * S, 0);
        const tiaraGemGeo = bakeConvexEdgeHighlight(makeFaceted(rawTiaraGem), 0.14);
        const centerGem = makeMesh('slime_tiara_gem_center', tiaraGemGeo, matGem, false);
        centerGem.position.set(0, 0.044 * S, 0.026 * S);
        tiaraOff.add(centerGem);
        tiaraGemGeo.dispose();

        const sideGemGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
        for (const sgn of [-1, 1]) {
            const sg = makeMesh(`slime_tiara_gem_${sgn > 0 ? 'l' : 'r'}`, sideGemGeo, matGem, false);
            sg.position.set(sgn * 0.034 * S, 0.024 * S, 0.014 * S);
            tiaraOff.add(sg);
        }
        sideGemGeo.dispose();
    } else {
        // Bare Slime Classic Teardrop Tip Swirl
        const tipOff = makeOffsetGroup(crownPivot, 'bare_tip_offset', { rot: [-0.14, 0, 0.16], pos: [0.004 * S, -0.014 * S, -0.004 * S] });
        const tipProfile = [
            [0, 0],
            [0.038 * S, 0.006 * S],
            [0.028 * S, 0.028 * S],
            [0.014 * S, 0.050 * S],
            [0.004 * S, 0.068 * S],
            [0, 0.074 * S]
        ];
        const tipGeo = makeLatheProfile(tipProfile, 14);
        tipOff.add(markNamedPart(makeMesh('slime_bare_droplet_tip', tipGeo, matBody)));
        tipGeo.dispose();
    }

    // 4. Structure Knob: Suspended Treasure Core (Coins, Gems, Bubbles & Emblem)
    if (hasTreasureCore) {
        const rawHeartGeo = new THREE.OctahedronGeometry(0.032 * S, 0);
        const heartGeo = bakeConvexEdgeHighlight(makeFaceted(rawHeartGeo), 0.12);
        const heartMesh = markNamedPart(makeMesh('slime_treasure_heart', heartGeo, matGem, false));
        heartMesh.position.set(0, sMid.cy + 0.010 * S, -0.008 * S);
        heartMesh.rotation.set(0.25, 0.40, 0.15);
        bodyPivot.add(heartMesh);
        heartGeo.dispose();

        const rCoin = 0.026 * S;
        const coinProfile = [
            [0, -0.004 * S],
            [rCoin, -0.004 * S],
            [rCoin * 1.03, 0],
            [rCoin, 0.004 * S],
            [0, 0.004 * S]
        ];
        const coinGeo = makeLatheProfile(coinProfile, 14);
        const coinPlacements = [
            { name: 'slime_coin_flank_l', pos: [L.chestRx * 0.90, sMid.cy + 0.012 * S, 0.012 * S], rot: [0.25, 0.42, 1.28], hasDecal: true },
            { name: 'slime_coin_flank_r', pos: [-L.chestRx * 0.86, sMid.cy - 0.012 * S, -0.028 * S], rot: [-0.30, -0.52, 1.36], hasDecal: false },
            { name: 'slime_coin_back', pos: [0.024 * S, sMid.cy + 0.018 * S, -L.halfL * 0.78], rot: [1.32, 0.22, 0.18], hasDecal: false }
        ];
        for (const cp of coinPlacements) {
            const coin = makeMesh(cp.name, coinGeo, matGoldMetal);
            coin.position.set(cp.pos[0], cp.pos[1], cp.pos[2]);
            coin.rotation.set(cp.rot[0], cp.rot[1], cp.rot[2]);
            bodyPivot.add(coin);
            if (cp.hasDecal) {
                mountSurfaceDecal('slime_coin_emblem', coin, matCoinDecal, [rCoin * 1.65, rCoin * 1.65], {
                    face: '+y', shape: 'circle', surfaceOffset: 0.003 * S
                });
            }
        }
        coinGeo.dispose();

        const rBubble = 0.012 * S;
        const bubbleGeo = new THREE.SphereGeometry(rBubble, 8, 6);
        const bubbleCoords = [
            [0.056 * S, sMid.cy + 0.052 * S, 0.036 * S, 1.0],
            [-0.062 * S, sMid.cy + 0.036 * S, 0.044 * S, 0.78],
            [-0.042 * S, sMid.cy + 0.062 * S, -0.056 * S, 0.92],
            [0.046 * S, sMid.cy + 0.024 * S, -0.062 * S, 0.68]
        ];
        for (let i = 0; i < bubbleCoords.length; i++) {
            const [bx, by, bz, bSc] = bubbleCoords[i];
            const bub = makeMesh(`slime_bubble_${i + 1}`, bubbleGeo, matBubble, false);
            bub.userData.aoOccluder = false;
            bub.position.set(bx, by, bz);
            bub.scale.setScalar(bSc);
            bodyPivot.add(bub);
        }
        bubbleGeo.dispose();

        // Subtle Floating Golden Sparkle Droplets (VFX-marked allowFloat)
        const sparkGeo = new THREE.OctahedronGeometry(0.008 * S, 0);
        const sparkCoords = [
            [0.125 * S, 0.135 * S, 0.020 * S],
            [-0.118 * S, 0.105 * S, -0.032 * S]
        ];
        for (let i = 0; i < sparkCoords.length; i++) {
            const sp = makeMesh(`slime_sparkle_${i + 1}`, sparkGeo, matGem, false);
            sp.userData.allowFloat = true;
            sp.position.set(sparkCoords[i][0], sparkCoords[i][1], sparkCoords[i][2]);
            sp.rotation.set(0.4 * i, 0.6, 0.3);
            headPivot.add(sp);
        }
        sparkGeo.dispose();
    }

    // 5. Four Plump Gelatinous Slime-Paw Nubs (Quadruped Rig Contract, Planted Flat on y = 0)
    const pawGeo = makeRoundedBox(0.054 * S, 0.028 * S, 0.060 * S, 0.013 * S, 2, 2.3);
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.36;
        const pairLegLen = Math.max(0.048 * S, L.hipY + originY - 0.020 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matBody, {
                upperLen: pairLegLen * 0.55,
                lowerLen: pairLegLen * 0.45,
                rTop: 0.032 * S,
                rJoint: 0.027 * S,
                rEnd: 0.024 * S,
                chubbyFlare: 0.22,
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.58), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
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

    // 6. Skinned Bouncy Slime-Wisp Tail
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);
    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.024 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailRes = makeSkinnedTube(
        'slime_tail',
        [[0, 0, 0], [0, 0.046 * S, -0.052 * S], [0.008 * S, 0.098 * S, -0.026 * S]],
        [0.030 * S, 0.034 * S, 0.018 * S],
        matBody,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }
    const tailTipGeo = makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.92, scaleY: 1.15, scaleZ: 0.92 });
    const tailTip = makeMesh('slime_tail_droplet', tailTipGeo, matGlaze, false);
    tailTip.userData.aoOccluder = false;
    tailTip.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1], tailRes.tipLocalPos[2]);
    tailRes.tipBone.add(tailTip);
    tailTipGeo.dispose();

    // 7. Standard Sockets & Colliders
    addSocket('head_top', headPivot, [0, L.craniumH * 0.52, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.034 * S, L.headLen * 0.50], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('rider_seat', bodyPivot, [0, sMid.topY + 0.01 * S, -0.01 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(animGroup, { name: 'col_slime_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headPivot, { name: 'col_slime_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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