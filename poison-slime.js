// Asset: poison_slime | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Vinyl chibi toxic gelatinous companion with translucent ooze bubbles, glowing core, and trapped dungeon loot.
// Unified hybrid skeleton (body_pivot -> 4 pseudopod limbs + skinned ooze tail + head_pivot facial morphs).

export const meta = {
    id: 'poison_slime',
    name: 'Poison Slime',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['slime', 'poison', 'toxic', 'monster', 'pet', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'venom_emerald', options: ['venom_emerald', 'amethyst_ooze', 'acid_citrine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.23, max: 0.30, step: 0.02 },
        crownStyle: { type: 'select', group: 'structure', default: 'spore_shrooms', options: ['spore_shrooms', 'bubble_cluster', 'crystal_horns'] },
        hasTrappedLoot: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Venom Slime', values: { colorway: 'venom_emerald', accentColor: '', bodyLength: 0.26, crownStyle: 'spore_shrooms', hasTrappedLoot: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Droplet', values: { colorway: 'acid_citrine', accentColor: '', bodyLength: 0.23, crownStyle: 'bubble_cluster', hasTrappedLoot: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'King Ooze', values: { colorway: 'amethyst_ooze', accentColor: '', bodyLength: 0.30, crownStyle: 'crystal_horns', hasTrappedLoot: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bioluminescent Ooze', values: { colorway: 'venom_emerald', accentColor: '#00E5FF', bodyLength: 0.27, crownStyle: 'bubble_cluster', hasTrappedLoot: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crystal Slime', values: { colorway: 'amethyst_ooze', accentColor: '#FF3B6B', bodyLength: 0.28, crownStyle: 'crystal_horns', hasTrappedLoot: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['toxic_mushroom_cluster', 'alchemist_potion_vial', 'dungeon_ooze_grate', 'crystal_slime_king'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeSkinnedLimb, makeSkinnedTube, makeLatheProfile, makeSmoothBlob,
        makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['venom_emerald', 'amethyst_ooze', 'acid_citrine'], 'venom_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.30, 0.26);
    const crownStyle = pick(options.crownStyle, ['spore_shrooms', 'bubble_cluster', 'crystal_horns'], 'spore_shrooms');
    const hasTrappedLoot = options.hasTrappedLoot !== undefined ? Boolean(options.hasTrappedLoot) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, crownStyle, hasTrappedLoot, nightMode, scale: S });

    const PALETTES = {
        venom_emerald: { body: '#45B854', belly: '#A8F07A', bubble: '#7CE86B', cap: '#6A3A8E', glow: '#B8FF2C', blush: '#FF5C93' },
        amethyst_ooze: { body: '#7C42B8', belly: '#C79BF2', bubble: '#A86CF0', cap: '#2E7D5B', glow: '#FF3B6B', blush: '#FF8A80' },
        acid_citrine: { body: '#8EC63F', belly: '#E5F87A', bubble: '#C3F250', cap: '#8A3B6E', glow: '#00E5FF', blush: '#FF708D' }
    };
    const pal = PALETTES[colorway] || PALETTES.venom_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.205 * S,
        headLen: 0.21 * S,
        craniumW: 0.24 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.118 * S,
        chestRy: 0.088 * S,
        legLen: 0.088 * S,
        hipY: 0.125 * S,
        frontZ: bodyLength * 0.28 * S,
        rearZ: -bodyLength * 0.28 * S,
        rEye: 0.028 * S
    });

    const matSlime = makeMat('mat_slime_body', 'organic_skin', {
        color: pal.body, roughness: 0.34, metalness: 0.04,
        clearcoat: 0.65, clearcoatRoughness: 0.14,
        aoShadowTint: 'plum_vinyl', airbrushGradient: 0.09
    });
    const matBelly = makeMat('mat_slime_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.38, metalness: 0.02,
        clearcoat: 0.55, clearcoatRoughness: 0.16,
        aoShadowTint: 'plum_vinyl', airbrushGradient: 0.06
    });
    const matBubble = makeMat('mat_slime_bubble', 'glass_clear', {
        color: pal.bubble, roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.56, depthWrite: false,
        clearcoat: 0.90, clearcoatRoughness: 0.06
    });
    const matCap = makeMat('mat_slime_cap', 'secondary_trim', {
        color: pal.cap, roughness: 0.58, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matCore = makeMat('mat_slime_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matEye = makeMat('mat_slime_eye', 'glass_clear', { color: '#1A1826', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_slime_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_slime_blush', 'organic_skin', { color: pal.blush, roughness: 0.46, metalness: 0.0 });
    const matBone = makeMat('mat_slime_bone', 'stone_mineral', { color: '#EFE6D5', roughness: 0.86, metalness: 0.02, microKind: 'horn_bone' });
    const matCork = makeMat('mat_slime_cork', 'wood_natural', { color: '#9C6B3F', roughness: 0.78, metalness: 0.02, microKind: 'cork' });
    const matBrass = makeMat('mat_slime_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.85 });
    const matVial = makeMat('mat_slime_vial', 'glass_clear', { color: '#8FD3F4', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.48, depthWrite: false });

    const matSealDecal = makeCanvasDecal('mat_slime_seal', (ctx, w, h) => {
        ctx.fillStyle = '#3B1E4A';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.fillStyle = '#B8FF2C';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.20);
        ctx.quadraticCurveTo(w * 0.72, h * 0.56, w * 0.5, h * 0.78);
        ctx.quadraticCurveTo(w * 0.28, h * 0.56, w * 0.5, h * 0.20);
        ctx.fill();
        ctx.fillStyle = '#3B1E4A';
        ctx.font = `bold ${Math.round(w * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('X', w * 0.5, h * 0.56, w * 0.42);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.venom_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_slime_body) matByName.mat_slime_body.color.set(p.body);
        if (matByName.mat_slime_belly) matByName.mat_slime_belly.color.set(p.belly);
        if (matByName.mat_slime_bubble) matByName.mat_slime_bubble.color.set(p.bubble);
        if (matByName.mat_slime_cap) matByName.mat_slime_cap.color.set(p.cap);
        if (matByName.mat_slime_blush) matByName.mat_slime_blush.color.set(p.blush);
        if (matByName.mat_slime_core) {
            matByName.mat_slime_core.color.set(g);
            setDayEmissive(matByName.mat_slime_core, g, 0.42);
            setNightEmissive(matByName.mat_slime_core, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.98, 1.0, 0.012 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.14
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('slime_torso', torsoGeo, matSlime)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const skirtGeo = makeLatheProfile([
        [0, 0],
        [L.chestRx * 1.24, 0],
        [L.chestRx * 1.28, 0.018 * S],
        [L.chestRx * 1.12, 0.044 * S],
        [L.chestRx * 0.86, 0.064 * S],
        [0, 0.068 * S]
    ], 18, [1.0, 1.0, L.torsoLen / (L.chestRx * 1.85)]);
    const skirtMesh = markNamedPart(makeMesh('slime_puddle_skirt', skirtGeo, matSlime));
    skirtMesh.position.set(0, sMid.botY - 0.008 * S, 0);
    bodyPivot.add(skirtMesh);
    skirtGeo.dispose();

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.42, L.torsoLen * 0.66, 0.008 * S, 1 / (sMid.rx * 1.04), 0, { oval: 0.88 });
    const bellyPatch = makeMesh('slime_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.004 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.42);
    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.34, L.halfL * 0.24], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 22], y: [-30, 30], z: [-18, 18] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.052 * S, 0.016 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-40, 40], z: [-22, 22] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.14, snoutProtrude: 0.04, faceFlatten: 0.12, crownTaper: 0.22
    });
    const headMesh = markNamedPart(makeMesh('slime_head', headGeo, matSlime));
    headPivot.add(headMesh);
    headGeo.dispose();

    const coreRaw = new THREE.OctahedronGeometry(0.036 * S, 0);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(coreRaw), 0.16);
    const coreMesh = markNamedPart(makeMesh('slime_core_glow', coreGeo, matCore, false));
    coreMesh.position.set(0, 0.018 * S, -0.012 * S);
    coreMesh.rotation.set(0.35, 0.52, 0.18);
    headPivot.add(coreMesh);
    coreGeo.dispose();

    const rEye = L.rEye;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.95, 1.08, 0.50);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.28, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const browGeo = makeRoundedBox(0.038 * S, 0.011 * S, 0.012 * S, 0.005 * S, 2, 2.2);
    const eyeMeshes = {};
    const browMeshes = {};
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

        const browM = makeMesh(`slime_brow_${side}`, browGeo, matCap, false);
        snapToSurface(browM, headMesh, { parent: headPivot, azimuthDeg: sgn * 25, elevationDeg: 13, normalOffset: -0.002 * S, rollDeg: -sgn * 14 });
        browMeshes[side] = browM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose(); browGeo.dispose();

    const puffGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.25, scaleY: 0.82, scaleZ: 0.72 });
    const fangGeo = makeLatheProfile([[0, 0], [0.0055 * S, 0], [0.0025 * S, 0.011 * S], [0, 0.014 * S]], 8);
    const mouthMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const puff = makeMesh(`slime_mouth_${tag}`, puffGeo, matBelly, false);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 10, elevationDeg: -19, normalOffset: -0.005 * S });
        mouthMeshes.push(puff);

        const fang = makeMesh(`slime_fang_${tag}`, fangGeo, matBone, false);
        fang.rotation.x = Math.PI;
        snapToSurface(fang, headMesh, { parent: headPivot, azimuthDeg: sgn * 13, elevationDeg: -24, normalOffset: 0.001 * S });
        mouthMeshes.push(fang);
    }
    puffGeo.dispose(); fangGeo.dispose();

    const tongueGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.65 });
    const tongueMesh = makeMesh('slime_tongue', tongueGeo, matBlush, false);
    snapToSurface(tongueMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -26, normalOffset: -0.002 * S });
    tongueGeo.dispose();

    const blushGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.70, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`slime_blush_${side}`, blushGeo, matBlush, false);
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
            { mesh: browMeshes.l, partRole: 'brow_l' },
            { mesh: browMeshes.r, partRole: 'brow_r' },
            { mesh: tongueMesh, partRole: 'tongue' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    const crownConfigs = [
        { side: 'l', pos: [0.056 * S, 0.082 * S, -0.008 * S], tiltZ: 0.24, scaleMul: 1.05 },
        { side: 'r', pos: [-0.048 * S, 0.076 * S, -0.018 * S], tiltZ: -0.14, scaleMul: 0.82 }
    ];
    for (const cfg of crownConfigs) {
        const earPivot = makeBonePivot(`ear_${cfg.side}_pivot`, headPivot, cfg.pos, {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: [-25, 25] }
        });
        const earOff = makeBoneOffset(earPivot, `ear_${cfg.side}_off`, [0.06, 0, cfg.tiltZ], [0, 0, 0], { isPreview: false });
        const sc = cfg.scaleMul * S;
        if (crownStyle === 'spore_shrooms') {
            const stemGeo = makeLatheProfile([
                [0, -0.018 * sc], [0.014 * sc, -0.018 * sc], [0.012 * sc, 0.015 * sc],
                [0.009 * sc, 0.042 * sc], [0, 0.046 * sc]
            ], 10);
            const capGeo = makeLatheProfile([
                [0, 0.032 * sc], [0.034 * sc, 0.036 * sc], [0.038 * sc, 0.048 * sc],
                [0.026 * sc, 0.066 * sc], [0, 0.072 * sc]
            ], 14);
            earOff.add(makeMesh(`slime_shroom_stem_${cfg.side}`, stemGeo, matBelly));
            earOff.add(makeMesh(`slime_shroom_cap_${cfg.side}`, capGeo, matCap));
            stemGeo.dispose(); capGeo.dispose();

            const spotGeo = new THREE.SphereGeometry(0.0065 * sc, 8, 6);
            for (let i = 0; i < 3; i++) {
                const ang = (i / 3) * Math.PI * 2 + (cfg.side === 'l' ? 0.3 : 1.1);
                const spot = makeMesh(`slime_shroom_spot_${cfg.side}_${i}`, spotGeo, matCore, false);
                spot.position.set(Math.cos(ang) * 0.022 * sc, 0.056 * sc, Math.sin(ang) * 0.022 * sc);
                earOff.add(spot);
            }
            spotGeo.dispose();
        } else if (crownStyle === 'crystal_horns') {
            const hornRaw = makeLatheProfile([
                [0, -0.018 * sc], [0.020 * sc, -0.012 * sc], [0.016 * sc, 0.026 * sc],
                [0.008 * sc, 0.068 * sc], [0, 0.088 * sc]
            ], 6);
            const hornGeo = bakeConvexEdgeHighlight(makeFaceted(hornRaw), 0.14);
            earOff.add(makeMesh(`slime_crystal_horn_${cfg.side}`, hornGeo, matCore, false));
            hornGeo.dispose();

            const collarGeo = makeLatheProfile([
                [0, -0.016 * sc], [0.026 * sc, -0.012 * sc], [0.022 * sc, 0.010 * sc], [0, 0.014 * sc]
            ], 10);
            earOff.add(makeMesh(`slime_crystal_base_${cfg.side}`, collarGeo, matCap));
            collarGeo.dispose();
        } else {
            const bigBubGeo = makeSmoothBlob(0.032 * sc, { wSeg: 12, hSeg: 10, amp: 0.03, seed: cfg.side === 'l' ? 11 : 23 });
            const smallBubGeo = new THREE.SphereGeometry(0.018 * sc, 10, 8);
            const bigBub = makeMesh(`slime_crown_bub_a_${cfg.side}`, bigBubGeo, matBubble, false);
            bigBub.position.set(0, 0.022 * sc, 0);
            const smallBub = makeMesh(`slime_crown_bub_b_${cfg.side}`, smallBubGeo, matCore, false);
            smallBub.position.set(0.018 * sc * (cfg.side === 'l' ? 1 : -1), 0.044 * sc, -0.008 * sc);
            earOff.add(bigBub, smallBub);
            bigBubGeo.dispose(); smallBubGeo.dispose();
        }
    }

    const bubbleSpecs = [
        [0.088, 0.034, 0.045, 0.022, true],
        [-0.094, 0.042, 0.028, 0.019, false],
        [0.072, 0.056, -0.068, 0.025, true],
        [-0.078, 0.048, -0.072, 0.021, false],
        [0.016, 0.076, -0.088, 0.024, true],
        [-0.028, 0.032, -0.105, 0.018, false],
        [0.106, -0.004, -0.022, 0.017, false],
        [-0.102, -0.006, 0.056, 0.016, true]
    ];
    for (const [idx, [bx, by, bz, rBub, isGloss]] of bubbleSpecs.entries()) {
        const bGeo = makeSmoothBlob(rBub * S, { wSeg: 10, hSeg: 8, amp: 0.03, seed: 30 + idx });
        const bMesh = makeMesh(`slime_bubble_${idx}`, bGeo, isGloss ? matBubble : matBelly, !isGloss);
        bMesh.position.set(bx * S, by * S, bz * S);
        bodyPivot.add(bMesh);
        bGeo.dispose();
    }

    const dripGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.25, scaleY: 0.52, scaleZ: 1.35 });
    const dripAngles = [0.35, 1.95, 3.65, 5.15];
    for (const [idx, ang] of dripAngles.entries()) {
        const dMesh = makeMesh(`slime_drip_${idx}`, dripGeo, matSlime);
        dMesh.position.set(Math.sin(ang) * L.chestRx * 1.12, sMid.botY + 0.002 * S, Math.cos(ang) * L.halfL * 1.04);
        dMesh.rotation.y = ang + (rand() - 0.5) * 0.25;
        bodyPivot.add(dMesh);
    }
    dripGeo.dispose();

    if (hasTrappedLoot) {
        const boneShaftGeo = makeLatheProfile([
            [0, -0.034 * S], [0.008 * S, -0.032 * S], [0.006 * S, 0],
            [0.008 * S, 0.032 * S], [0, 0.034 * S]
        ], 10);
        const condyleGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
        const boneGroup = new THREE.Group();
        boneGroup.name = 'slime_trapped_bone_grp';
        boneGroup.position.set(-0.072 * S, 0.028 * S, -0.048 * S);
        boneGroup.rotation.set(0.42, -0.35, 0.68);
        boneGroup.add(makeMesh('slime_trapped_bone_shaft', boneShaftGeo, matBone));
        for (const [i, [cy, cx]] of [[-0.032, -0.006], [-0.032, 0.006], [0.032, -0.006], [0.032, 0.006]].entries()) {
            const cond = makeMesh(`slime_trapped_bone_end_${i}`, condyleGeo, matBone);
            cond.position.set(cx * S, cy * S, 0);
            boneGroup.add(cond);
        }
        bodyPivot.add(boneGroup);
        boneShaftGeo.dispose(); condyleGeo.dispose();

        const vialGroup = new THREE.Group();
        vialGroup.name = 'slime_trapped_vial_grp';
        vialGroup.position.set(0.078 * S, 0.036 * S, 0.036 * S);
        vialGroup.rotation.set(0.28, 0.45, -0.58);
        const vialGeo = makeLatheProfile([
            [0, -0.022 * S], [0.020 * S, -0.020 * S], [0.022 * S, 0.002 * S],
            [0.011 * S, 0.018 * S], [0.013 * S, 0.026 * S], [0, 0.026 * S]
        ], 12);
        vialGroup.add(makeMesh('slime_trapped_vial', vialGeo, matVial, false));
        vialGeo.dispose();

        const ringGeo = makeLatheProfile([
            [0, 0.014 * S], [0.015 * S, 0.015 * S], [0.015 * S, 0.022 * S], [0, 0.023 * S]
        ], 12);
        vialGroup.add(makeMesh('slime_trapped_vial_ring', ringGeo, matBrass));
        ringGeo.dispose();

        const corkGeo = makeLatheProfile([
            [0, 0.022 * S], [0.010 * S, 0.022 * S], [0.0125 * S, 0.038 * S], [0, 0.038 * S]
        ], 12);
        const corkMesh = makeMesh('slime_trapped_cork', corkGeo, matCork);
        vialGroup.add(corkMesh);
        corkGeo.dispose();

        mountSurfaceDecal('slime_cork_seal', corkMesh, matSealDecal, [0.020 * S, 0.020 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: vialGroup
        });
        bodyPivot.add(vialGroup);
    }

    const padGeo = makeRoundedBox(0.056 * S, 0.028 * S, 0.062 * S, 0.013 * S, 2, 2.35);
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.022 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matSlime, {
                upperLen: pairLegLen * 0.54, lowerLen: pairLegLen * 0.46,
                rTop: 0.032 * S, rJoint: 0.028 * S, rEnd: 0.025 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.56), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            const pad = makeMesh(`slime_pad_${prefix}${side}`, padGeo, matBelly);
            pad.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.006 * S, leg.endLocalPos[2] + 0.008 * S);
            leg.lowerBone.add(pad);
        }
    }
    padGeo.dispose();

    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);
    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.018 * S, -L.halfL * 0.82], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailRes = makeSkinnedTube(
        'slime_tail',
        [[0, 0, 0], [0, 0.042 * S, -0.056 * S], [0.012 * S, 0.098 * S, -0.038 * S]],
        [0.030 * S, 0.022 * S, 0.014 * S],
        matSlime,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }
    const tailDropGeo = makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.0, scaleY: 1.18, scaleZ: 1.0 });
    const tailDrop = makeMesh('slime_tail_drop', tailDropGeo, matBubble, false);
    tailDrop.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1], tailRes.tipLocalPos[2]);
    tailRes.tipBone.add(tailDrop);
    tailDropGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.036 * S, L.headLen * 0.50], [0, 0, 0], { accepts: ['vfx_breath'] });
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