// Asset: ice_slime | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Translucent Ice Slime with Faceted Cryo Crystals & Synced Facial Morphs
export const meta = {
    id: 'ice_slime',
    name: 'Crystal Ice Slime',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs', 'elemental_core'],
    sceneTags: ['slime', 'ice', 'frost', 'cryo', 'pet', 'monster', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_cyan', options: ['glacier_cyan', 'aurora_violet', 'mint_permafrost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.03 },
        hasIceCrown: { type: 'boolean', group: 'structure', default: true },
        crystalTier: { type: 'select', group: 'structure', default: 'spiky', options: ['minimal', 'spiky', 'glacial'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacier Slime', values: { colorway: 'glacier_cyan', accentColor: '', plumpness: 1.0, hasIceCrown: true, crystalTier: 'spiky', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Frost Droplet', values: { colorway: 'glacier_cyan', accentColor: '', plumpness: 0.88, hasIceCrown: false, crystalTier: 'minimal', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Permafrost King', values: { colorway: 'mint_permafrost', accentColor: '', plumpness: 1.15, hasIceCrown: true, crystalTier: 'glacial', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Aurora Glow', values: { colorway: 'aurora_violet', accentColor: '#00E5FF', plumpness: 1.03, hasIceCrown: true, crystalTier: 'spiky', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Spire Slime', values: { colorway: 'aurora_violet', accentColor: '#FF3B6B', plumpness: 0.94, hasIceCrown: false, crystalTier: 'glacial', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['frost_crystal_staff', 'arctic_igloo_hut', 'frozen_pond_tile', 'snowy_pine_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeSkinnedLimb, makeSkinnedTube, makeTaperedTube, makeLatheProfile,
        makeSmoothBlob, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_cyan', 'aurora_violet', 'mint_permafrost'], 'glacier_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.85, 1.18, 1.0);
    const hasIceCrown = options.hasIceCrown !== undefined ? Boolean(options.hasIceCrown) : true;
    const crystalTier = pick(options.crystalTier, ['minimal', 'spiky', 'glacial'], 'spiky');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, plumpness, hasIceCrown, crystalTier, nightMode, scale: S });

    const PALETTES = {
        glacier_cyan: { gel: '#7AD7F0', core: '#DDF6FF', belly: '#F4FBFF', crystal: '#2F6FD6', metal: '#B8C4D0', snow: '#EEF5FB', glow: '#00E5FF' },
        aurora_violet: { gel: '#9EA6F8', core: '#ECE8FF', belly: '#F8F6FF', crystal: '#6448D6', metal: '#C4C0D8', snow: '#EEF5FB', glow: '#FF3B6B' },
        mint_permafrost: { gel: '#6EE6D0', core: '#E0FFF7', belly: '#F2FFFC', crystal: '#1F8A8C', metal: '#B4CEC8', snow: '#EEF5FB', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plumpness,
        craniumH: 0.215 * S,
        headLen: 0.235 * S * plumpness,
        craniumW: 0.265 * S * plumpness,
        torsoLen: 0.255 * S * plumpness,
        halfL: 0.1275 * S * plumpness,
        chestRx: 0.125 * S * plumpness,
        chestRy: 0.095 * S,
        legLen: 0.088 * S,
        hipY: 0.125 * S,
        frontZ: 0.072 * S * plumpness,
        rearZ: -0.072 * S * plumpness,
        hasIceCrown
    });

    const matCore = makeMat('mat_slime_core', 'organic_skin', {
        color: pal.core, roughness: 0.44, metalness: 0.04,
        aoShadowTint: 'plum_vinyl', airbrushGradient: 0.08
    });
    const matBelly = makeMat('mat_slime_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02,
        aoShadowTint: 'plum_vinyl', airbrushGradient: 0.06
    });
    const matGel = makeMat('mat_slime_gel', 'glass_clear', {
        color: pal.gel, roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.58, depthWrite: false,
        side: THREE.FrontSide, transparentLayer: 'outer',
        clearcoat: 0.65, clearcoatRoughness: 0.10
    });
    const matCrystal = makeMat('mat_ice_crystal', 'secondary_trim', {
        color: pal.crystal, roughness: 0.15, metalness: 0.20,
        clearcoat: 0.55, clearcoatRoughness: 0.12
    });
    const matSnow = makeMat('mat_frost_snow', 'stone_mineral', {
        color: pal.snow, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matMetal = makeMat('mat_frost_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.82
    });
    const matEye = makeMat('mat_slime_eye', 'glass_clear', {
        color: '#152238', roughness: 0.07, metalness: 0.10
    });
    const matCatchlight = makeMat('mat_slime_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_slime_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.48, metalness: 0.0
    });
    const matGlow = makeMat('mat_cryo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.22,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSnowflakeDecal = makeCanvasDecal('mat_slime_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#18385C';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#9CEBFF';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.05;
        ctx.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            const dx = Math.cos(a);
            const dy = Math.sin(a);
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + dx * rad * 0.72, cy + dy * rad * 0.72);
            ctx.stroke();
            const bx = cx + dx * rad * 0.44;
            const by = cy + dy * rad * 0.44;
            for (const sgn of [-1, 1]) {
                const ba = a + sgn * 0.65;
                ctx.beginPath();
                ctx.moveTo(bx, by);
                ctx.lineTo(bx + Math.cos(ba) * rad * 0.22, by + Math.sin(ba) * rad * 0.22);
                ctx.stroke();
            }
        }
    }, {
        size: 256, clipCircle: true, transparent: true, roughness: 0.22, metalness: 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_slime_core) matByName.mat_slime_core.color.set(p.core);
        if (matByName.mat_slime_belly) matByName.mat_slime_belly.color.set(p.belly);
        if (matByName.mat_slime_gel) matByName.mat_slime_gel.color.set(p.gel);
        if (matByName.mat_ice_crystal) matByName.mat_ice_crystal.color.set(p.crystal);
        if (matByName.mat_frost_metal) matByName.mat_frost_metal.color.set(p.metal);
        if (matByName.mat_cryo_glow) {
            matByName.mat_cryo_glow.color.set(g);
            setDayEmissive(matByName.mat_cryo_glow, g, 0.22);
            setNightEmissive(matByName.mat_cryo_glow, g, 1.45);
        }
        if (matByName.mat_slime_rune_decal) {
            setDayEmissive(matByName.mat_slime_rune_decal, g, 0.18);
            setNightEmissive(matByName.mat_slime_rune_decal, g, 1.15);
        }
    });

    function makeCrystalSpireGeo(rBase, height) {
        const raw = makeLatheProfile([
            [0, 0],
            [rBase * 0.72, 0],
            [rBase, height * 0.24],
            [rBase * 0.84, height * 0.68],
            [0, height]
        ], 6);
        const faceted = makeFaceted(raw);
        return bakeConvexEdgeHighlight(faceted, 0.22);
    }

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-28, 28], z: [-16, 16] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.98, 1.0, 0.010 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.12
    });
    const bodyCoreGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 });
    bodyPivot.add(markNamedPart(makeMesh('slime_body_base', bodyCoreGeo, matCore)));
    bodyCoreGeo.dispose();

    const mantleSpec = createCreatureTorsoSpec(L.torsoLen * 1.08, L.chestRx * 1.09, L.chestRy * 1.08, 0.98, 1.0, 0.010 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.10
    });
    const mantleGeo = mantleSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 });
    const mantleMesh = markNamedPart(makeMesh('slime_outer_mantle', mantleGeo, matGel, false));
    mantleMesh.userData.aoOccluder = false;
    bodyPivot.add(mantleMesh);
    mantleGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.06), 0, { oval: 0.88 });
    const bellyPatch = makeMesh('slime_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.003 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const puddleAngles = [0.65, 2.35, -0.72, -2.42];
    for (let i = 0; i < puddleAngles.length; i++) {
        const ang = puddleAngles[i];
        const rPuddle = (0.032 + (i % 2) * 0.008) * S;
        const puddleGeo = makeSmoothBlob(rPuddle, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.35, scaleY: 0.42, scaleZ: 1.20, seed: 11 + i });
        const puddle = makeMesh(`slime_frost_puddle_${i + 1}`, puddleGeo, matSnow);
        puddle.position.set(
            Math.sin(ang) * L.chestRx * 0.92,
            sMid.botY + 0.012 * S,
            Math.cos(ang) * L.halfL * 0.82
        );
        puddle.rotation.y = ang + (rand() - 0.5) * 0.2;
        bodyPivot.add(puddle);
        puddleGeo.dispose();
    }

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.25);
    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.36, 0.014 * S], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 18], y: [-30, 30], z: [-16, 16] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.048 * S, 0.012 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 22], y: [-38, 38], z: [-20, 20] }
    }));

    const headCoreGeo = makeCreatureHeadLoft({
        stylizedPet: true,
        headLen: L.headLen * 0.91,
        craniumW: L.craniumW * 0.91,
        craniumH: L.craniumH * 0.91,
        cheekFullness: 0.12,
        snoutProtrude: 0.04,
        faceFlatten: 0.10
    });
    const headCoreMesh = markNamedPart(makeMesh('slime_head_core', headCoreGeo, matCore));
    headPivot.add(headCoreMesh);
    headCoreGeo.dispose();

    const headGelGeo = makeCreatureHeadLoft({
        stylizedPet: true,
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        cheekFullness: 0.12,
        snoutProtrude: 0.05,
        faceFlatten: 0.11
    });
    const headGelMesh = markNamedPart(makeMesh('slime_head_gel', headGelGeo, matGel, false));
    headGelMesh.userData.aoOccluder = false;
    headPivot.add(headGelMesh);
    headGelGeo.dispose();

    const corePivot = markNamedPart(makeBonePivot('core_pivot', headPivot, [0, L.craniumH * 0.05, -0.008 * S], {
        role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.007 * S, bobHz: 0.85 }
    }));
    const heartRaw = makeLatheProfile([
        [0, -0.048 * S],
        [0.036 * S, 0],
        [0, 0.052 * S]
    ], 6);
    const heartGeo = bakeConvexEdgeHighlight(makeFaceted(heartRaw), 0.25);
    const heartMesh = markNamedPart(makeMesh('slime_heart_crystal', heartGeo, matGlow, false));
    corePivot.add(heartMesh);
    heartGeo.dispose();

    const bubbleOffsets = [
        [0.065, 0.035, 0.025, 0.015],
        [-0.068, 0.018, 0.015, 0.012],
        [0.048, -0.015, -0.055, 0.014],
        [-0.052, 0.048, -0.045, 0.011],
        [0.012, 0.062, -0.058, 0.013]
    ];
    for (let i = 0; i < bubbleOffsets.length; i++) {
        const [bx, by, bz, rBubble] = bubbleOffsets[i];
        const bGeo = new THREE.SphereGeometry(rBubble * S, 8, 6);
        const bMesh = makeMesh(`slime_bubble_${i + 1}`, bGeo, matBelly, false);
        bMesh.position.set(bx * S * plumpness, by * S, bz * S * plumpness);
        headPivot.add(bMesh);
        bGeo.dispose();
    }

    const rEye = 0.14 * L.craniumH;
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
        clB.position.set(rEye * 0.24, -rEye * 0.20, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headGelMesh, { parent: headPivot, azimuthDeg: sgn * 27, elevationDeg: -2, normalOffset: -rEye * 0.16 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.2, scaleY: 0.85, scaleZ: 0.72 });
    const noseMesh = makeMesh('slime_nose', noseGeo, matCrystal, false);
    snapToSurface(noseMesh, headGelMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.82, scaleZ: 0.68 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`slime_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly, false);
        snapToSurface(puff, headGelMesh, { parent: headPivot, azimuthDeg: sgn * 10, elevationDeg: -20, normalOffset: -0.005 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.70, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`slime_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headGelMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -16, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    attachFacialMorphTargets(headGelMesh, {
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

    const earCrystalL = makeCrystalSpireGeo(0.028 * S, 0.118 * S);
    const earCrystalR = makeCrystalSpireGeo(0.022 * S, 0.088 * S);
    const earSubGeo = makeCrystalSpireGeo(0.016 * S, 0.068 * S);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.072 * S * plumpness, L.craniumH * 0.34, -0.005 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-15, 15], z: [-18, 18] }
        });
        const tiltZ = side === 'l' ? 0.34 : -0.20;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [-0.14, 0, tiltZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`slime_ear_${side}`, side === 'l' ? earCrystalL : earCrystalR, matCrystal);
        earMesh.position.set(0, -0.018 * S, 0);
        earOff.add(earMesh);
        if (side === 'l') {
            const subSpire = makeMesh('slime_ear_sub_l', earSubGeo, matGlow, false);
            subSpire.position.set(0.020 * S, -0.014 * S, -0.012 * S);
            subSpire.rotation.set(-0.22, 0.25, 0.32);
            earOff.add(subSpire);
        }
    }
    earCrystalL.dispose();
    earCrystalR.dispose();
    earSubGeo.dispose();

    const dorsalSpecs = crystalTier === 'glacial'
        ? [
            [0.0, 0.44, -0.042, 0.026, 0.115, -0.35, 0.0, 0.06, matCrystal],
            [-0.042, 0.36, -0.056, 0.020, 0.086, -0.48, -0.20, -0.26, matCrystal],
            [0.048, 0.33, -0.062, 0.021, 0.090, -0.52, 0.22, 0.28, matCrystal],
            [0.0, 0.22, -0.095, 0.019, 0.082, -0.88, 0.0, -0.05, matGlow],
            [-0.064, 0.16, -0.072, 0.017, 0.068, -0.74, -0.30, -0.42, matCrystal],
            [0.066, 0.15, -0.070, 0.017, 0.070, -0.76, 0.32, 0.40, matCrystal]
        ]
        : crystalTier === 'spiky'
            ? [
                [0.0, 0.43, -0.045, 0.024, 0.102, -0.38, 0.0, 0.08, matCrystal],
                [-0.044, 0.32, -0.064, 0.018, 0.076, -0.56, -0.18, -0.28, matCrystal],
                [0.046, 0.30, -0.068, 0.019, 0.080, -0.58, 0.20, 0.26, matCrystal],
                [0.0, 0.19, -0.096, 0.016, 0.068, -0.92, 0.0, 0.0, matGlow]
            ]
            : [
                [0.0, 0.42, -0.045, 0.020, 0.078, -0.36, 0.0, 0.06, matCrystal],
                [0.032, 0.28, -0.072, 0.015, 0.058, -0.62, 0.18, 0.24, matGlow]
            ];

    for (let i = 0; i < dorsalSpecs.length; i++) {
        const [dx, dyRatio, dz, rC, hC, rx, ry, rz, mC] = dorsalSpecs[i];
        const cGeo = makeCrystalSpireGeo(rC * S, hC * S);
        const cMesh = makeMesh(`slime_dorsal_crystal_${i + 1}`, cGeo, mC);
        cMesh.position.set(dx * S * plumpness, L.craniumH * dyRatio, dz * S * plumpness);
        cMesh.rotation.set(rx, ry, rz);
        headPivot.add(cMesh);
        cGeo.dispose();
    }

    if (hasIceCrown) {
        const crownPts = [];
        const crownRx = 0.074 * S * plumpness;
        const crownRz = 0.068 * S * plumpness;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            crownPts.push([Math.sin(a) * crownRx, L.craniumH * 0.43, Math.cos(a) * crownRz - 0.004 * S]);
        }
        const crownBandGeo = makeTaperedTube(crownPts, 0.011 * S, 18, 8, { closed: true, profile: 'strap' });
        headPivot.add(markNamedPart(makeMesh('slime_crown_band', crownBandGeo, matMetal)));
        crownBandGeo.dispose();

        const crownSpikes = [
            [0.0, 0.0, 0.066, 0.016, 0.074, 0.14, 0, 0, matGlow],
            [0.048, -0.004, 0.046, 0.013, 0.056, 0.10, 0, -0.18, matCrystal],
            [-0.048, -0.004, 0.046, 0.013, 0.056, 0.10, 0, 0.18, matCrystal]
        ];
        for (let i = 0; i < crownSpikes.length; i++) {
            const [cx, cyOff, cz, rSp, hSp, rx, ry, rz, mSp] = crownSpikes[i];
            const spGeo = makeCrystalSpireGeo(rSp * S, hSp * S);
            const spMesh = makeMesh(`slime_crown_spike_${i + 1}`, spGeo, mSp);
            spMesh.position.set(cx * S * plumpness, L.craniumH * 0.43 + cyOff * S, cz * S * plumpness);
            spMesh.rotation.set(rx, ry, rz);
            headPivot.add(spMesh);
            spGeo.dispose();
        }

        const snowCollarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            snowCollarPts.push([
                Math.sin(a) * (L.chestRx * 0.88),
                0.022 * S - Math.cos(a) * 0.012 * S,
                Math.cos(a) * (L.halfL * 0.78) + 0.015 * S
            ]);
        }
        const collarGeo = makeTaperedTube(snowCollarPts, 0.015 * S, 16, 8, { closed: true, profile: 'round' });
        bodyPivot.add(makeMesh('slime_frost_collar', collarGeo, matSnow));
        collarGeo.dispose();

        const medallionGeo = new THREE.CylinderGeometry(0.024 * S, 0.026 * S, 0.012 * S, 14);
        medallionGeo.rotateX(Math.PI * 0.5);
        const medallionMesh = makeMesh('slime_frost_medallion', medallionGeo, matMetal);
        medallionMesh.position.set(0.018 * S, 0.006 * S, L.halfL * 0.78 + 0.028 * S);
        medallionMesh.rotation.y = 0.14;
        bodyPivot.add(medallionMesh);
        medallionGeo.dispose();

        mountSurfaceDecal('slime_rune_sigil', medallionMesh, matSnowflakeDecal, [0.042 * S, 0.042 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: bodyPivot
        });
    }

    const footPadGeo = makeRoundedBox(0.062 * S * plumpness, 0.026 * S, 0.068 * S, 0.012 * S, 2, 2.35);
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.34;
        const pairLegLen = Math.max(0.046 * S, L.hipY + originY - 0.020 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCore, {
                upperLen: pairLegLen * 0.52,
                lowerLen: pairLegLen * 0.48,
                rTop: 0.036 * S * plumpness,
                rJoint: 0.032 * S * plumpness,
                rEnd: 0.028 * S * plumpness,
                chubbyFlare: 0.24,
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            const footPad = makeMesh(`slime_foot_${prefix}${side}`, footPadGeo, matGel, false);
            footPad.userData.aoOccluder = false;
            footPad.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.006 * S, leg.endLocalPos[2] + 0.008 * S);
            leg.lowerBone.add(footPad);
        }
    }
    footPadGeo.dispose();

    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);
    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.015 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-20, 30], y: [-40, 40] }
    });
    const tailRes = makeSkinnedTube(
        'slime_tail',
        [[0, 0, 0], [0, 0.032 * S, -0.056 * S], [0, 0.068 * S, -0.088 * S]],
        [0.032 * S, 0.024 * S, 0.012 * S],
        matCore,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-22, 26], y: [-36, 36] } });
    }

    const tailCrystalGeo = makeCrystalSpireGeo(0.014 * S, 0.054 * S);
    const tailCrystalA = makeMesh('slime_tail_crystal_1', tailCrystalGeo, matCrystal);
    tailCrystalA.position.set(0.010 * S, 0.012 * S, -0.018 * S);
    tailCrystalA.rotation.set(-0.65, 0.20, 0.25);
    tailRes.bones[1].add(tailCrystalA);
    const tailCrystalB = makeMesh('slime_tail_crystal_2', tailCrystalGeo, matGlow, false);
    tailCrystalB.position.set(-0.006 * S, 0.010 * S, -0.012 * S);
    tailCrystalB.rotation.set(-0.85, -0.15, -0.22);
    tailRes.bones[2].add(tailCrystalB);
    tailCrystalGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.036 * S, L.headLen * 0.52], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(bodyPivot, { name: 'col_slime_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headPivot, { name: 'col_slime_dome', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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