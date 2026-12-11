// Asset: elf_druid | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Pivot: bottom-center
// Vinyl-chibi Elf Druid with branching antlers/hood/leaf-crown, bark mantle, vine bandolier & spirit totem.

export const meta = {
    id: 'elf_druid',
    name: 'Elf Druid',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'elf', 'druid', 'mage', 'fantasy', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_grove', options: ['emerald_grove', 'autumn_elder', 'moonlit_glade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'antler_circlet', options: ['antler_circlet', 'druid_hood', 'leaf_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Grove', values: { colorway: 'emerald_grove', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'antler_circlet', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Grove Initiate', values: { colorway: 'emerald_grove', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'leaf_crown', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Autumn Archdruid', values: { colorway: 'autumn_elder', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'antler_circlet', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Mystic', values: { colorway: 'moonlit_glade', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'druid_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amber Seer', values: { colorway: 'autumn_elder', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 3, headgearStyle: 'druid_hood', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['druid_gnarled_staff', 'forest_spirit_owl', 'runic_herb_pouch', 'elven_moonwell_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHoodShell, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, bindAutoSkinByAxis, snapToSurface,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_grove', 'autumn_elder', 'moonlit_glade'], 'emerald_grove');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['antler_circlet', 'druid_hood', 'leaf_crown'], 'antler_circlet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        emerald_grove: {
            robe: '#2F6E49', leaf: '#4FA45B', under: '#253D32', bark: '#6E4B2E',
            leather: '#5A3A22', metal: '#D4A24C', skin: '#F5CCB0', hair: '#E3C98D',
            blush: '#FF8A80', gem: '#42E88E', antler: '#8B6847'
        },
        autumn_elder: {
            robe: '#8A3E2A', leaf: '#D47B34', under: '#3D271E', bark: '#5C3D26',
            leather: '#4B2F1D', metal: '#E0AE4B', skin: '#F3C5A6', hair: '#C8783A',
            blush: '#FF8A80', gem: '#FF9E2C', antler: '#7B5B3E'
        },
        moonlit_glade: {
            robe: '#2A4365', leaf: '#3D7E8A', under: '#1D293B', bark: '#4B4453',
            leather: '#353142', metal: '#B8C4D0', skin: '#EED0BE', hair: '#C9D6E8',
            blush: '#F48FA0', gem: '#00E5FF', antler: '#7A7686'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.emerald_grove;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        pelvisD: 0.21 * S
    });

    const matSkin = makeMat('mat_druid_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_druid_blush', 'organic_skin', { color: pal.blush, roughness: 0.50, metalness: 0.01 });
    const matRobe = makeMat('mat_druid_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matRobeDouble = makeMat('mat_druid_robe_ds', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matLeaf = makeMat('mat_druid_leaf', 'primary_surface', { color: pal.leaf, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matUnder = makeMat('mat_druid_under', 'cloth_accent', { color: pal.under, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matBark = makeMat('mat_druid_bark', 'wood_natural', { color: pal.bark, roughness: 0.74, metalness: 0.03, microKind: 'bark' });
    const matAntler = makeMat('mat_druid_antler', 'wood_natural', { color: pal.antler, roughness: 0.66, metalness: 0.03, microKind: 'horn_bone' });
    const matLeather = makeMat('mat_druid_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_druid_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_druid_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_druid_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matGem, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.25] });

    const matMedallionDecal = makeCanvasDecal('mat_druid_medallion_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.robe, primaryColor: pal.metal, accentColor: gemHex, transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_grove;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_druid_robe) matByName.mat_druid_robe.color.set(p.robe);
        if (matByName.mat_druid_robe_ds) matByName.mat_druid_robe_ds.color.set(p.robe);
        if (matByName.mat_druid_leaf) matByName.mat_druid_leaf.color.set(p.leaf);
        if (matByName.mat_druid_under) matByName.mat_druid_under.color.set(p.under);
        if (matByName.mat_druid_bark) matByName.mat_druid_bark.color.set(p.bark);
        if (matByName.mat_druid_antler) matByName.mat_druid_antler.color.set(p.antler);
        if (matByName.mat_druid_leather) matByName.mat_druid_leather.color.set(p.leather);
        if (matByName.mat_druid_metal) matByName.mat_druid_metal.color.set(p.metal);
        if (matByName.mat_druid_hair) matByName.mat_druid_hair.color.set(p.hair);
        if (matByName.mat_druid_skin) matByName.mat_druid_skin.color.set(p.skin);
        if (matByName.mat_druid_gem) {
            matByName.mat_druid_gem.color.set(g);
            setDayEmissive(matByName.mat_druid_gem, g, 0.30);
            setNightEmissive(matByName.mat_druid_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisDepth = Math.max(hipSlice.rz * 2, L.pelvisD);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisDepth, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matUnder);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('druid_torso', torsoSpec.makeTorsoGeo(), matUnder));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 26, lapelFlare: 0.014 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('druid_robe_tunic', tunicGeo, matRobe)));
    tunicGeo.dispose();

    const barkMantleGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.017 * S
    });
    const barkMantle = markNamedPart(makeMesh('druid_bark_corset', barkMantleGeo, matBark));
    barkMantle.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(barkMantle);
    barkMantleGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('druid_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.004 * S);
    const medGeo = makeLatheProfile([[0, -0.010 * S], [0.036 * S, -0.010 * S], [0.038 * S, 0], [0.034 * S, 0.010 * S], [0, 0.010 * S]], 16);
    const medallion = makeMesh('druid_belt_medallion', medGeo, matMetal);
    medallion.rotation.x = Math.PI * 0.5;
    medallion.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.006 * S);
    trunk.torsoPivot.add(medallion);
    medGeo.dispose();
    mountSurfaceDecal('druid_medallion_crest', medallion, matMedallionDecal, [0.058 * S, 0.058 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.58, 0.010 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.78, 0.010 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.032 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('druid_vine_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (const [idx, yFrac] of [0.68, 0.42].entries()) {
        const ang = idx === 0 ? 0.24 : -0.26;
        const p = torsoSpec.evalOuterSurfaceAt(L.torsoH * yFrac, ang, 0.020 * S);
        const beadGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
        const bead = makeMesh(`bandolier_spirit_bead_${idx + 1}`, beadGeo, matGem, false);
        bead.position.set(p[0], p[1], p[2]);
        trunk.torsoPivot.add(bead);
        beadGeo.dispose();
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, 1.38, 0.022 * S);
    const pouchGeo = makeRoundedBox(0.072 * S, 0.088 * S, 0.048 * S, 0.016 * S, 2, 2.4, 0.92);
    const herbPouch = markNamedPart(makeMesh('druid_herb_pouch_l', pouchGeo, matLeather));
    herbPouch.position.set(pouchPos[0], pouchPos[1] + 0.02 * S, pouchPos[2]);
    herbPouch.rotation.set(0.06, 0.22, -0.10);
    trunk.hipsPivot.add(herbPouch);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('druid_herb_pouch_clasp', pouchClaspGeo, matMetal, false);
    pouchClasp.position.set(0.034 * S, 0.006 * S, 0);
    herbPouch.add(pouchClasp);
    pouchClaspGeo.dispose();

    const vialPos = torsoSpec.evalOuterSurfaceAt(0.07 * S, -1.35, 0.018 * S);
    const vialGeo = makeLatheProfile([[0, 0], [0.020 * S, 0.005 * S], [0.024 * S, 0.030 * S], [0.013 * S, 0.064 * S], [0.016 * S, 0.076 * S], [0, 0.078 * S]], 12);
    const sapVial = makeMesh('druid_sap_vial_r', vialGeo, matGem, false);
    sapVial.position.set(vialPos[0], vialPos[1] - 0.015 * S, vialPos[2]);
    sapVial.rotation.z = 0.14;
    trunk.hipsPivot.add(sapVial);
    vialGeo.dispose();

    const corkGeo = new THREE.CylinderGeometry(0.011 * S, 0.010 * S, 0.016 * S, 8);
    const cork = makeMesh('druid_sap_vial_cork', corkGeo, matBark, false);
    cork.position.set(0, 0.082 * S, 0);
    sapVial.add(cork);
    corkGeo.dispose();

    const packZ = -(L.torsoD * 0.5 + 0.048 * S);
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const totemCaseGeo = makeLatheProfile([
        [0, -0.095 * S], [0.048 * S, -0.095 * S], [0.056 * S, -0.065 * S],
        [0.056 * S, 0.065 * S], [0.048 * S, 0.095 * S], [0, 0.095 * S]
    ], 14);
    const totemCase = markNamedPart(makeMesh('druid_back_totem_case', totemCaseGeo, matBark));
    totemCase.rotation.z = Math.PI * 0.5 - 0.14;
    totemCase.position.set(0, packY, packZ);
    trunk.upperTorsoHost.add(totemCase);
    totemCaseGeo.dispose();

    for (const sgn of [-1, 1]) {
        const capGeo = new THREE.CylinderGeometry(0.059 * S, 0.059 * S, 0.020 * S, 12);
        const cap = makeMesh(`druid_totem_ring_${sgn > 0 ? 'l' : 'r'}`, capGeo, matMetal);
        cap.position.set(0, sgn * 0.068 * S, 0);
        totemCase.add(cap);
        capGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, packY, packZ - 0.056 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] },
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const coreGemGeo = makeLatheProfile([[0, -0.032 * S], [0.024 * S, 0], [0, 0.032 * S]], 6);
    const coreGem = markNamedPart(makeMesh('druid_totem_spirit_core', coreGemGeo, matGem, false));
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const coattailGeo = makeSubdividedSheet(0.32 * S * buildWidth, 0.34 * S, 0.012 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.24,
        curveZ: -0.055 * S, wrapCurvX: 1.15, pleatAmp: 0.010 * S, pleatCount: 3, centered: false
    });
    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisDepth * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 35], z: [-15, 15] }
    });
    const coattailRig = bindAutoSkinByAxis('druid_robe_coattail', coattailGeo, matRobeDouble, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, parent: robeHemPivot, ignoreGroundAlign: true
    });
    coattailRig.mesh.receiveShadow = false;
    coattailGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.060 * S, 0], [0.078 * S, 0.008 * S], [0.084 * S, 0.026 * S],
        [0.072 * S, 0.038 * S], [0.060 * S, 0.034 * S]
    ], 16);
    const collarMesh = makeMesh('druid_leaf_collar', collarGeo, matLeaf);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('druid_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        blushGeo.scale(1.35, 0.65, 0.35);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.001 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    for (const sgn of [-1, 1]) {
        const earBase = evalVinylHeadPoint(L.headH, sgn * 90, -2, -0.010 * S);
        const earPts = [
            [earBase[0], earBase[1] + headCenterY, earBase[2]],
            [earBase[0] + sgn * 0.055 * S, earBase[1] + headCenterY + 0.016 * S, earBase[2] - 0.024 * S],
            [earBase[0] + sgn * 0.115 * S, earBase[1] + headCenterY + 0.044 * S, earBase[2] - 0.056 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.024 * S, 0.018 * S, 0.004 * S], 10, 8, {
            profile: 'blade_lock', aspect: 1.35, normalHint: [0, 1, 0], capEnds: true
        });
        trunk.headPivot.add(markNamedPart(makeMesh(`elf_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matSkin)));
        earGeo.dispose();

        const earRingGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 8, 12);
        const earRing = makeMesh(`elf_ear_cuff_${sgn > 0 ? 'l' : 'r'}`, earRingGeo, matMetal, false);
        earRing.position.set(earPts[1][0], earPts[1][1], earPts[1][2]);
        earRing.rotation.set(0.3, sgn * 0.5, 0.2);
        trunk.headPivot.add(earRing);
        earRingGeo.dispose();
    }

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle !== 'druid_hood',
        underHelmet: headgearStyle === 'druid_hood'
    });
    hair.group.position.set(0, headCenterY, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'antler_circlet') {
        const bandPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 24, 0.016 * S);
            bandPts.push([pt[0], pt[1] + headCenterY, pt[2]]);
        }
        const circletGeo = makeTaperedTube(bandPts, 0.011 * S, 24, 8, { closed: true, profile: 'd_trim' });
        trunk.headPivot.add(markNamedPart(makeMesh('druid_antler_circlet', circletGeo, matMetal)));
        circletGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 24, 0.022 * S);
        const browGemGeo = makeLatheProfile([[0, -0.022 * S], [0.016 * S, 0], [0, 0.022 * S]], 8);
        const browGem = makeMesh('druid_brow_gem', browGemGeo, matGem, false);
        browGem.position.set(browPt[0], browPt[1] + headCenterY, browPt[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const rootPt = evalVinylHeadPoint(L.headH, sgn * 48, 42, -0.008 * S);
            const rx = rootPt[0];
            const ry = rootPt[1] + headCenterY;
            const rz = rootPt[2];
            const mainPts = [
                [rx, ry, rz],
                [rx + sgn * 0.055 * S, ry + 0.075 * S, rz - 0.010 * S],
                [rx + sgn * 0.110 * S, ry + 0.155 * S, rz - 0.032 * S],
                [rx + sgn * 0.095 * S, ry + 0.235 * S, rz - 0.018 * S]
            ];
            const beamGeo = makeTaperedTube(mainPts, [0.018 * S, 0.014 * S, 0.010 * S, 0.004 * S], 12, 8, { capEnds: true });
            trunk.headPivot.add(markNamedPart(makeMesh(`druid_antler_main_${sgn > 0 ? 'l' : 'r'}`, beamGeo, matAntler)));
            beamGeo.dispose();

            const tine1Pts = [
                mainPts[1],
                [mainPts[1][0] + sgn * 0.042 * S, mainPts[1][1] + 0.048 * S, mainPts[1][2] + 0.032 * S],
                [mainPts[1][0] + sgn * 0.054 * S, mainPts[1][1] + 0.096 * S, mainPts[1][2] + 0.048 * S]
            ];
            const tine1Geo = makeTaperedTube(tine1Pts, [0.012 * S, 0.008 * S, 0.003 * S], 8, 6, { capEnds: true });
            trunk.headPivot.add(makeMesh(`druid_antler_tine1_${sgn > 0 ? 'l' : 'r'}`, tine1Geo, matAntler));
            tine1Geo.dispose();

            const tine2Pts = [
                mainPts[2],
                [mainPts[2][0] + sgn * 0.052 * S, mainPts[2][1] + 0.036 * S, mainPts[2][2] - 0.020 * S],
                [mainPts[2][0] + sgn * 0.072 * S, mainPts[2][1] + 0.078 * S, mainPts[2][2] - 0.025 * S]
            ];
            const tine2Geo = makeTaperedTube(tine2Pts, [0.010 * S, 0.007 * S, 0.003 * S], 8, 6, { capEnds: true });
            trunk.headPivot.add(makeMesh(`druid_antler_tine2_${sgn > 0 ? 'l' : 'r'}`, tine2Geo, matAntler));
            tine2Geo.dispose();

            const rOrb = 0.013 * S;
            const dewGeo = new THREE.SphereGeometry(rOrb, 10, 8);
            const dew = makeMesh(`druid_antler_dew_${sgn > 0 ? 'l' : 'r'}`, dewGeo, matGem, false);
            dew.position.set(tine1Pts[2][0], tine1Pts[2][1] - 0.014 * S, tine1Pts[2][2]);
            trunk.headPivot.add(dew);
            dewGeo.dispose();
        }
    } else if (headgearStyle === 'druid_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', expand: 1.15, browPeak: 0.055 * S, browOverhang: 0.030 * S,
            tailLength: 0.24 * S, tailDroop: 0.14 * S, neckDrapeDrop: 0.06 * S, foldAmp: 0.008 * S
        });
        const hoodMesh = markNamedPart(makeMesh('druid_hood_shell', hoodGeo, matRobe));
        hoodMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const crestPt = evalVinylHeadPoint(L.headH, 0, 44, 0.045 * S);
        const claspGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.016 * S, 0.007 * S, 2, 2.5);
        const clasp = makeMesh('druid_hood_clasp', claspGeo, matGem, false);
        clasp.position.set(crestPt[0], crestPt[1] + headCenterY + 0.015 * S, crestPt[2] + 0.012 * S);
        clasp.rotation.z = Math.PI * 0.25;
        trunk.headPivot.add(clasp);
        claspGeo.dispose();
    } else {
        const wreathPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 30, 0.018 * S);
            wreathPts.push([pt[0], pt[1] + headCenterY, pt[2]]);
        }
        const wreathGeo = makeTaperedTube(wreathPts, 0.014 * S, 24, 8, { closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('druid_leaf_wreath', wreathGeo, matBark)));
        wreathGeo.dispose();

        for (let i = 0; i < 7; i++) {
            const az = -135 + i * 45;
            const pt = evalVinylHeadPoint(L.headH, az, 34, 0.024 * S);
            const leafGeo = makeCurvedPatch(0.058 * S, 0.032 * S, 0.008 * S, 2.0, 1.5, { oval: 0.85 });
            const leaf = makeMesh(`druid_crown_leaf_${i + 1}`, leafGeo, matLeaf);
            leaf.position.set(pt[0], pt[1] + headCenterY + 0.008 * S, pt[2]);
            leaf.rotation.set(-0.35, THREE.MathUtils.degToRad(az), (i % 2 === 0 ? 1 : -1) * 0.28);
            trunk.headPivot.add(leaf);
            leafGeo.dispose();
        }
        for (const az of [-36, 0, 36]) {
            const pt = evalVinylHeadPoint(L.headH, az, 32, 0.032 * S);
            const budGeo = new THREE.SphereGeometry(0.013 * S, 8, 8);
            const bud = makeMesh(`druid_crown_bud_${az + 36}`, budGeo, matGem, false);
            bud.position.set(pt[0], pt[1] + headCenterY, pt[2]);
            trunk.headPivot.add(bud);
            budGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`druid_bracer_${side}`, cuffGeo, matBark)));
        cuffGeo.dispose();

        const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 8);
        const stud = makeMesh(`druid_bracer_gem_${side}`, studGeo, matGem, false);
        stud.position.set(sgn * 0.052 * S, -L.lowerArmLen * 0.45, 0);
        arm.lowerAttachFrame.add(stud);
        studGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.78 }),
                0.12
            );
            const pMesh = markNamedPart(makeMesh(`druid_pauldron_bark_${side}`, pGeo, matBark));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const leafLayerGeo = makeCurvedPatch(pW * 0.88, 0.115 * S, 0.012 * S, 2.6 / Math.max(0.05, pW), 1.3 / Math.max(0.05, 0.115 * S), { oval: 0.84 });
            const leafLayer = makeMesh(`druid_pauldron_leaf_${side}`, leafLayerGeo, matLeaf);
            leafLayer.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            leafLayer.position.set(sgn * (pW * 0.34), 0.036 * S, 0);
            pPivot.add(leafLayer);
            leafLayerGeo.dispose();

            if (pauldronsTier >= 3) {
                const crestGeo = makeRoundedBox(0.042 * S, 0.048 * S, 0.022 * S, 0.008 * S, 2, 2.4);
                const crest = makeMesh(`druid_pauldron_clasp_${side}`, crestGeo, matMetal);
                crest.position.set(sgn * (pW * 0.40), 0.048 * S, 0.012 * S);
                crest.rotation.z = -sgn * 0.32;
                pPivot.add(crest);
                crestGeo.dispose();

                const orbGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
                const orb = makeMesh(`druid_pauldron_gem_${side}`, orbGeo, matGem, false);
                orb.position.set(sgn * (pW * 0.42), 0.056 * S, 0.022 * S);
                pPivot.add(orb);
                orbGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUnder, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shinCuffGeo = makeConformedLimbCuff(leg, { yStartFrac: 0.08, yEndFrac: 0.42, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.005 * S });
        leg.lowerAttachFrame.add(makeMesh(`druid_boot_leaf_cuff_${side}`, shinCuffGeo, matLeaf));
        shinCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matBark, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasBuckle: true });
    }

    buildHumanoidScarf(torsoSpec, trunk, matLeaf, {
        scale: S, side: 'l', cowlYFrac: 0.90, tasselMat: matMetal
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.03 * S, pouchPos[1] + 0.02 * S, pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-(L.shoulderHalfW + 0.02 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.09 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(animGroup, { name: 'col_elf_druid_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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