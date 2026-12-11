// Asset: elf_knight | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Elven Knight with sculpted mithril plate, pointed ears, circlet/open helm, pauldrons & flowing cape.

export const meta = {
    id: 'elf_knight',
    name: 'Elf Knight',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'armored_knight'],
    sceneTags: ['character', 'elf', 'knight', 'paladin', 'fantasy_elven', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silverleaf_guard', options: ['silverleaf_guard', 'sunspire_paladin', 'moonshadow_warden'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.90, max: 1.20, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'elven_circlet', options: ['elven_circlet', 'open_helm', 'none'] },
        hasCape: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Silverleaf Guard',
            values: { colorway: 'silverleaf_guard', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'elven_circlet', hasCape: true, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Squire',
            values: { colorway: 'silverleaf_guard', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'none', hasCape: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Sunspire Champion',
            values: { colorway: 'sunspire_paladin', accentColor: '', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'open_helm', hasCape: true, scale: 1.20 }
        },
        night_or_state: {
            label: 'Moonshadow Warden',
            values: { colorway: 'moonshadow_warden', accentColor: '#00E5FF', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'open_helm', hasCape: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ceremonial Vanguard',
            values: { colorway: 'sunspire_paladin', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 3, headgearStyle: 'elven_circlet', hasCape: false, scale: 1.05 }
        }
    },
    relatedAssets: ['elven_longsword', 'silverleaf_kite_shield', 'elven_war_steed', 'elven_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeCurvedPatch, makeTaperedTube, makeSubdividedSheet, makeFaceted,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        mountPivotAtLocal, makeBonePivot, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, bindAutoSkinByAxis, snapToSurface,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silverleaf_guard', 'sunspire_paladin', 'moonshadow_warden'], 'silverleaf_guard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.20, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['elven_circlet', 'open_helm', 'none'], 'elven_circlet');
    const hasCape = options.hasCape !== undefined ? Boolean(options.hasCape) : true;
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, hasCape, scale: S });

    const PALETTES = {
        silverleaf_guard: {
            plate: '#C4CFD9', gold: '#D8AC4E', cloth: '#2E6F52', leather: '#5A3A22',
            skin: '#F5CDB4', hair: '#DCE3EE', blush: '#FF8A80', gem: '#28E090'
        },
        sunspire_paladin: {
            plate: '#DDD4C0', gold: '#E4B54A', cloth: '#A82E3E', leather: '#4D311E',
            skin: '#F4C6A8', hair: '#E2C27A', blush: '#FF8A80', gem: '#FF9E2C'
        },
        moonshadow_warden: {
            plate: '#3E485C', gold: '#B6C4D8', cloth: '#383366', leather: '#282C36',
            skin: '#EED0BE', hair: '#4A546E', blush: '#F48FB1', gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ roleHint: 'paladin_knight', id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.silverleaf_guard;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.455 * S,
        shoulderLocalY: 0.375 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rNeck: 0.056 * S,
        rEye: 0.064 * 0.42 * S
    });

    const matSkin = makeMat('mat_elf_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_elf_blush', 'organic_skin', { color: pal.blush, roughness: 0.52, metalness: 0.0 });
    const matHair = makeMat('mat_elf_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matPlate = makeMat('mat_elf_plate', 'primary_surface', { color: pal.plate, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matGold = makeMat('mat_elf_gold', 'metal_hardware', { color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.30 });
    const matCloth = makeMat('mat_elf_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_elf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matGem = makeMat('mat_elf_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: 0.35,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.35,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalCrestMat = makeCanvasDecal('decal_elven_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.cloth,
            primaryColor: pal.gold,
            accentColor: gemHex,
            transparentBg: true
        });
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.30 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silverleaf_guard;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_elf_skin) matByName.mat_elf_skin.color.set(p.skin);
        if (matByName.mat_elf_blush) matByName.mat_elf_blush.color.set(p.blush);
        if (matByName.mat_elf_hair) matByName.mat_elf_hair.color.set(p.hair);
        if (matByName.mat_elf_plate) matByName.mat_elf_plate.color.set(p.plate);
        if (matByName.mat_elf_gold) matByName.mat_elf_gold.color.set(p.gold);
        if (matByName.mat_elf_cloth) matByName.mat_elf_cloth.color.set(p.cloth);
        if (matByName.mat_elf_leather) matByName.mat_elf_leather.color.set(p.leather);
        if (matByName.mat_elf_gem) {
            matByName.mat_elf_gem.color.set(g);
            setDayEmissive(matByName.mat_elf_gem, g, 0.35);
            setNightEmissive(matByName.mat_elf_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const surcoatGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.015 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_surcoat', surcoatGeo, matCloth)));
    surcoatGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.45, L.torsoH * 0.93, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    }), 0.10);
    const cuirassMesh = markNamedPart(makeMesh('char_cuirass', cuirassGeo, matPlate));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    mountSurfaceDecal('cuirass_crest_decal', cuirassMesh, decalCrestMat, [0.115 * S, 0.115 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.025 * S]
    });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.056 * S, 0.022 * S, 0.010 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('belt_buckle', buckleGeo, matGold, false);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const coreAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.80, 0, 0.008 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [coreAnchor[0], trunk.toUpperTorsoY(coreAnchor[1]), coreAnchor[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-15, 15] }
    });
    const broochFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.032 * S], [0.024 * S, 0], [0, -0.032 * S], [-0.024 * S, 0]
    ], 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }), 0.12);
    corePivot.add(makeMesh('sternum_brooch_frame', broochFrameGeo, matGold, false));
    broochFrameGeo.dispose();
    const coreGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
    const coreGemMesh = makeMesh('sternum_soul_gem', coreGemGeo, matGem, false);
    coreGemMesh.scale.set(0.85, 1.25, 0.65);
    coreGemMesh.position.set(0, 0, 0.008 * S);
    corePivot.add(coreGemMesh);

    const baldricStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.72, 0.008 * S);
    const baldricEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -1.18, 0.008 * S);
    const baldricGeo = makeTorsoConformedStrap(torsoSpec, baldricStart, baldricEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.016 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('asymmetric_baldric', baldricGeo, matLeather)));
    baldricGeo.dispose();

    const pouchAnchor = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.35, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.084 * S, 0.072 * S, 0.016 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('hip_pouch_r', pouchGeo, matLeather));
    pouchMesh.position.set(pouchAnchor[0], pouchAnchor[1], pouchAnchor[2]);
    pouchMesh.rotation.set(0, -0.22, 0.12);
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.018 * S, 0.004 * S, 2, 2.2);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matGold, false);
    pouchClasp.position.set(-0.024 * S, 0.008 * S, 0.018 * S);
    pouchMesh.add(pouchClasp);
    pouchClaspGeo.dispose();

    const frogAnchor = torsoSpec.evalOuterSurfaceAt(0.085 * S, 1.38, 0.010 * S);
    const frogGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.072 * S, 0.048 * S, 0.008 * S, 2, 2.4), 0.10);
    const frogMesh = makeMesh('hip_sheath_frog_l', frogGeo, matGold, false);
    frogMesh.position.set(frogAnchor[0], frogAnchor[1], frogAnchor[2]);
    trunk.hipsPivot.add(frogMesh);
    frogGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fauldGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.115 * S, 0.135 * S, 0.016 * S, 3.2 / S, 1.2 / S, { oval: 0.62 }), 0.10);
        const fauldMesh = makeMesh(`hip_fauld_${side}`, fauldGeo, matPlate);
        fauldMesh.position.set(sgn * (pelvisW * 0.50 + 0.010 * S), -0.015 * S, 0.012 * S);
        fauldMesh.rotation.set(0.06, sgn * Math.PI * 0.5, -sgn * 0.14);
        trunk.hipsPivot.add(fauldMesh);
        fauldGeo.dispose();
    }

    const tabardPivot = makeBonePivot('tabard_pivot', trunk.hipsPivot, [0, 0.065 * S, pelvisD * 0.50 + 0.016 * S], {
        role: 'cloth_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-18, 18] }
    });
    const tabardGeo = makeSubdividedSheet(0.135 * S, 0.25 * S, 0.010 * S, {
        centered: false, topWidthRatio: 0.86, bottomWidthRatio: 1.08, curveZ: 0.025 * S, wrapCurvX: 1.1, segX: 6, segY: 8
    });
    const tabardRig = bindAutoSkinByAxis('front_tabard', tabardGeo, matCloth, {
        boneCount: 2, bonePrefix: 'tabard', axis: 'y', invert: true, pinRoot: true, parent: tabardPivot
    });
    tabardGeo.dispose();
    if (tabardRig && tabardRig.bones) {
        tabardRig.bones.forEach((b) => registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-18, 18] } }));
    }

    const spinePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.004 * S);
    const spineRidgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.09 * S], [0.024 * S, 0.02 * S], [0.016 * S, -0.09 * S], [-0.016 * S, -0.09 * S], [-0.024 * S, 0.02 * S]
    ], 0.020 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }), 0.12);
    const spineRidge = makeMesh('back_spine_crest', spineRidgeGeo, matGold);
    spineRidge.position.set(0, trunk.toUpperTorsoY(spinePos[1]), spinePos[2] - 0.008 * S);
    trunk.upperTorsoHost.add(spineRidge);
    spineRidgeGeo.dispose();

    const wingFinPts = [
        [0, 0], [0.075 * S, 0.055 * S], [0.105 * S, 0.092 * S], [0.088 * S, 0.032 * S], [0.052 * S, -0.015 * S]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            wingFinPts.map(([x, y]) => [sgn * x, y]), 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }
        ), 0.12);
        const finMesh = makeMesh(`back_filigree_wing_${side}`, finGeo, matGold);
        finMesh.position.set(sgn * 0.022 * S, trunk.toUpperTorsoY(L.torsoH * 0.72), spinePos[2] - 0.012 * S);
        finMesh.rotation.set(-0.18, sgn * 0.28, 0);
        trunk.upperTorsoHost.add(finMesh);
        finGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeck, L.rNeck * 1.12, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.112 * S, 0.018 * S], [0.082 * S, 0.052 * S], [0.072 * S, 0.068 * S], [0, 0.068 * S]
    ], 18, [1.06, 1.0, 0.96]);
    const gorgetMesh = markNamedPart(makeMesh('elven_gorget', gorgetGeo, matGold));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.036 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${side}`, {
            radius: L.rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });

        const blushGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        const blushMesh = makeMesh(`blush_${side}`, blushGeo, matBlush, false);
        blushMesh.scale.set(1.35, 0.65, 0.35);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 31, elevationDeg: -14, normalOffset: -0.002 * S
        });

        const earBase = evalVinylHeadPoint(L.headH, sgn * 88, -3, -0.014 * S);
        const earMid = [earBase[0] + sgn * 0.068 * S, earBase[1] + 0.024 * S, earBase[2] - 0.032 * S];
        const earTip = [earBase[0] + sgn * 0.132 * S, earBase[1] + 0.062 * S, earBase[2] - 0.064 * S];
        const earGeo = makeTaperedTube([earBase, earMid, earTip], [0.024 * S, 0.016 * S, 0.003 * S], 10, 8, {
            profile: 'blade_lock', aspect: 0.62, normalHint: [0, 1, 0]
        });
        const earMesh = markNamedPart(makeMesh(`elf_ear_${side}`, earGeo, matSkin));
        earMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(earMesh);
        earGeo.dispose();

        if (side === 'l') {
            const cuffGeo = new THREE.TorusGeometry(0.014 * S, 0.0042 * S, 8, 12);
            const cuffMesh = makeMesh('ear_cuff_l', cuffGeo, matGold, false);
            cuffMesh.position.set(earMid[0], L.headH * 0.46 + earMid[1], earMid[2]);
            cuffMesh.rotation.set(0.35, -0.45, 0.40);
            trunk.headPivot.add(cuffMesh);
        }
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: false,
        underHelmet: headgearStyle === 'open_helm'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'elven_circlet') {
        const bandPts = [];
        for (let i = -6; i <= 6; i++) {
            const az = i * 20;
            const el = 23 + Math.abs(i) * 1.6 - (i === 0 ? 4.5 : 0);
            bandPts.push(evalVinylHeadPoint(L.headH, az, el, 0.015 * S));
        }
        const circletGeo = bakeConvexEdgeHighlight(makeTaperedTube(bandPts, 0.011 * S, 24, 8, {
            profile: 'd_trim', aspect: 1.55, normalHint: [0, 1, 0]
        }), 0.14);
        const circletMesh = markNamedPart(makeMesh('elven_circlet_band', circletGeo, matGold));
        circletMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(circletMesh);
        circletGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 21, 0.022 * S);
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0.056 * S], [0.022 * S, 0.012 * S], [0, -0.022 * S], [-0.022 * S, 0.012 * S]
        ], 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }), 0.14);
        const crestMesh = makeMesh('circlet_crest', crestGeo, matGold);
        crestMesh.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        crestMesh.rotation.set(-0.26, 0, 0);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        const browGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0));
        const browGem = makeMesh('circlet_gem', browGemGeo, matGem, false);
        browGem.scale.set(0.8, 1.3, 0.6);
        browGem.position.set(0, 0.012 * S, 0.008 * S);
        crestMesh.add(browGem);
    } else if (headgearStyle === 'open_helm') {
        const helmCfg = {
            style: 'open_face',
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 26,
            faceBotElevDeg: -36,
            browPeak: 0.020 * S,
            crownRidge: 0.022 * S,
            cheekDropDeg: 22,
            napeDropDeg: 20,
            wallThick: 0.018 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('elven_open_helm', helmGeo, matPlate));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const helmWingPts = [
            [0, 0], [0.032 * S, 0.075 * S], [0.010 * S, 0.155 * S], [-0.036 * S, 0.115 * S], [-0.024 * S, 0.020 * S]
        ];
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const anchor = evalVinylHeadPoint(L.headH, sgn * 84, 24, 0.024 * S);
            const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(helmWingPts, 0.010 * S, 0.003 * S, {
                axis: 'x', bevelSegments: 2
            }), 0.14);
            const wingMesh = makeMesh(`helm_wing_${side}`, wingGeo, matGold);
            wingMesh.position.set(anchor[0], L.headH * 0.46 + anchor[1], anchor[2]);
            wingMesh.rotation.set(-0.32, sgn * 0.22, -sgn * 0.24);
            trunk.headPivot.add(wingMesh);
            wingGeo.dispose();
        }

        const helmGemPt = evalVinylHeadPoint(L.headH, 0, 30, 0.032 * S);
        const helmGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
        const helmGem = makeMesh('helm_brow_gem', helmGemGeo, matGem, false);
        helmGem.scale.set(0.8, 1.35, 0.65);
        helmGem.position.set(helmGemPt[0], L.headH * 0.46 + helmGemPt[1], helmGemPt[2]);
        trunk.headPivot.add(helmGem);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCloth, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const vambraceGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        }), 0.10);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`vambrace_${side}`, vambraceGeo, matPlate)));
        vambraceGeo.dispose();

        const cuffTrimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.74, yEndFrac: 0.90, clearance: 0.019 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_trim_${side}`, cuffTrimGeo, matGold, false));
        cuffTrimGeo.dispose();

        const couterGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.068 * S, 0.064 * S, 0.012 * S, 4.2 / S, 3.0 / S, { oval: 0.78 }), 0.12);
        const couterMesh = makeMesh(`elbow_couter_${side}`, couterGeo, matGold, false);
        couterMesh.position.set(sgn * 0.048 * S, -0.012 * S, -0.016 * S);
        couterMesh.rotation.set(0, sgn * Math.PI * 0.5, 0);
        arm.lowerAttachFrame.add(couterMesh);
        couterGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matPlate, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.095 * S, 0.095 * S, 0.016 * S, 3.4 / S, 2.0 / S, { oval: 0.76 }), 0.12);
            const capMesh = makeMesh(`shoulder_cap_${side}`, capGeo, matGold);
            capMesh.position.set(sgn * (L.shoulderHalfW + 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.044 * S), 0);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            trunk.upperTorsoHost.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S),
                trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S),
                0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.145 * S, 0.020 * S, 2.6 / Math.max(0.05, pW), 1.5 / Math.max(0.05, 0.145 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matPlate));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.82, 0.045 * S, 0.014 * S, 2.8 / Math.max(0.05, pW), 1.0 / S, { oval: 0.55 }), 0.14);
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matGold, false);
            trimMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.46);
            trimMesh.position.set(sgn * (pW * 0.44), 0.036 * S, 0);
            pPivot.add(trimMesh);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                    [0, 0], [sgn * 0.068 * S, 0.038 * S], [sgn * 0.045 * S, 0.095 * S], [0, 0.052 * S]
                ], 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }), 0.14);
                const finMesh = makeMesh(`pauldron_crest_${side}`, finGeo, matGold);
                finMesh.position.set(sgn * 0.024 * S, 0.042 * S, 0);
                pPivot.add(finMesh);
                finGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upperLegSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-28, 28], y: [-18, 18], z: [-18, 18] }
        };
        registerJoint(leg.upperBone, upperLegSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const poleynGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.082 * S, 0.016 * S, 3.6 / S, 2.6 / S, { oval: 0.72 }), 0.12);
        const poleynMesh = makeMesh(`knee_poleyn_${side}`, poleynGeo, matPlate);
        poleynMesh.position.set(0, -0.015 * S, 0.054 * S);
        leg.lowerAttachFrame.add(poleynMesh);
        poleynGeo.dispose();

        const greaveBandGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.30, clearance: 0.016 * S, flareTop: 0.008 * S, flareBot: 0.004 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`greave_trim_${side}`, greaveBandGeo, matGold, false));
        greaveBandGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matPlate, sole: matLeather, hardware: matGold
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (hasCape) {
        buildHumanoidCape(torsoSpec, trunk, matCloth, {
            scale: S, style: 'full_cape', length: 0.72 * S, flareZ: -0.11 * S,
            claspMat: matGold, shoulderStrap: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [frogAnchor[0] + 0.022 * S, frogAnchor[1] - 0.01 * S, frogAnchor[2]], [0.25, 0, 0], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}