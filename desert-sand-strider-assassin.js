// Asset: desert_sand_strider_assassin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Desert Sand-Strider Assassin with Asymmetrical Scarf, Hooded Cowl, Bandolier & Nomad Gear
export const meta = {
    id: 'desert_sand_strider_assassin',
    name: 'Desert Sand-Strider Assassin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'assassin', 'ranger', 'desert', 'nomad', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'dune_viper', options: ['dune_viper', 'obsidian_mirage', 'crimson_sirocco'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'assassin_cowl', options: ['assassin_cowl', 'nomad_drape', 'unmasked'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Dune Viper',
            values: { colorway: 'dune_viper', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'assassin_cowl', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Unmasked Scout',
            values: { colorway: 'dune_viper', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'unmasked', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Sirocco Warlord',
            values: { colorway: 'crimson_sirocco', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'assassin_cowl', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Obsidian Mirage',
            values: { colorway: 'obsidian_mirage', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'nomad_drape', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Nomad Drifter',
            values: { colorway: 'crimson_sirocco', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'nomad_drape', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['curved_desert_scimitar', 'nomad_throwing_knives_belt', 'sand_strider_hood_cape', 'arid_oasis_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeSubdividedSheet,
        bakeConvexEdgeHighlight, makeVinylHead, makeHoodShell, mountPivotAtLocal,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, bindAutoSkinByAxis, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['dune_viper', 'obsidian_mirage', 'crimson_sirocco'], 'dune_viper');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['assassin_cowl', 'nomad_drape', 'unmasked'], 'assassin_cowl');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        dune_viper: {
            tunic: '#D8B884', scarf: '#B83B32', leather: '#5A3A22', metal: '#D4A24C',
            steel: '#464E59', skin: '#D9A077', hair: '#262A34', blush: '#E07A68', gem: '#00E5FF'
        },
        obsidian_mirage: {
            tunic: '#2D3442', scarf: '#375B7E', leather: '#1E232C', metal: '#9AA8B8',
            steel: '#333A46', skin: '#CE966E', hair: '#232732', blush: '#D47264', gem: '#00E5FF'
        },
        crimson_sirocco: {
            tunic: '#C9A472', scarf: '#9E2B3B', leather: '#4A2B1F', metal: '#E2AE4B',
            steel: '#3E434C', skin: '#DCAA84', hair: '#3B2820', blush: '#E48070', gem: '#FF9E2C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.dune_viper;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.218 * S,
        headRz: 0.202 * S,
        torsoH: 0.44 * S,
        torsoW: 0.335 * S * buildWidth,
        torsoD: 0.235 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.192 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.094 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_assassin_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.02, aoBottom: 0.80
    });
    const matBlush = makeMat('mat_assassin_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.48, metalness: 0.0
    });
    const matTunic = makeMat('mat_assassin_tunic', 'primary_surface', {
        color: pal.tunic, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matScarf = makeMat('mat_assassin_scarf', 'cloth_accent', {
        color: pal.scarf, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_assassin_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matMetal = makeMat('mat_assassin_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30
    });
    const matSteel = makeMat('mat_assassin_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matHair = makeMat('mat_assassin_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72
    });
    const matGem = makeMat('mat_assassin_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_desert_sunburst_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'desert_sunburst', {
            bgColor: pal.leather,
            primaryColor: pal.metal,
            accentColor: gemHex,
            transparentBg: false
        });
    }, {
        size: 256, clipCircle: true, roughness: 0.36, metalness: 0.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.dune_viper;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_assassin_tunic) matByName.mat_assassin_tunic.color.set(p.tunic);
        if (matByName.mat_assassin_scarf) matByName.mat_assassin_scarf.color.set(p.scarf);
        if (matByName.mat_assassin_leather) matByName.mat_assassin_leather.color.set(p.leather);
        if (matByName.mat_assassin_metal) matByName.mat_assassin_metal.color.set(p.metal);
        if (matByName.mat_assassin_steel) matByName.mat_assassin_steel.color.set(p.steel);
        if (matByName.mat_assassin_skin) matByName.mat_assassin_skin.color.set(p.skin);
        if (matByName.mat_assassin_hair) matByName.mat_assassin_hair.color.set(p.hair);
        if (matByName.mat_assassin_gem) {
            matByName.mat_assassin_gem.color.set(g);
            setDayEmissive(matByName.mat_assassin_gem, g, 0.22);
            setNightEmissive(matByName.mat_assassin_gem, g, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.32);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.205 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.013 * S,
        thickness: 0.015 * S,
        openFrontDeg: 22,
        lapelFlare: 0.012 * S,
        hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_desert_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.88, {
        isArmorPlate: true,
        clearance: 0.008 * S,
        thickness: 0.016 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('char_chest_cuirass', cuirassGeo, matLeather));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, {
        overOuterGarment: true,
        thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_nomad_sash', beltGeo, matScarf)));
    beltGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, -0.58, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.085 * S, 1.12, 0.004 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest',
        clearance: 0.012 * S,
        strapWidth: 0.044 * S,
        strapThick: 0.012 * S,
        inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.003 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.054 * S, 0.022 * S, 0.008 * S, 2, 2.4), 0.10);
    const buckleFrame = makeMesh('char_belt_buckle', buckleFrameGeo, matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.028 * S, 0.024 * S, 0.014 * S, 0.005 * S, 2, 2.5);
    const buckleGem = makeMesh('char_belt_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const hipPouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.32, 0.012 * S);
    const hipPouchGeo = makeRoundedBox(0.056 * S, 0.086 * S, 0.072 * S, 0.012 * S, 2, 2.3);
    const hipPouch = markNamedPart(makeMesh('belt_pouch_mesh_l', hipPouchGeo, matLeather));
    hipPouch.position.set(hipPouchPos[0], hipPouchPos[1] - 0.02 * S, hipPouchPos[2]);
    hipPouch.rotation.set(0, 0.25, 0.08);
    trunk.torsoPivot.add(hipPouch);
    hipPouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.024 * S, 0.020 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('belt_pouch_clasp_l', pouchClaspGeo, matMetal);
    pouchClasp.position.set(0.028 * S, 0.006 * S, 0);
    hipPouch.add(pouchClasp);
    pouchClaspGeo.dispose();

    const chestVialPositions = [
        { y: L.torsoH * 0.68, ang: -0.26, name: 'bandolier_vial_1' },
        { y: L.torsoH * 0.50, ang: 0.14, name: 'bandolier_vial_2' }
    ];
    for (const vp of chestVialPositions) {
        const p = torsoSpec.evalOuterSurfaceAt(vp.y, vp.ang, 0.014 * S);
        const vialGeo = makeLatheProfile([
            [0, -0.028 * S], [0.013 * S, -0.026 * S], [0.015 * S, 0.010 * S],
            [0.010 * S, 0.022 * S], [0.012 * S, 0.030 * S], [0, 0.032 * S]
        ], 10);
        const vial = makeMesh(vp.name, vialGeo, matMetal);
        vial.position.set(p[0], p[1], p[2]);
        vial.rotation.set(0.12, vp.ang, -0.58);
        trunk.torsoPivot.add(vial);
        vialGeo.dispose();
    }

    const coattailGeo = makeSubdividedSheet(0.28 * S * buildWidth, 0.34 * S, 0.014 * S, {
        segX: 8,
        segY: 8,
        topWidthRatio: 0.84,
        bottomWidthRatio: 1.24,
        curveZ: -0.055 * S,
        wrapCurvX: 1.15,
        pleatAmp: 0.008 * S,
        pleatCount: 3,
        centered: false
    });
    const coattailRig = bindAutoSkinByAxis('desert_coattail', coattailGeo, matTunic, {
        boneCount: 2,
        bonePrefix: 'coattail',
        axis: 'y',
        invert: true,
        pinRoot: true,
        parent: trunk.hipsPivot
    });
    coattailRig.group.position.set(0, 0.048 * S, -(pelvisD * 0.5 + 0.018 * S));
    coattailGeo.dispose();

    const backPackPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, Math.PI, 0.018 * S);
    const backHarnessGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.19 * S, 0.056 * S, 0.014 * S, 2, 2.3), 0.10);
    const backHarness = markNamedPart(makeMesh('desert_back_harness', backHarnessGeo, matLeather));
    backHarness.position.set(0, trunk.toUpperTorsoY(backPackPos[1]), backPackPos[2] - 0.018 * S);
    trunk.upperTorsoHost.add(backHarness);
    backHarnessGeo.dispose();

    const medallionGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.056 * S, 0.006 * S], [0.048 * S, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const backMedallion = makeMesh('back_sunburst_medallion', medallionGeo, matMetal);
    backMedallion.rotation.x = -Math.PI * 0.5;
    backMedallion.position.set(0, 0.015 * S, -0.026 * S);
    backHarness.add(backMedallion);
    medallionGeo.dispose();

    mountSurfaceDecal('back_sunburst_decal', backMedallion, matCrestDecal, [0.082 * S, 0.082 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    for (const sgn of [-1, 1]) {
        const scrollTubeGeo = makeLatheProfile([
            [0, -0.105 * S], [0.022 * S, -0.105 * S], [0.024 * S, -0.085 * S],
            [0.021 * S, 0.085 * S], [0.024 * S, 0.105 * S], [0, 0.105 * S]
        ], 12);
        const scrollTube = makeMesh(`back_scroll_tube_${sgn > 0 ? 'l' : 'r'}`, scrollTubeGeo, sgn > 0 ? matSteel : matMetal);
        scrollTube.position.set(sgn * 0.095 * S, 0.01 * S, -0.004 * S);
        scrollTube.rotation.z = sgn * 0.24;
        backHarness.add(scrollTube);
        scrollTubeGeo.dispose();
    }

    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headGeo = makeVinylHead(L.headH, 20);
    const headMesh = markNamedPart(makeMesh('char_head', headGeo, matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye,
            irisColor: gemHex,
            pupilShape: 'round',
            highlightStyle: 'anime_dual',
            showLash: true,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 22,
            elevationDeg: -4,
            normalOffset: -rEye * 0.22
        });

        const blushGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.010 * S, 0.006 * S, 2, 2.4);
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 30,
            elevationDeg: -14,
            normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle,
        mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, {
        hasAhoge: headgearStyle === 'unmasked',
        underHelmet: headgearStyle !== 'unmasked'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle !== 'unmasked') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: headgearStyle === 'nomad_drape' ? 'nomad_drape' : 'assassin_cowl',
            faceOpenHalfWDeg: headgearStyle === 'nomad_drape' ? 56 : 50,
            browOverhang: headgearStyle === 'assassin_cowl' ? 0.024 * S : 0.014 * S,
            tailLength: headgearStyle === 'assassin_cowl' ? 0.14 * S : 0.10 * S
        });
        const hoodMesh = markNamedPart(makeMesh('char_desert_hood', hoodGeo, matTunic));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.018 * S, 0.005 * S, 2, 2.4), 0.12);
        const browClasp = makeMesh('hood_brow_clasp', browClaspGeo, matMetal);
        browClasp.position.set(0, L.headH * 0.77, L.headRz * 1.08);
        browClasp.rotation.x = -0.22;
        trunk.headPivot.add(browClasp);
        browClaspGeo.dispose();

        const browGemGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.010 * S, 0.004 * S, 2, 2.4);
        const browGem = makeMesh('hood_brow_gem', browGemGeo, matGem, false);
        browGem.position.set(0, 0, 0.008 * S);
        browClasp.add(browGem);
        browGemGeo.dispose();
    } else {
        const headbandGeo = makeLatheProfile([
            [L.headRx * 1.03, -0.020 * S], [L.headRx * 1.08, -0.018 * S],
            [L.headRx * 1.08, 0.018 * S], [L.headRx * 1.03, 0.020 * S]
        ], 20, [1.0, 1.0, L.headRz / L.headRx]);
        const headband = markNamedPart(makeMesh('nomad_headband', headbandGeo, matScarf));
        headband.position.set(0, L.headH * 0.66, 0);
        trunk.headPivot.add(headband);
        headbandGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.056 * S,
            rJoint: 0.046 * S,
            rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20,
            lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveWrapGeo = makeConformedLimbCuff(arm, {
            segment: 'upper',
            yStartFrac: 0.20,
            yEndFrac: 0.78,
            clearance: 0.012 * S,
            flareTop: 0.008 * S,
            flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`arm_wrap_${side}`, sleeveWrapGeo, matLeather));
        sleeveWrapGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower',
            yStartFrac: 0.12,
            yEndFrac: 0.86,
            clearance: 0.014 * S,
            flareTop: 0.010 * S,
            flareBot: 0.006 * S
        });
        const bracerMesh = markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather));
        arm.lowerAttachFrame.add(bracerMesh);
        bracerGeo.dispose();

        const vambraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.115 * S, 0.042 * S, 0.006 * S, 2, 2.4), 0.12);
        const vambrace = makeMesh(`vambrace_plate_${side}`, vambraceGeo, matMetal);
        vambrace.position.set(sgn * 0.048 * S, -L.lowerArmLen * 0.48, 0);
        arm.lowerAttachFrame.add(vambrace);
        vambraceGeo.dispose();

        const bracerGemGeo = makeRoundedBox(0.010 * S, 0.024 * S, 0.016 * S, 0.003 * S, 2, 2.4);
        const bracerGem = makeMesh(`bracer_rune_${side}`, bracerGemGeo, matGem, false);
        bracerGem.position.set(sgn * 0.010 * S, 0, 0);
        vambrace.add(bracerGem);
        bracerGemGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        const hasSidePauldron = pauldronsTier >= 3 || (pauldronsTier === 2 && side === 'r');
        if (hasSidePauldron) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge',
                    order: 'XYZ',
                    axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }),
                0.12
            );
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const subW = pW * 0.88;
                const subGeo = bakeConvexEdgeHighlight(
                    makeCurvedPatch(subW, 0.085 * S, 0.016 * S, 2.8 / Math.max(0.05, subW), 1.2 / Math.max(0.05, 0.085 * S), { oval: 0.72 }),
                    0.10
                );
                const subMesh = makeMesh(`pauldron_lamella_${side}`, subGeo, matSteel);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.62);
                subMesh.position.set(sgn * (pW * 0.54), -0.024 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();
            }
        }
    }

    let rightLegRef = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.068 * S,
            rJoint: 0.056 * S,
            rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        if (side === 'r') rightLegRef = leg;

        const relaxedUpperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-48, 48], y: [-24, 24], z: side === 'l' ? [-12, 34] : [-34, 12] }
        };
        registerJoint(leg.upperBone, relaxedUpperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneePadGeo = bakeConvexEdgeHighlight(
            makeCurvedPatch(0.088 * S, 0.082 * S, 0.018 * S, 10.0 / S, 6.0 / S, { oval: 0.75 }),
            0.12
        );
        const kneePad = makeMesh(`knee_pad_${side}`, kneePadGeo, matMetal);
        kneePad.position.set(0, -0.022 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneePadGeo.dispose();

        if (side === 'r') {
            const thighStrapGeo = makeConformedLimbCuff(leg, {
                segment: 'upper',
                yStartFrac: 0.34,
                yEndFrac: 0.64,
                clearance: 0.012 * S,
                flareTop: 0.005 * S,
                flareBot: 0.005 * S
            });
            leg.upperAttachFrame.add(markNamedPart(makeMesh('thigh_holster_strap_r', thighStrapGeo, matScarf)));
            thighStrapGeo.dispose();

            const sheathGeo = makeRoundedBox(0.032 * S, 0.12 * S, 0.048 * S, 0.008 * S, 2, 2.3);
            const sheathMesh = makeMesh('thigh_dagger_sheath_r', sheathGeo, matSteel);
            sheathMesh.position.set(-0.068 * S, -L.upperLegLen * 0.48, 0.012 * S);
            sheathMesh.rotation.z = 0.08;
            leg.upperAttachFrame.add(sheathMesh);
            sheathGeo.dispose();

            const hiltGeo = makeLatheProfile([
                [0, 0], [0.012 * S, 0.004 * S], [0.009 * S, 0.042 * S], [0.016 * S, 0.052 * S], [0, 0.056 * S]
            ], 10);
            const hiltMesh = makeMesh('thigh_dagger_hilt_r', hiltGeo, matMetal);
            hiltMesh.position.set(0, 0.058 * S, 0);
            sheathMesh.add(hiltMesh);
            hiltGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather,
            sole: matSteel,
            hardware: matMetal
        }, {
            leg,
            soleH: L.soleH,
            scale: S,
            hasToeCap: true,
            hasBuckle: true
        });
    }

    const scarf = buildHumanoidScarf(torsoSpec, trunk, matScarf, {
        scale: S,
        side: 'l',
        cowlYFrac: 0.96,
        cowlRadius: 0.044 * S,
        cowlTilt: 0.14,
        hasFrontDrape: true,
        frontDrapeLen: 0.27 * S,
        frontDrapeWidth: 0.092 * S,
        frontClearance: 0.016 * S,
        hasTail: true,
        tailLen: 0.56 * S,
        tailSweepX: 0.16 * S,
        tailFlareZ: -0.14 * S,
        tailWidth: 0.115 * S,
        backClearance: 0.022 * S,
        boneCount: 3,
        bonePrefix: 'scarf',
        pivotName: 'scarf_pivot',
        tasselMat: matMetal
    });

    if (scarf && scarf.evalCowlPoint) {
        const pinPos = scarf.evalCowlPoint(0.72);
        const scarfPinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.016 * S, 0.008 * S, 2, 2.5), 0.12);
        const scarfPin = makeMesh('scarf_brooch_pin', scarfPinGeo, matMetal);
        scarfPin.position.set(pinPos[0], pinPos[1], pinPos[2] + 0.012 * S);
        scarfPin.rotation.set(0, 0.65, Math.PI * 0.25);
        trunk.upperTorsoHost.add(scarfPin);
        scarfPinGeo.dispose();

        const pinGemGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.010 * S, 0.004 * S, 2, 2.4);
        const pinGem = makeMesh('scarf_brooch_gem', pinGemGeo, matGem, false);
        pinGem.position.set(0, 0, 0.007 * S);
        scarfPin.add(pinGem);
        pinGemGeo.dispose();
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [0.06 * S, trunk.toUpperTorsoY(L.torsoH * 0.72), -L.torsoD * 0.56], [0, Math.PI, -0.22], {
        accepts: ['ammo_quiver', 'weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.10 * S, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small', 'tome']
    });
    if (rightLegRef) {
        addSocket('thigh_holster_r', rightLegRef.upperBone, [-0.08 * S, -L.upperLegLen * 0.48, 0.02 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee', 'weapon_ranged']
        });
    }

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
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