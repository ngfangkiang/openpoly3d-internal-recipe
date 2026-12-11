// Asset: elf_archer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Elf Archer (4.2-4.5 head ratio, articulated elven ears, layered ranger tunic & scarf)
// Hardware: biped_humanoid (lite_11 / standard_15), hand_l/r + head_top + back_mount + quiver_slot + thigh_holster_r

export const meta = {
    id: 'elf_archer',
    name: 'Elf Archer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'elf', 'archer', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sylvan_emerald', options: ['sylvan_emerald', 'autumn_gold', 'moonlight_silver'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'circlet', options: ['circlet', 'ranger_hood', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sylvan Sentinel', values: { colorway: 'sylvan_emerald', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'circlet', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Nimble Scout', values: { colorway: 'sylvan_emerald', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Highland Warden', values: { colorway: 'autumn_gold', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'ranger_hood', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Tracker', values: { colorway: 'moonlight_silver', accentColor: '#00E5FF', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'ranger_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Autumn Archer', values: { colorway: 'autumn_gold', accentColor: '#FF9E2C', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'circlet', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['elven_longbow', 'elven_arrow_quiver', 'sylvan_ranger_cloak', 'elven_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeHoodShell, evalVinylHeadPoint, makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand,
        buildStylizedBoot, buildHumanoidScarf, makeCanvasDecal, drawCivilizationMotif, mountSurfaceDecal,
        snapToSurface, registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sylvan_emerald', 'autumn_gold', 'moonlight_silver'], 'sylvan_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['circlet', 'ranger_hood', 'none'], 'circlet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        sylvan_emerald: {
            tunic: '#2E6F40', scarf: '#3B8C5A', under: '#24362B', leather: '#5A3A22',
            sole: '#2E221A', metal: '#D4A24C', skin: '#F5CEB2', hair: '#E6C97A',
            blush: '#FF8A80', gem: '#3FB950', iris: '#2E9E5B'
        },
        autumn_gold: {
            tunic: '#A64B2A', scarf: '#C96A3B', under: '#3A2820', leather: '#4D321E',
            sole: '#2A1F18', metal: '#E0B24C', skin: '#F3C7A8', hair: '#7D3C24',
            blush: '#FF8A80', gem: '#FF9E2C', iris: '#D47A2C'
        },
        moonlight_silver: {
            tunic: '#2C3E58', scarf: '#3F5A7A', under: '#1E2634', leather: '#333A46',
            sole: '#1D222B', metal: '#B8C4D0', skin: '#EFE0D6', hair: '#DCE6F2',
            blush: '#F29AA8', gem: '#00E5FF', iris: '#38B6FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.sylvan_emerald;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.33 * S * buildWidth,
        torsoD: 0.23 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.19 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        earLen: 0.135 * S
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_char_blush', 'organic_skin', { color: pal.blush, roughness: 0.50, metalness: 0.0 });
    const matTunic = makeMat('mat_char_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarf = makeMat('mat_char_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matUnder = makeMat('mat_char_under', 'primary_surface', { color: pal.under, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matSole = makeMat('mat_char_sole', 'secondary_trim', { color: pal.sole, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matMetal = makeMat('mat_char_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_char_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalCrestMat = makeCanvasDecal('decal_elven_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.tunic,
            primaryColor: pal.metal,
            accentColor: gemHex,
            transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sylvan_emerald;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_char_tunic) matByName.mat_char_tunic.color.set(p.tunic);
        if (matByName.mat_char_scarf) matByName.mat_char_scarf.color.set(p.scarf);
        if (matByName.mat_char_under) matByName.mat_char_under.color.set(p.under);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_sole) matByName.mat_char_sole.color.set(p.sole);
        if (matByName.mat_char_metal) matByName.mat_char_metal.color.set(p.metal);
        if (matByName.mat_char_hair) matByName.mat_char_hair.color.set(p.hair);
        if (matByName.mat_char_skin) matByName.mat_char_skin.color.set(p.skin);
        if (matByName.mat_char_gem) {
            matByName.mat_char_gem.color.set(g);
            setDayEmissive(matByName.mat_char_gem, g, 0.25);
            setNightEmissive(matByName.mat_char_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.066 * S * 1.32);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.195 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matUnder);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matUnder));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.015 * S, openFrontDeg: 18, lapelFlare: 0.012 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const jerkinGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.42, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const jerkinMesh = markNamedPart(makeMesh('char_leather_jerkin', jerkinGeo, matLeather));
    jerkinMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(jerkinMesh);
    jerkinGeo.dispose();

    const chestBossPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.003 * S);
    const rMedallion = 0.042 * S;
    const medallionGeo = makeLatheProfile([
        [0, -0.008 * S], [rMedallion, -0.008 * S], [rMedallion * 1.04, 0.002 * S],
        [rMedallion * 0.92, 0.010 * S], [0, 0.010 * S]
    ], 16);
    medallionGeo.rotateX(Math.PI * 0.5);
    const medallionMesh = markNamedPart(makeMesh('char_chest_medallion', medallionGeo, matMetal));
    medallionMesh.position.set(chestBossPos[0], trunk.toUpperTorsoY(chestBossPos[1]), chestBossPos[2]);
    trunk.upperTorsoHost.add(medallionMesh);
    medallionGeo.dispose();
    const crestDia = rMedallion * 1.62;
    mountSurfaceDecal('decal_elven_crest', medallionMesh, decalCrestMat, [crestDia, crestDia], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.003 * S);
    const leafBucklePts = [
        [0, 0.030 * S], [0.026 * S, 0.014 * S], [0.032 * S, 0],
        [0.022 * S, -0.022 * S], [0, -0.030 * S], [-0.022 * S, -0.022 * S],
        [-0.032 * S, 0], [-0.026 * S, 0.014 * S]
    ];
    const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafBucklePts, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }), 0.12);
    const buckleMesh = makeMesh('char_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const beltGemGeo = makeRoundedBox(0.020 * S, 0.024 * S, 0.014 * S, 0.007 * S, 2, 2.4);
    const beltGem = makeMesh('char_belt_gem', beltGemGeo, matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    const bandStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.72, 0.012 * S);
    const bandEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.12, 0.014 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.018 * S, strapWidth: 0.034 * S, strapThick: 0.011 * S
    });
    const bandolierMesh = markNamedPart(makeMesh('char_bandolier', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolierMesh);
    bandolierGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, 0.34, 0.022 * S);
    const claspMesh = makeMesh('bandolier_clasp', makeRoundedBox(0.028 * S, 0.032 * S, 0.016 * S, 0.005 * S, 2, 2.4), matMetal);
    claspMesh.position.set(claspPos[0], claspPos[1], claspPos[2]);
    claspMesh.rotation.set(0, 0.34, -0.58);
    trunk.torsoPivot.add(claspMesh);

    const vialPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.44, -0.18, 0.024 * S);
    const vialMesh = makeMesh('bandolier_vial', makeRoundedBox(0.018 * S, 0.034 * S, 0.018 * S, 0.007 * S, 2, 2.4), matGem, false);
    vialMesh.position.set(vialPos[0], vialPos[1], vialPos[2]);
    vialMesh.rotation.set(0, -0.18, -0.46);
    trunk.torsoPivot.add(vialMesh);

    const pouchLPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.38, 0.012 * S);
    const pouchL = markNamedPart(makeMesh('hip_pouch_l', makeRoundedBox(0.056 * S, 0.082 * S, 0.072 * S, 0.014 * S, 2, 2.4), matLeather));
    pouchL.position.set(pouchLPos[0] + 0.012 * S, pouchLPos[1] - 0.025 * S, pouchLPos[2]);
    pouchL.rotation.set(0, 0.14, 0.12);
    trunk.hipsPivot.add(pouchL);
    const pouchLStud = makeMesh('hip_pouch_l_clasp', makeRoundedBox(0.016 * S, 0.018 * S, 0.018 * S, 0.004 * S, 2, 2.4), matMetal);
    pouchLStud.position.set(pouchLPos[0] + 0.038 * S, pouchLPos[1] - 0.016 * S, pouchLPos[2] + 0.008 * S);
    trunk.hipsPivot.add(pouchLStud);

    const backTailGeo = makeCurvedPatch(0.24 * S * buildWidth, 0.24 * S, 0.016 * S, 2.2 / Math.max(0.1, 0.24 * S), 0.9 / Math.max(0.1, 0.24 * S), { oval: 0.35 });
    const backTail = markNamedPart(makeMesh('tunic_tail_back', backTailGeo, matTunic));
    backTail.position.set(0, -0.075 * S, -(pelvisD * 0.5 + 0.018 * S));
    backTail.rotation.set(0.24, Math.PI, 0);
    trunk.hipsPivot.add(backTail);
    backTailGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sideTailGeo = makeCurvedPatch(0.11 * S, 0.20 * S, 0.014 * S, 1.8 / Math.max(0.05, 0.11 * S), 0.7 / Math.max(0.05, 0.20 * S), { oval: 0.42 });
        const sideTail = makeMesh(`tunic_tail_${side}`, sideTailGeo, matScarf);
        sideTail.position.set(sgn * (pelvisW * 0.48 + 0.008 * S), -0.058 * S, -0.018 * S);
        sideTail.rotation.set(0.08, sgn * Math.PI * 0.48, -sgn * 0.16);
        trunk.hipsPivot.add(sideTail);
        sideTailGeo.dispose();
    }

    const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, Math.PI, 0.006 * S);
    const backHarnessGeo = makeRoundedBox(0.11 * S, 0.12 * S, 0.022 * S, 0.008 * S, 2, 2.4);
    const backHarness = markNamedPart(makeMesh('back_quiver_harness', backHarnessGeo, matLeather));
    backHarness.position.set(backPlatePos[0], trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2] - 0.004 * S);
    trunk.upperTorsoHost.add(backHarness);
    backHarnessGeo.dispose();

    const backRingGeo = makeLatheProfile([
        [0, -0.006 * S], [0.032 * S, -0.006 * S], [0.035 * S, 0.004 * S], [0, 0.004 * S]
    ], 14);
    backRingGeo.rotateX(Math.PI * 0.5);
    const backRing = makeMesh('back_harness_emblem', backRingGeo, matMetal);
    backRing.position.set(backPlatePos[0], trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2] - 0.014 * S);
    trunk.upperTorsoHost.add(backRing);
    backRingGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.060 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const rCollar = 0.072 * S;
    const collarGeo = makeLatheProfile([
        [0, 0], [rCollar * 1.12, 0], [rCollar * 1.18, 0.022 * S],
        [rCollar * 0.96, 0.044 * S], [rCollar * 0.80, 0.042 * S], [0, 0.042 * S]
    ], 16);
    const collarMesh = makeMesh('neck_collar', collarGeo, matTunic);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: pal.iris, highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
        const blushGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.010 * S, 0.005 * S, 2, 2.5);
        const blushMesh = makeMesh(`blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earRoot = evalVinylHeadPoint(L.headH, sgn * 88, -4, -0.014 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earRoot[0], L.headH * 0.46 + earRoot[1], earRoot[2]], {
            role: 'ear_emote', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-14, 14], z: [-12, 12] }
        });
        const earOffset = makeOffsetGroup(earPivot, `ear_${side}_offset`, { rot: [0, -sgn * 0.14, sgn * 0.12] });
        const earPts = [
            [0, 0, 0],
            [sgn * L.earLen * 0.36, L.earLen * 0.10, -L.earLen * 0.14],
            [sgn * L.earLen * 0.74, L.earLen * 0.24, -L.earLen * 0.30],
            [sgn * L.earLen, L.earLen * 0.38, -L.earLen * 0.42]
        ];
        const earGeo = makeTaperedTube(earPts, [0.024 * S, 0.022 * S, 0.013 * S, 0.003 * S], 10, 8, {
            profile: 'blade_lock', aspect: 0.58, normalHint: [0, 0, 1]
        });
        earOffset.add(markNamedPart(makeMesh(`elf_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        const cuffGeo = makeRoundedBox(0.012 * S, 0.024 * S, 0.018 * S, 0.004 * S, 2, 2.4);
        const cuffMesh = makeMesh(`ear_cuff_${side}`, cuffGeo, matMetal);
        cuffMesh.position.set(sgn * L.earLen * 0.46, L.earLen * 0.14, -L.earLen * 0.18);
        cuffMesh.rotation.set(0, sgn * 0.36, sgn * 0.32);
        earOffset.add(cuffMesh);
        cuffGeo.dispose();
    }

    const hair = buildStylizedHairstyle(L.headH, 'ponytail', matHair, {
        hasAhoge: headgearStyle !== 'ranger_hood',
        underHelmet: headgearStyle === 'ranger_hood',
        claspMat: matMetal
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'circlet') {
        const bandPts = [];
        for (let i = 0; i <= 10; i++) {
            const az = -76 + (i / 10) * 152;
            const el = 23 + (1 - Math.abs(az) / 76) * 6;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.012 * S);
            bandPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const circletGeo = makeTaperedTube(bandPts, [0.006 * S, 0.008 * S, 0.010 * S, 0.008 * S, 0.006 * S], 16, 8, {
            profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0]
        });
        trunk.headPivot.add(markNamedPart(makeMesh('elven_circlet_band', circletGeo, matMetal)));
        circletGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 29, 0.018 * S);
        const crestPts = [
            [0, 0.036 * S], [0.022 * S, 0.010 * S], [0.014 * S, -0.022 * S],
            [0, -0.032 * S], [-0.014 * S, -0.022 * S], [-0.022 * S, 0.010 * S]
        ];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }), 0.14);
        const crestMesh = makeMesh('elven_circlet_crest', crestGeo, matMetal);
        crestMesh.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        crestMesh.rotation.set(-0.22, 0, 0);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        const circletGem = makeMesh('elven_circlet_gem', makeRoundedBox(0.014 * S, 0.022 * S, 0.012 * S, 0.005 * S, 2, 2.4), matGem, false);
        circletGem.position.set(browPt[0], L.headH * 0.46 + browPt[1] - 0.002 * S, browPt[2] + 0.008 * S);
        trunk.headPivot.add(circletGem);
    } else if (headgearStyle === 'ranger_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'ranger_pointed', expand: 1.15, crownExpand: 1.17, sideExpand: 1.14,
            faceOpenHalfWDeg: 56, browPeak: 0.028 * S, tailLength: 0.18 * S
        });
        const hoodMesh = markNamedPart(makeMesh('elven_ranger_hood', hoodGeo, matTunic));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const hoodBrooch = makeMesh('hood_throat_brooch', makeRoundedBox(0.028 * S, 0.028 * S, 0.016 * S, 0.006 * S, 2, 2.4), matMetal);
        hoodBrooch.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.006 * S), 0.088 * S);
        trunk.upperTorsoHost.add(hoodBrooch);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matUnder, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.06, yEndFrac: 0.62, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.010 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_${side}`, sleeveGeo, matTunic));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        if (side === 'l') {
            const guardGeo = makeRoundedBox(0.024 * S, L.lowerArmLen * 0.62, 0.046 * S, 0.008 * S, 2, 2.4);
            const guardPlate = makeMesh('archery_armguard_plate', guardGeo, matMetal);
            guardPlate.position.set(0.046 * S, -L.lowerArmLen * 0.50, 0.012 * S);
            arm.lowerAttachFrame.add(guardPlate);
            guardGeo.dispose();

            const guardGem = makeMesh('armguard_gem', makeRoundedBox(0.014 * S, 0.022 * S, 0.014 * S, 0.005 * S, 2, 2.4), matGem, false);
            guardGem.position.set(0.056 * S, -L.lowerArmLen * 0.44, 0.014 * S);
            arm.lowerAttachFrame.add(guardGem);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.115 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.13 * S, 0.020 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.13 * S), { oval: 0.78 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.72, 0.085 * S, 0.014 * S, 2.6 / Math.max(0.05, pW), 1.2 / Math.max(0.05, 0.085 * S), { oval: 0.85 }), 0.14);
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matMetal);
            trimMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            trimMesh.position.set(sgn * (pW * 0.28), 0.034 * S, 0);
            pPivot.add(trimMesh);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                const tierGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.88, 0.105 * S, 0.016 * S, 2.4 / Math.max(0.05, pW), 1.3 / Math.max(0.05, 0.105 * S), { oval: 0.72 }), 0.12);
                const tierMesh = makeMesh(`pauldron_leaf_${side}`, tierGeo, matTunic);
                tierMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.56);
                tierMesh.position.set(sgn * (pW * 0.48), -0.010 * S, 0);
                pPivot.add(tierMesh);
                tierGeo.dispose();
            }
        }
    }

    let legR = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUnder, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        if (side === 'r') legR = leg;
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-48, 48], y: [-24, 24], z: [-28, 28] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.072 * S, 0.078 * S, 0.016 * S, 10.0 / Math.max(0.05, S), 6.0 / Math.max(0.05, S), { oval: 0.76 }), 0.12);
        const kneeMesh = makeMesh(`knee_pad_${side}`, kneeGeo, matMetal);
        kneeMesh.position.set(0, -0.015 * S, 0.054 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        if (side === 'r') {
            const strapGeo = makeConformedLimbCuff(leg, {
                segment: 'upper', yStartFrac: 0.36, yEndFrac: 0.56, clearance: 0.014 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
            });
            leg.upperAttachFrame.add(makeMesh('thigh_holster_strap', strapGeo, matLeather));
            strapGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    buildHumanoidScarf(torsoSpec, trunk, matScarf, { scale: S, side: 'l', tasselMat: matMetal });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [
        -0.075 * S * buildWidth, trunk.toUpperTorsoY(L.torsoH * 0.62), -(L.torsoD * 0.54 + 0.024 * S)
    ], [0, Math.PI, -0.32], {
        accepts: ['ammo_quiver']
    });
    if (legR) {
        addSocket('thigh_holster_r', legR.upperBone, [-0.076 * S, -L.upperLegLen * 0.45, 0], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee']
        });
    }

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