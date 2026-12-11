// Asset: fire_slime | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Chibi designer-vinyl Fire Slime companion with molten core, obsidian crust, flame crown & unified quadruped nub rig.
export const meta = {
    id: 'fire_slime',
    name: 'Fire Slime',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['slime', 'fire', 'lava', 'pet', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'magma_crimson', options: ['magma_crimson', 'blue_plasma', 'emerald_wildfire'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyPlumpness: { type: 'number', group: 'proportion', default: 0.26, min: 0.22, max: 0.30, step: 0.02 },
        crownStyle: { type: 'select', group: 'structure', default: 'flame_crest', options: ['flame_crest', 'obsidian_crown', 'twin_wisps'] },
        hasEmberOrbit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Magma Slime', values: { colorway: 'magma_crimson', accentColor: '', bodyPlumpness: 0.26, crownStyle: 'flame_crest', hasEmberOrbit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sparkling Droplet', values: { colorway: 'magma_crimson', accentColor: '', bodyPlumpness: 0.22, crownStyle: 'twin_wisps', hasEmberOrbit: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Volcanic King', values: { colorway: 'magma_crimson', accentColor: '#FF9E2C', bodyPlumpness: 0.30, crownStyle: 'obsidian_crown', hasEmberOrbit: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Blue Plasma Night', values: { colorway: 'blue_plasma', accentColor: '#00E5FF', bodyPlumpness: 0.26, crownStyle: 'flame_crest', hasEmberOrbit: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wildfire Crown', values: { colorway: 'emerald_wildfire', accentColor: '#7CFF4F', bodyPlumpness: 0.28, crownStyle: 'obsidian_crown', hasEmberOrbit: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['magma_slime_pedestal', 'obsidian_lava_pool', 'volcanic_ember_crystal', 'dungeon_torch_sconce'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeConformedSaddlePad, makeSkinnedLimb, makeSkinnedTube,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeRoundedBox,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['magma_crimson', 'blue_plasma', 'emerald_wildfire'], 'magma_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyPlumpness = clamp(options.bodyPlumpness, 0.22, 0.30, 0.26);
    const crownStyle = pick(options.crownStyle, ['flame_crest', 'obsidian_crown', 'twin_wisps'], 'flame_crest');
    const hasEmberOrbit = options.hasEmberOrbit !== undefined ? Boolean(options.hasEmberOrbit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyPlumpness, crownStyle, hasEmberOrbit, nightMode, scale: S });

    const PALETTES = {
        magma_crimson: {
            body: '#E84A27', belly: '#FFBE55', flameOuter: '#FF6B2B',
            core: '#FFE066', crust: '#3B343D', brass: '#D4A24C', blush: '#FF8A80'
        },
        blue_plasma: {
            body: '#2B7CE9', belly: '#A8ECFF', flameOuter: '#33B8FF',
            core: '#00E5FF', crust: '#2D3444', brass: '#B8C4D0', blush: '#7CD4FF'
        },
        emerald_wildfire: {
            body: '#2EB85C', belly: '#D4FF8A', flameOuter: '#4CE068',
            core: '#9BFF4D', crust: '#313B36', brass: '#D4A24C', blush: '#98F5B1'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.magma_crimson;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        craniumH: 0.205 * S,
        headLen: 0.21 * S,
        craniumW: 0.238 * S,
        torsoLen: bodyPlumpness * S,
        halfL: bodyPlumpness * 0.5 * S,
        chestRx: 0.112 * S,
        chestRy: 0.098 * S,
        legLen: 0.088 * S,
        hipY: 0.132 * S,
        frontZ: bodyPlumpness * 0.28 * S,
        rearZ: -bodyPlumpness * 0.28 * S
    });

    const matBody = makeMat('mat_slime_body', 'organic_skin', {
        color: pal.body, roughness: 0.42, metalness: 0.04,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.09
    });
    const matBelly = makeMat('mat_slime_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.46, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matFlameOuter = makeMat('mat_slime_flame_outer', 'glass_clear', {
        color: pal.flameOuter, roughness: 0.18, metalness: 0.06,
        transparent: true, opacity: 0.88, depthWrite: false
    });
    const matCore = makeMat('mat_slime_core', 'emissive_core', {
        color: coreHex, roughness: 0.16, metalness: 0.05,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matCrust = makeMat('mat_obsidian_crust', 'stone_mineral', {
        color: pal.crust, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matBrass = makeMat('mat_slime_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matEye = makeMat('mat_slime_eye', 'glass_clear', {
        color: '#181A22', roughness: 0.07, metalness: 0.12
    });
    const matCatchlight = makeMat('mat_slime_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_slime_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.50, metalness: 0.0
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.magma_crimson;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_slime_body) matByName.mat_slime_body.color.set(p.body);
        if (matByName.mat_slime_belly) matByName.mat_slime_belly.color.set(p.belly);
        if (matByName.mat_slime_flame_outer) matByName.mat_slime_flame_outer.color.set(p.flameOuter);
        if (matByName.mat_obsidian_crust) matByName.mat_obsidian_crust.color.set(p.crust);
        if (matByName.mat_slime_brass) matByName.mat_slime_brass.color.set(p.brass);
        if (matByName.mat_slime_blush) matByName.mat_slime_blush.color.set(p.blush);
        if (matByName.mat_slime_core) {
            matByName.mat_slime_core.color.set(g);
            setDayEmissive(matByName.mat_slime_core, g, 0.35);
            setNightEmissive(matByName.mat_slime_core, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.98, 1.0, 0.012 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.10
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('slime_body', torsoGeo, matBody)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.82);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.84);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.42, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.88 });
    const bellyPatch = makeMesh('slime_belly_glow', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const crustBandGeoA = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.62, -L.halfL * 0.10, {
        segZ: 10, segA: 12, spanAngleDeg: 105, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('slime_dorsal_crust_rear', crustBandGeoA, matCrust));
    crustBandGeoA.dispose();

    const crustBandGeoB = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.02, L.halfL * 0.34, {
        segZ: 8, segA: 10, spanAngleDeg: 78, thickness: 0.0024 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('slime_dorsal_crust_mid', crustBandGeoB, matCrust));
    crustBandGeoB.dispose();

    const rStud = 0.011 * S;
    const studGeo = makeSmoothBlob(rStud, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15 });
    const dorsalFrame = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.36, 0, -0.002 * S);
    const dorsalCoreStud = makeMesh('slime_dorsal_magma_node', studGeo, matCore, false);
    dorsalCoreStud.position.set(...dorsalFrame.pos);
    bodyPivot.add(dorsalCoreStud);
    studGeo.dispose();

    const dripGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.12, scaleY: 0.78, scaleZ: 1.12 });
    const dripAngles = [-2.6, -2.05, -1.45, -0.82, 0.82, 1.45, 2.05, 2.6];
    for (let i = 0; i < dripAngles.length; i++) {
        const ang = dripAngles[i];
        const zLocal = Math.cos(ang) * L.halfL * 0.84;
        const sLocal = torsoSpec.evalAtZ(zLocal);
        const xLocal = Math.sin(ang) * sLocal.rx * 0.90;
        const drip = makeMesh(`slime_drip_bead_${i}`, dripGeo, i % 3 === 0 ? matFlameOuter : matBody);
        const rScale = 0.82 + (i % 3) * 0.16;
        drip.scale.set(rScale, rScale * 0.85, rScale);
        drip.position.set(xLocal, sLocal.botY + 0.014 * S, zLocal);
        drip.rotation.set((rand() - 0.5) * 0.14, ang, (rand() - 0.5) * 0.14);
        bodyPivot.add(drip);
    }
    dripGeo.dispose();

    const collarPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        collarPts.push([
            Math.sin(a) * 0.092 * S,
            0.036 * S - Math.cos(a) * 0.018 * S,
            L.halfL * 0.58 + Math.cos(a) * 0.078 * S
        ]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.013 * S, 16, 8, { closed: true, profile: 'strap' });
    bodyPivot.add(makeMesh('slime_obsidian_collar', collarGeo, matCrust));
    collarGeo.dispose();

    const charmRingGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.014 * S, 0.008 * S, 2, 2.3);
    const charmRing = makeMesh('slime_collar_charm_frame', charmRingGeo, matBrass);
    charmRing.position.set(0.022 * S, 0.006 * S, L.halfL * 0.58 + 0.084 * S);
    charmRing.rotation.z = -0.18;
    bodyPivot.add(charmRing);
    charmRingGeo.dispose();

    const charmGemGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.0, scaleY: 1.15, scaleZ: 0.72 });
    const charmGem = makeMesh('slime_collar_charm_gem', charmGemGeo, matCore, false);
    charmGem.position.set(0.022 * S, 0.006 * S, L.halfL * 0.58 + 0.091 * S);
    bodyPivot.add(charmGem);
    charmGemGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.44, L.halfL * 0.56], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.056 * S, 0.022 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.12, snoutProtrude: 0.06, faceFlatten: 0.11
    });
    const headMesh = markNamedPart(makeMesh('slime_head', headGeo, matBody));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.145 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.08, 0.52);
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
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const browGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.55, scaleY: 0.52, scaleZ: 0.45 });
    const browMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const brow = makeMesh(`slime_brow_${side}`, browGeo, matBelly, false);
        brow.userData.aoOccluder = false;
        snapToSurface(brow, headMesh, { parent: headPivot, azimuthDeg: sgn * 27, elevationDeg: 14, normalOffset: -0.001 * S, rollDeg: sgn * -12 });
        browMeshes[side] = brow;
    }
    browGeo.dispose();

    const mouthGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.45, scaleY: 0.65, scaleZ: 0.62 });
    const mouthMesh = makeMesh('slime_mouth', mouthGeo, matEye, false);
    snapToSurface(mouthMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -16, normalOffset: -0.002 * S });
    mouthGeo.dispose();

    const blushGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.72, scaleZ: 0.35 });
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
            { mesh: mouthMesh, partRole: 'mouth_line' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' },
            { mesh: browMeshes.l, partRole: 'brow_l' },
            { mesh: browMeshes.r, partRole: 'brow_r' }
        ]
    });

    const earFlameOuterGeo = makeBeveledExtrude(
        [[-0.028 * S, 0], [0.028 * S, 0], [0.018 * S, 0.056 * S], [0, 0.094 * S], [-0.020 * S, 0.052 * S]],
        0.022 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.012 * S }
    );
    const earFlameCoreGeo = makeBeveledExtrude(
        [[-0.014 * S, 0.006 * S], [0.014 * S, 0.006 * S], [0, 0.062 * S]],
        0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S }
    );
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.070 * S, 0.068 * S, 0.004 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: [-25, 25] }
        });
        const tiltZ = side === 'l' ? 0.40 : -0.22;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [-0.10, 0, tiltZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`slime_flame_ear_${side}`, earFlameOuterGeo, matFlameOuter);
        earOuter.position.set(0, -0.014 * S, 0);
        earOff.add(earOuter);
        const earCore = makeMesh(`slime_flame_ear_core_${side}`, earFlameCoreGeo, matCore, false);
        earCore.position.set(0, -0.006 * S, 0.006 * S);
        earOff.add(earCore);
    }
    earFlameOuterGeo.dispose();
    earFlameCoreGeo.dispose();

    if (crownStyle === 'flame_crest') {
        const mainCrestGeo = makeTaperedTube(
            [[0, -0.014 * S, 0], [0.008 * S, 0.036 * S, -0.012 * S], [0.016 * S, 0.088 * S, -0.032 * S], [0.006 * S, 0.128 * S, -0.044 * S]],
            [0.032 * S, 0.026 * S, 0.015 * S, 0.004 * S], 14, 10
        );
        const mainCrest = makeMesh('slime_crown_flame_main', mainCrestGeo, matFlameOuter);
        mainCrest.position.set(0, L.craniumH * 0.44, 0.005 * S);
        headPivot.add(mainCrest);
        mainCrestGeo.dispose();

        const sideLickGeo = makeTaperedTube(
            [[0, -0.010 * S, 0], [0.014 * S, 0.028 * S, -0.008 * S], [0.024 * S, 0.068 * S, -0.022 * S]],
            [0.019 * S, 0.014 * S, 0.004 * S], 10, 8
        );
        const lickL = makeMesh('slime_crown_flame_l', sideLickGeo, matCore, false);
        lickL.position.set(0.026 * S, L.craniumH * 0.42, 0.012 * S);
        headPivot.add(lickL);
        const lickR = makeMesh('slime_crown_flame_r', sideLickGeo, matFlameOuter);
        lickR.position.set(-0.028 * S, L.craniumH * 0.41, -0.006 * S);
        lickR.rotation.y = Math.PI * 0.85;
        headPivot.add(lickR);
        sideLickGeo.dispose();
    } else if (crownStyle === 'obsidian_crown') {
        const bandPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            bandPts.push([Math.sin(a) * 0.052 * S, 0, Math.cos(a) * 0.052 * S]);
        }
        const crownBandGeo = makeTaperedTube(bandPts, 0.011 * S, 16, 8, { closed: true, profile: 'strap' });
        const crownBand = makeMesh('slime_obsidian_crown_band', crownBandGeo, matCrust);
        crownBand.position.set(0.006 * S, L.craniumH * 0.44, 0.004 * S);
        crownBand.rotation.z = -0.08;
        headPivot.add(crownBand);
        crownBandGeo.dispose();

        const spikeGeo = makeBeveledExtrude([[-0.014 * S, 0], [0.014 * S, 0], [0, 0.048 * S]], 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S });
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2;
            const spike = makeMesh(`slime_obsidian_crown_spike_${i}`, spikeGeo, matCrust);
            spike.position.set(Math.sin(a) * 0.050 * S, 0.002 * S, Math.cos(a) * 0.050 * S);
            spike.rotation.y = a;
            crownBand.add(spike);
        }
        spikeGeo.dispose();

        const crownGemGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.92, scaleY: 1.25, scaleZ: 0.72 });
        const crownGem = makeMesh('slime_obsidian_crown_gem', crownGemGeo, matCore, false);
        crownGem.position.set(0, 0.014 * S, 0.055 * S);
        crownBand.add(crownGem);
        crownGemGeo.dispose();
    } else {
        const wispGeo = makeTaperedTube(
            [[0, -0.012 * S, 0], [0.018 * S, 0.032 * S, -0.010 * S], [0.004 * S, 0.068 * S, -0.026 * S]],
            [0.020 * S, 0.014 * S, 0.004 * S], 10, 8
        );
        const wispL = makeMesh('slime_top_wisp_l', wispGeo, matFlameOuter);
        wispL.position.set(0.018 * S, L.craniumH * 0.43, 0.008 * S);
        headPivot.add(wispL);
        const wispR = makeMesh('slime_top_wisp_r', wispGeo, matCore, false);
        wispR.position.set(-0.016 * S, L.craniumH * 0.42, -0.006 * S);
        wispR.rotation.y = Math.PI;
        headPivot.add(wispR);
        wispGeo.dispose();

        const domeGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.15, scaleY: 0.75, scaleZ: 1.15 });
        const dome = makeMesh('slime_top_bubble_dome', domeGeo, matBelly);
        dome.position.set(0, L.craniumH * 0.44, 0.002 * S);
        headPivot.add(dome);
        domeGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.056 * S, 0.028 * S, 0.062 * S, 0.013 * S, 2, 2.3);
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.022 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matBody, {
                upperLen: pairLegLen * 0.55, lowerLen: pairLegLen * 0.45,
                rTop: 0.034 * S, rJoint: 0.029 * S, rEnd: 0.025 * S,
                chubbyFlare: 0.24, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.58), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            const paw = makeMesh(`slime_nub_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.008 * S);
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.024 * S, -L.halfL * 0.78], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailRes = makeSkinnedTube(
        'slime_flame_tail',
        [[0, 0, 0.032 * S], [0, 0.024 * S, -0.028 * S], [0, 0.072 * S, -0.064 * S], [0, 0.128 * S, -0.032 * S]],
        [0.030 * S, 0.034 * S, 0.024 * S, 0.010 * S],
        matFlameOuter,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 14, radialSeg: 10 }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }
    const tailTipGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85 });
    const tailTip = makeMesh('slime_tail_tip_ember', tailTipGeo, matCore, false);
    tailTip.position.set(
        tailRes.tipLocalPos[0],
        tailRes.tipLocalPos[1] + 0.006 * S,
        tailRes.tipLocalPos[2]
    );
    tailRes.tipBone.add(tailTip);
    tailTipGeo.dispose();

    if (hasEmberOrbit) {
        const emberGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.82, scaleY: 1.38, scaleZ: 0.82 });
        const emberPositions = [
            [0.145 * S, 0.135 * S, 0.045 * S],
            [-0.152 * S, 0.115 * S, -0.032 * S],
            [0.112 * S, 0.215 * S, -0.088 * S],
            [-0.104 * S, 0.235 * S, 0.068 * S]
        ];
        for (let i = 0; i < emberPositions.length; i++) {
            const ember = makeMesh(`slime_ember_wisp_${i}`, emberGeo, i % 2 === 0 ? matCore : matFlameOuter, false);
            ember.userData.allowFloat = true;
            ember.position.set(...emberPositions[i]);
            ember.rotation.set(0.12 * (i - 1), i * 1.1, -0.15 * (i % 2 === 0 ? 1 : -1));
            bodyPivot.add(ember);
        }
        emberGeo.dispose();

        const bubbleGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.0, scaleY: 0.82, scaleZ: 1.0 });
        const bubbleFrameL = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.22, 1.08, -0.006 * S);
        const bubbleL = makeMesh('slime_magma_bubble_l', bubbleGeo, matFlameOuter);
        bubbleL.position.set(...bubbleFrameL.pos);
        bodyPivot.add(bubbleL);
        const bubbleFrameR = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.12, -1.12, -0.006 * S);
        const bubbleR = makeMesh('slime_magma_bubble_r', bubbleGeo, matBelly);
        bubbleR.position.set(...bubbleFrameR.pos);
        bodyPivot.add(bubbleR);
        bubbleGeo.dispose();
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.034 * S, L.headLen * 0.52], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_fire_slime_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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