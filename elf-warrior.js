// Asset: elf_warrior | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: High-Elven Vanguard Warrior (Vinyl Chibi 4.3:1 · Hybrid Soft-Rigged · 3 Headgear Modes)
export const meta = {
    id: 'elf_warrior',
    name: 'Elf Warrior',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'elf', 'warrior', 'fantasy', 'elven', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silver_grove', options: ['silver_grove', 'sun_vanguard', 'moonshadow_blade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'circlet', options: ['circlet', 'winged_helm', 'hood'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Silver Grove Vanguard', values: { colorway: 'silver_grove', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'circlet', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Agile Blade Scout', values: { colorway: 'silver_grove', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'hood', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Sun Vanguard Champion', values: { colorway: 'sun_vanguard', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'winged_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonshadow Sentinel', values: { colorway: 'moonshadow_blade', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'winged_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Grove Shadow Strider', values: { colorway: 'sun_vanguard', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'hood', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['elven_leaf_longsword', 'elven_kite_shield', 'silver_arrow_quiver', 'elven_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHoodShell, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silver_grove', 'sun_vanguard', 'moonshadow_blade'], 'silver_grove');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['circlet', 'winged_helm', 'hood'], 'circlet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        silver_grove: {
            tunic: '#2E6F40', scarf: '#3B8C5A', leather: '#5A3A22', steel: '#C2CDD8',
            gold: '#D4A24C', skin: '#F6CFB4', hair: '#E6D6A8', gem: '#00E5FF', dark: '#2E3540'
        },
        sun_vanguard: {
            tunic: '#C93B4B', scarf: '#FFF6E5', leather: '#6E4726', steel: '#D2D8E0',
            gold: '#E2B14C', skin: '#F4C6A8', hair: '#D9A84E', gem: '#FF9E2C', dark: '#3A2E2B'
        },
        moonshadow_blade: {
            tunic: '#2C3D63', scarf: '#3B568A', leather: '#323846', steel: '#99A8BC',
            gold: '#B8C4D0', skin: '#EDD0BE', hair: '#D8E2EE', gem: '#00E5FF', dark: '#222834'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.silver_grove;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.235 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.192 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.094 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        earLen: 0.135 * S, rNeckTop: 0.054 * S, rNeckBot: 0.062 * S
    });

    const matSkin = makeMat('mat_elf_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matTunic = makeMat('mat_elf_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarf = makeMat('mat_elf_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.86, metalness: 0.02, side: THREE.DoubleSide, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_elf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matSteel = makeMat('mat_elf_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matGold = makeMat('mat_elf_gold', 'metal_hardware', { color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.40 });
    const matHair = makeMat('mat_elf_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.74 });
    const matDark = makeMat('mat_elf_dark', 'secondary_trim', { color: pal.dark, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matBlush = makeMat('mat_elf_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matGem = makeMat('mat_elf_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25, nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_elf_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.tunic, primaryColor: pal.gold, accentColor: gemHex, transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.30, nightEmissive: gemHex, nightEmissiveIntensity: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silver_grove;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_elf_tunic) matByName.mat_elf_tunic.color.set(p.tunic);
        if (matByName.mat_elf_scarf) matByName.mat_elf_scarf.color.set(p.scarf);
        if (matByName.mat_elf_leather) matByName.mat_elf_leather.color.set(p.leather);
        if (matByName.mat_elf_steel) matByName.mat_elf_steel.color.set(p.steel);
        if (matByName.mat_elf_gold) matByName.mat_elf_gold.color.set(p.gold);
        if (matByName.mat_elf_hair) matByName.mat_elf_hair.color.set(p.hair);
        if (matByName.mat_elf_skin) matByName.mat_elf_skin.color.set(p.skin);
        if (matByName.mat_elf_dark) matByName.mat_elf_dark.color.set(p.dark);
        if (matByName.mat_elf_gem) {
            matByName.mat_elf_gem.color.set(g);
            setDayEmissive(matByName.mat_elf_gem, g, 0.25);
            setNightEmissive(matByName.mat_elf_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matDark);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matDark));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.022 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.92, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S });
    const cuirassMesh = markNamedPart(makeMesh('char_cuirass', cuirassGeo, matSteel));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const chestMedallionPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const medallionGeo = makeLatheProfile([[0, -0.008 * S], [0.038 * S, -0.008 * S], [0.042 * S, 0], [0.036 * S, 0.008 * S], [0, 0.008 * S]], 16);
    const medallionMesh = makeMesh('chest_filigree_medallion', medallionGeo, matGold);
    medallionMesh.rotation.x = Math.PI * 0.5;
    medallionMesh.position.set(chestMedallionPos[0], trunk.toUpperTorsoY(chestMedallionPos[1]), chestMedallionPos[2]);
    trunk.upperTorsoHost.add(medallionMesh);
    medallionGeo.dispose();
    mountSurfaceDecal('decal_chest_crest', medallionMesh, decalCrest, [0.064 * S, 0.064 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const dorsalPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.004 * S);
    const backCrestPts = [
        [0, -0.095 * S], [0.048 * S, -0.045 * S], [0.072 * S, 0.035 * S], [0.032 * S, 0.088 * S],
        [0, 0.105 * S], [-0.032 * S, 0.088 * S], [-0.072 * S, 0.035 * S], [-0.048 * S, -0.045 * S]
    ];
    const backCrestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(backCrestPts, 0.018 * S, 0.005 * S, { bevelSegments: 2 }), 0.14);
    const backCrest = markNamedPart(makeMesh('dorsal_leaf_crest', backCrestGeo, matGold));
    backCrest.position.set(dorsalPos[0], trunk.toUpperTorsoY(dorsalPos[1]), dorsalPos[2] - 0.004 * S);
    trunk.upperTorsoHost.add(backCrest);
    backCrestGeo.dispose();

    const dorsalGemGeo = makeLatheProfile([[0, -0.014 * S], [0.016 * S, 0], [0, 0.014 * S]], 10);
    const dorsalGem = makeMesh('dorsal_soul_gem', dorsalGemGeo, matGem, false);
    dorsalGem.position.set(dorsalPos[0], trunk.toUpperTorsoY(dorsalPos[1] + 0.018 * S), dorsalPos[2] - 0.015 * S);
    trunk.upperTorsoHost.add(dorsalGem);
    dorsalGemGeo.dispose();

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0],
        [-L.torsoW * 0.42, 0.10 * S, 0],
        { mode: 'cross_chest', clearance: 0.014 * S, strapWidth: 0.038 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    const bandolier = markNamedPart(makeMesh('asym_bandolier_strap', strapGeo, matLeather));
    trunk.torsoPivot.add(bandolier);
    strapGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, 0.32, 0.014 * S);
    const bandolierClasp = makeMesh('bandolier_clasp', makeRoundedBox(0.034 * S, 0.042 * S, 0.018 * S, 0.006 * S, 2, 2.4), matGold);
    bandolierClasp.position.set(claspPos[0], claspPos[1], claspPos[2]);
    bandolierClasp.rotation.set(0, 0.32, -0.52);
    trunk.torsoPivot.add(bandolierClasp);

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('char_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.102 * S, 0, 0.004 * S);
    const buckleFrame = makeMesh('char_belt_buckle', makeRoundedBox(0.064 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.5), matGold);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);

    const buckleGem = makeMesh('belt_buckle_gem', makeRoundedBox(0.028 * S, 0.026 * S, 0.026 * S, 0.007 * S, 2, 2.4), matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.004 * S);
    trunk.torsoPivot.add(buckleGem);

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.35, 0.014 * S);
    const hipPouch = makeMesh('asym_hip_pouch_r', makeRoundedBox(0.056 * S, 0.072 * S, 0.044 * S, 0.012 * S, 2, 2.4), matLeather);
    hipPouch.position.set(pouchPos[0], pouchPos[1] - 0.02 * S, pouchPos[2]);
    hipPouch.rotation.set(0, -1.35, 0);
    trunk.torsoPivot.add(hipPouch);

    const pouchStud = makeMesh('hip_pouch_clasp_r', makeRoundedBox(0.018 * S, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.2), matGold);
    pouchStud.position.set(pouchPos[0] - 0.022 * S, pouchPos[1] - 0.012 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchStud);

    const coattailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(Math.max(hipSlice.rz, 0.10 * S) + 0.016 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-15, 42], z: [-18, 18] }
    });
    const coattailGeo = makeSubdividedSheet(0.24 * S * buildWidth, 0.34 * S, 0.014 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.24,
        curveZ: -0.055 * S, wrapCurvX: 1.4, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('war_skirt_back', coattailGeo, matScarf, {
        boneCount: 2, bonePrefix: 'coattail', axis: 'y', invert: true, parent: coattailPivot
    });
    if (coattailRig.mesh) coattailRig.mesh.receiveShadow = false;
    coattailGeo.dispose();

    const frontTabardGeo = makeSubdividedSheet(0.115 * S * buildWidth, 0.27 * S, 0.012 * S, {
        segX: 4, segY: 5, topWidthRatio: 0.92, bottomWidthRatio: 0.72, curveZ: 0.028 * S, centered: false
    });
    const frontTabard = makeMesh('front_war_tabard', frontTabardGeo, matTunic);
    frontTabard.position.set(0, 0.048 * S, Math.max(hipSlice.rz, 0.10 * S) + 0.018 * S);
    trunk.hipsPivot.add(frontTabard);
    frontTabardGeo.dispose();

    const tabardTrim = makeMesh('front_tabard_trim', makeRoundedBox(0.088 * S * buildWidth, 0.020 * S, 0.018 * S, 0.005 * S, 2, 2.4), matGold);
    tabardTrim.position.set(0, -0.205 * S, Math.max(hipSlice.rz, 0.10 * S) + 0.042 * S);
    trunk.hipsPivot.add(tabardTrim);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeckTop, L.rNeckBot, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.068 * S, 0], [0.088 * S, 0.006 * S], [0.094 * S, 0.036 * S],
        [0.082 * S, 0.044 * S], [0.066 * S, 0.022 * S], [0.068 * S, 0]
    ], 18);
    const neckCollar = makeMesh('elven_neck_collar', collarGeo, matGold);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.032 * S, 0.016 * S, 0.008 * S, 0.005 * S, 2, 2.2);
        const blushMesh = makeMesh(`cheek_blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.010 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]], {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-14, 14], z: [-12, 12] }
        });
        const earPts = [
            [0, 0, 0],
            [sgn * L.earLen * 0.44, 0.022 * S, -0.026 * S],
            [sgn * L.earLen * 0.82, 0.052 * S, -0.054 * S],
            [sgn * L.earLen, 0.072 * S, -0.068 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.024 * S, 0.020 * S, 0.012 * S, 0.003 * S], 10, 8, {
            profile: 'blade_lock', aspect: 0.62, normalHint: [0, 0, 1]
        });
        earPivot.add(markNamedPart(makeMesh(`elf_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        if (side === 'l') {
            const cuffGeo = new THREE.TorusGeometry(0.016 * S, 0.004 * S, 8, 14);
            const earCuff = makeMesh('asym_ear_cuff_l', cuffGeo, matGold);
            earCuff.position.set(sgn * L.earLen * 0.46, 0.024 * S, -0.028 * S);
            earCuff.rotation.set(0.35, -0.52, 0.42);
            earPivot.add(earCuff);
            cuffGeo.dispose();
        }
    }

    const underHelmet = headgearStyle === 'winged_helm' || headgearStyle === 'hood';
    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { hasAhoge: false, underHelmet });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'circlet') {
        const circletPts = [];
        for (let i = -4; i <= 4; i++) {
            const az = i * 24;
            const el = 20 + Math.cos((az * Math.PI) / 180) * 6;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.006 * S);
            circletPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const circletGeo = makeTaperedTube(circletPts, 0.0085 * S, 18, 8, { profile: 'd_trim', aspect: 1.45, normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('elven_circlet_band', circletGeo, matGold)));
        circletGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 26, 0.010 * S);
        const crestPts = [[0, -0.022 * S], [0.024 * S, 0], [0.012 * S, 0.044 * S], [0, 0.062 * S], [-0.012 * S, 0.044 * S], [-0.024 * S, 0]];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.012 * S, 0.003 * S, { bevelSegments: 2 }), 0.14);
        const circletCrest = makeMesh('elven_circlet_crest', crestGeo, matGold);
        circletCrest.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
        trunk.headPivot.add(circletCrest);
        crestGeo.dispose();

        const browGem = makeMesh('circlet_gem', makeRoundedBox(0.018 * S, 0.026 * S, 0.014 * S, 0.005 * S, 2, 2.3), matGem, false);
        browGem.position.set(browPt[0], browPt[1] + L.headH * 0.46 + 0.012 * S, browPt[2] + 0.008 * S);
        trunk.headPivot.add(browGem);
    } else if (headgearStyle === 'winged_helm') {
        const helmGeo = makeHelmetShell(L.headH, {
            style: 'open_face', faceOpenHalfWDeg: 56, faceTopElevDeg: 28,
            crownRidge: 0.024 * S, browPeak: 0.022 * S, expand: 1.09, crownExpand: 1.13
        });
        const helmMesh = markNamedPart(makeMesh('elven_winged_helm', helmGeo, matSteel));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const wingPts = [
            [0, 0], [0.036 * S, 0.016 * S], [0.088 * S, 0.068 * S], [0.118 * S, 0.132 * S],
            [0.072 * S, 0.106 * S], [0.042 * S, 0.074 * S], [0.012 * S, 0.036 * S]
        ];
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.010 * S, 0.003 * S, { bevelSegments: 2 }), 0.14);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const templePt = evalVinylHeadPoint(L.headH, sgn * 72, 22, 0.026 * S);
            const wingMesh = makeMesh(`helm_wing_${side}`, wingGeo, matGold);
            wingMesh.position.set(templePt[0], templePt[1] + L.headH * 0.46, templePt[2]);
            wingMesh.rotation.set(-0.22, sgn > 0 ? Math.PI * 0.36 : Math.PI * 0.64, 0);
            trunk.headPivot.add(wingMesh);
        }
        wingGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 34, 0.032 * S);
        const helmGem = makeMesh('helm_brow_gem', makeRoundedBox(0.020 * S, 0.030 * S, 0.016 * S, 0.005 * S, 2, 2.3), matGem, false);
        helmGem.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
        trunk.headPivot.add(helmGem);
    } else {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'ranger_pointed', faceOpenHalfWDeg: 60, faceTopElevDeg: 26,
            tailLength: 0.24 * S, tailDroop: 0.08 * S, browPeak: 0.018 * S
        });
        const hoodMesh = markNamedPart(makeMesh('elven_ranger_hood', hoodGeo, matTunic));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 32, 0.030 * S);
        const hoodBrooch = makeMesh('hood_brow_clasp', makeRoundedBox(0.026 * S, 0.018 * S, 0.014 * S, 0.004 * S, 2, 2.2), matGold);
        hoodBrooch.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
        trunk.headPivot.add(hoodBrooch);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.041 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matSteel));
        bracerGeo.dispose();

        const bracerFin = makeMesh(`bracer_leaf_fin_${side}`, makeRoundedBox(0.014 * S, 0.11 * S, 0.032 * S, 0.004 * S, 2, 2.4), matGold);
        bracerFin.position.set(sgn * 0.052 * S, -L.lowerArmLen * 0.48, 0);
        arm.lowerAttachFrame.add(bracerFin);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = makeBonePivot(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.034 * S), 0], {
                role: 'pauldron_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.88 + pauldronsTier * 0.10);
            const pH = 0.135 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matSteel));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeRoundedBox(pW * 0.82, 0.018 * S, 0.024 * S, 0.005 * S, 2, 2.4);
            const pTrim = makeMesh(`pauldron_trim_${side}`, trimGeo, matGold);
            pTrim.position.set(sgn * (pW * 0.36), 0.042 * S, 0);
            pTrim.rotation.set(0, 0, -sgn * 0.38);
            pPivot.add(pTrim);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                const finPts = [[0, 0], [0.048 * S, 0.012 * S], [0.095 * S, 0.068 * S], [0.052 * S, 0.072 * S], [0.014 * S, 0.032 * S]];
                const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.014 * S, 0.004 * S, { bevelSegments: 2 }), 0.14);
                const pFin = makeMesh(`pauldron_wing_crest_${side}`, finGeo, matGold);
                pFin.position.set(sgn * (pW * 0.22), 0.046 * S, 0);
                pFin.rotation.set(0, sgn > 0 ? 0 : Math.PI, 0);
                pPivot.add(pFin);
                finGeo.dispose();

                const pGem = makeMesh(`pauldron_gem_${side}`, makeRoundedBox(0.020 * S, 0.024 * S, 0.018 * S, 0.005 * S, 2, 2.3), matGem, false);
                pGem.position.set(sgn * (pW * 0.42), 0.034 * S, 0.036 * S);
                pPivot.add(pGem);
            }
        } else {
            const capGeo = makeCurvedPatch(0.095 * S, 0.105 * S, 0.016 * S, 2.6 / (0.095 * S), 1.4 / (0.105 * S), { oval: 0.78 });
            const capMesh = makeMesh(`shoulder_cap_${side}`, capGeo, matLeather);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.25);
            capMesh.position.set(sgn * 0.022 * S, -0.018 * S, 0);
            arm.upperAttachFrame.add(capMesh);
            capGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matDark, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.072 * S, 0.078 * S, 0.018 * S, 2.2 / (0.072 * S), 1.4 / (0.078 * S), { oval: 0.75 }), 0.12);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matSteel);
        kneeMesh.position.set(0, -0.020 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matDark, hardware: matGold
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    buildHumanoidScarf(torsoSpec, trunk, matScarf, {
        scale: S, side: 'l', tailLen: 0.44 * S, tasselMat: matGold
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.95, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.095 * S, 0.02 * S, -0.02 * S], [0, Math.PI * 0.5, 0.25], {
        accepts: ['weapon_melee']
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [-L.torsoW * 0.22, trunk.toUpperTorsoY(L.torsoH * 0.72), -L.torsoD * 0.50], [0, Math.PI, -0.35], {
        accepts: ['ammo_quiver']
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