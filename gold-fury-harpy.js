// Asset: gold_fury_harpy | Pack: character_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'gold_fury_harpy',
    name: 'Gold Fury Harpy',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.64, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_wings'],
    sceneTags: ['character', 'harpy', 'mythology', 'fantasy', 'boss', 'winged', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gilded_fury', options: ['gilded_fury', 'crimson_valkyrie', 'obsidian_eclipse'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'sun_diadem', options: ['sun_diadem', 'winged_helm', 'crest_plume'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Gilded Fury', values: { colorway: 'gilded_fury', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'sun_diadem', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Swift Harpy', values: { colorway: 'gilded_fury', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'crest_plume', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Matriarch', values: { colorway: 'crimson_valkyrie', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'winged_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Eclipse Fury', values: { colorway: 'obsidian_eclipse', accentColor: '#FF9E2C', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'winged_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Sovereign', values: { colorway: 'crimson_valkyrie', accentColor: '#00E5FF', buildWidth: 0.94, pauldronsTier: 3, headgearStyle: 'sun_diadem', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['harpy_gilded_talons', 'sun_fury_diadem', 'golden_hoard_chest', 'olympian_shrine_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeBonePivot, registerJoint, registerStyleUpdater, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeBackMountWingChain, makeFeatherGeo, buildAvianWingPlumage,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gilded_fury', 'crimson_valkyrie', 'obsidian_eclipse'], 'gilded_fury');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['sun_diadem', 'winged_helm', 'crest_plume'], 'sun_diadem');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        gilded_fury: {
            skin: '#ECC1A1', gold: '#E2B13C', trim: '#4B3424', featherMain: '#F0B93A',
            featherCovert: '#B8323E', featherTip: '#FFF0C2', hair: '#2E2220', talon: '#2E282A', gem: '#FF9E2C'
        },
        crimson_valkyrie: {
            skin: '#F0C7AA', gold: '#D8A438', trim: '#3B2328', featherMain: '#C93B4B',
            featherCovert: '#E6B84C', featherTip: '#FFE7B8', hair: '#262834', talon: '#2A2226', gem: '#FF3B6B'
        },
        obsidian_eclipse: {
            skin: '#D6BED0', gold: '#C99B3E', trim: '#252936', featherMain: '#383E54',
            featherCovert: '#623B8A', featherTip: '#9BB0CC', hair: '#20222E', talon: '#1E2028', gem: '#00E5FF'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.gilded_fury;
    const gemHex = resolveHex(accentColor, pal.gem);

    const wingScale = S * (0.94 + pauldronsTier * 0.06);
    const L = strictLayout({
        S, wingScale,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        humerusLen: 0.32 * wingScale, radiusLen: 0.36 * wingScale, manusLen: 0.30 * wingScale
    });

    const matSkin = makeMat('mat_harpy_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matGold = makeMat('mat_harpy_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matTrim = makeMat('mat_harpy_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matFeatherMain = makeMat('mat_harpy_feather_main', 'primary_surface', {
        color: pal.featherMain, roughness: 0.56, metalness: 0.08, microKind: 'cloth_fold'
    });
    const matFeatherCovert = makeMat('mat_harpy_feather_covert', 'cloth_accent', {
        color: pal.featherCovert, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFeatherTip = makeMat('mat_harpy_feather_tip', 'primary_surface', {
        color: pal.featherTip, roughness: 0.48, metalness: 0.10
    });
    const matHair = makeMat('mat_harpy_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72
    });
    const matTalon = makeMat('mat_harpy_talon', 'stone_mineral', {
        color: pal.talon, roughness: 0.88, metalness: 0.03, microKind: 'horn_bone'
    });
    const matBlush = makeMat('mat_harpy_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.52, metalness: 0.0 });
    const matGem = makeMat('mat_harpy_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matSunDecal = makeCanvasDecal('mat_harpy_sun_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'desert_sunburst', {
            bgColor: '#3B2318', primaryColor: pal.gold, accentColor: gemHex, transparentBg: false
        });
        ctx.strokeStyle = '#FFF0C2';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gilded_fury;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_harpy_skin) matByName.mat_harpy_skin.color.set(p.skin);
        if (matByName.mat_harpy_gold) matByName.mat_harpy_gold.color.set(p.gold);
        if (matByName.mat_harpy_trim) matByName.mat_harpy_trim.color.set(p.trim);
        if (matByName.mat_harpy_feather_main) matByName.mat_harpy_feather_main.color.set(p.featherMain);
        if (matByName.mat_harpy_feather_covert) matByName.mat_harpy_feather_covert.color.set(p.featherCovert);
        if (matByName.mat_harpy_feather_tip) matByName.mat_harpy_feather_tip.color.set(p.featherTip);
        if (matByName.mat_harpy_hair) matByName.mat_harpy_hair.color.set(p.hair);
        if (matByName.mat_harpy_talon) matByName.mat_harpy_talon.color.set(p.talon);
        if (matByName.mat_harpy_gem) {
            matByName.mat_harpy_gem.color.set(g);
            setDayEmissive(matByName.mat_harpy_gem, g, 0.30);
            setNightEmissive(matByName.mat_harpy_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTrim);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('harpy_torso', torsoSpec.makeTorsoGeo(), matTrim));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.90, {
        clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('harpy_tunic', tunicGeo, matFeatherCovert)));
    tunicGeo.dispose();

    const chestPlateGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const chestPlate = markNamedPart(makeMesh('harpy_cuirass', chestPlateGeo, matGold));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    chestPlateGeo.dispose();

    mountSurfaceDecal('chest_sun_medallion', chestPlate, matSunDecal, [0.105 * S, 0.105 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('harpy_belt', beltGeo, matGold)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.003 * S);
    const buckleFrameGeo = makeRoundedBox(0.068 * S, 0.058 * S, 0.020 * S, 0.010 * S, 2, 2.5);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matGold);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.014 * S, 0.008 * S, 2, 2.6);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.009 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Hero Asymmetry 1: Diagonal golden-leather battle bandolier + right-hip treasure pouch
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.55, 0.012 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.15, 0.012 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.034 * S, strapThick: 0.009 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('fury_bandolier', bandolierGeo, matTrim)));
    bandolierGeo.dispose();

    const pouchAnchor = torsoSpec.evalOuterSurfaceAt(0.07 * S, -1.42, 0.022 * S);
    const pouchGeo = makeRoundedBox(0.075 * S, 0.092 * S, 0.056 * S, 0.016 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('gold_hoard_pouch_r', pouchGeo, matTrim));
    pouchMesh.position.set(pouchAnchor[0], pouchAnchor[1] - 0.02 * S, pouchAnchor[2]);
    pouchMesh.rotation.set(0, -0.35, -0.14);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.030 * S, 0.026 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('pouch_clasp_r', pouchClaspGeo, matGold);
    pouchClasp.position.set(0, 0.014 * S, 0.026 * S);
    pouchMesh.add(pouchClasp);
    pouchClaspGeo.dispose();

    // Hero Asymmetry 2: Left-hip feathered battle sash
    const sashAnchor = torsoSpec.evalOuterSurfaceAt(0.06 * S, 1.38, 0.010 * S);
    for (let i = 0; i < 3; i++) {
        const fGeo = makeFeatherGeo((0.18 + i * 0.035) * S, 0.048 * S, 0.010 * S, {
            side: 'l', style: 'plume_phoenix', droop: 0.14
        });
        const fMesh = makeMesh(`hip_plume_l_${i}`, fGeo, i === 1 ? matFeatherMain : matFeatherCovert);
        fMesh.position.set(sashAnchor[0] + i * 0.005 * S, sashAnchor[1] - 0.01 * S, sashAnchor[2] + (i - 1) * 0.024 * S);
        fMesh.rotation.set(Math.PI * 0.46, 0.25 + (i - 1) * 0.22, -0.22);
        trunk.torsoPivot.add(fMesh);
        fGeo.dispose();
    }

    // Neck column + sculpted gilded torc collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarPts = [];
    for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2;
        collarPts.push([Math.sin(ang) * 0.088 * S, trunk.toUpperTorsoY(L.torsoH - 0.012 * S) - Math.cos(ang) * 0.014 * S, Math.cos(ang) * 0.084 * S]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.016 * S, 24, 8, { closed: true, profile: 'd_trim' });
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('gilded_neck_torc', collarGeo, matGold)));
    collarGeo.dispose();

    // Head, Eyes, Facial Features, Hair & Headgear
    const headMesh = markNamedPart(makeMesh('harpy_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.008 * S, 0.006 * S, 2, 2.4);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.002 * S });
        blushGeo.dispose();
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, headgearStyle === 'winged_helm' ? 'knight_parted' : 'mage_waves', matHair, {
        hasAhoge: headgearStyle !== 'winged_helm', underHelmet: headgearStyle === 'winged_helm'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'sun_diadem') {
        const diademPts = [];
        for (let i = 0; i <= 10; i++) {
            const az = -78 + (i / 10) * 156;
            const el = 38 + Math.cos((az * Math.PI) / 156) * 16;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.014 * S);
            diademPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const diademGeo = makeTaperedTube(diademPts, 0.015 * S, 20, 8, { profile: 'd_trim' });
        trunk.headPivot.add(markNamedPart(makeMesh('sun_diadem_band', diademGeo, matGold)));
        diademGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 52, 0.022 * S);
        const crownGemGeo = makeRoundedBox(0.036 * S, 0.048 * S, 0.018 * S, 0.008 * S, 2, 2.6);
        const crownGem = makeMesh('diadem_sun_gem', crownGemGeo, matGem, false);
        crownGem.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
        crownGem.rotation.set(-0.28, 0, 0);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const earPt = evalVinylHeadPoint(L.headH, sgn * 84, 24, 0.012 * S);
            for (let k = 0; k < 2; k++) {
                const wGeo = makeFeatherGeo((0.15 - k * 0.035) * S, 0.042 * S, 0.008 * S, {
                    side: sgn > 0 ? 'l' : 'r', style: 'plume_phoenix', droop: -0.10
                });
                const wMesh = makeMesh(`diadem_wing_${sgn > 0 ? 'l' : 'r'}_${k}`, wGeo, k === 0 ? matGold : matFeatherMain);
                wMesh.position.set(earPt[0], earPt[1] + L.headH * 0.46 - k * 0.022 * S, earPt[2] - k * 0.012 * S);
                wMesh.rotation.set(-0.35 - k * 0.14, Math.PI + sgn * (-0.38 - k * 0.12), sgn * 0.25);
                trunk.headPivot.add(wMesh);
                wGeo.dispose();
            }
        }
    } else if (headgearStyle === 'winged_helm') {
        const helmCfg = { style: 'combat_helm', expand: 1.09, wallThick: 0.016 * S, faceOpenHalfWDeg: 56, browPeak: 0.024 * S };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('harpy_winged_helm', helmGeo, matGold));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 46, 0.036 * S);
        const helmGemGeo = makeRoundedBox(0.032 * S, 0.044 * S, 0.016 * S, 0.007 * S, 2, 2.5);
        const helmGem = makeMesh('helm_brow_gem', helmGemGeo, matGem, false);
        helmGem.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
        helmGem.rotation.set(-0.22, 0, 0);
        trunk.headPivot.add(helmGem);
        helmGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const sidePt = evalVinylHeadPoint(L.headH, sgn * 88, 22, 0.026 * S);
            for (let k = 0; k < 2; k++) {
                const wGeo = makeFeatherGeo((0.17 - k * 0.04) * S, 0.048 * S, 0.010 * S, {
                    side: sgn > 0 ? 'l' : 'r', style: 'seraphim_mecha', droop: -0.12
                });
                const wMesh = makeMesh(`helm_wing_${sgn > 0 ? 'l' : 'r'}_${k}`, wGeo, k === 0 ? matGold : matFeatherTip);
                wMesh.position.set(sidePt[0], sidePt[1] + L.headH * 0.46 - k * 0.026 * S, sidePt[2] - k * 0.015 * S);
                wMesh.rotation.set(-0.42 - k * 0.14, Math.PI + sgn * (-0.32 - k * 0.10), sgn * 0.18);
                trunk.headPivot.add(wMesh);
                wGeo.dispose();
            }
        }
    } else {
        const bandPts = [];
        for (let i = 0; i <= 10; i++) {
            const az = -75 + (i / 10) * 150;
            const pt = evalVinylHeadPoint(L.headH, az, 46, 0.012 * S);
            bandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.012 * S, 18, 8, { profile: 'd_trim' });
        trunk.headPivot.add(markNamedPart(makeMesh('crest_circlet', bandGeo, matGold)));
        bandGeo.dispose();

        for (let i = 0; i < 5; i++) {
            const el = 62 + i * 7;
            const az = i < 2 ? 0 : 180;
            const pt = evalVinylHeadPoint(L.headH, az, Math.min(88, el), 0.014 * S);
            const cGeo = makeFeatherGeo((0.18 + (4 - Math.abs(i - 2)) * 0.025) * S, 0.046 * S, 0.010 * S, {
                side: i % 2 === 0 ? 'l' : 'r', style: 'plume_phoenix', droop: 0.16
            });
            const cMesh = makeMesh(`crown_crest_plume_${i}`, cGeo, i % 2 === 0 ? matFeatherMain : matFeatherCovert);
            cMesh.position.set(pt[0], pt[1] + L.headH * 0.46, pt[2] - i * 0.022 * S);
            cMesh.rotation.set(-0.55 + i * 0.16, Math.PI, 0);
            trunk.headPivot.add(cMesh);
            cGeo.dispose();
        }
    }

    // Back Focal Anchor: Articulated Golden Avian Wings + Dorsal Fury Core
    const wingHubBone = makeBonePivot('wing_hub_pivot', trunk.upperTorsoHost, [
        0, trunk.toUpperTorsoY(L.torsoH * 0.72), -(L.torsoD * 0.5 + 0.018 * S)
    ], {
        role: 'wing_hub', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-12, 12], y: [-15, 15] }
    });

    const harnessGeo = makeRoundedBox(0.16 * S, 0.13 * S, 0.048 * S, 0.016 * S, 2, 2.5);
    const harnessMesh = markNamedPart(makeMesh('wing_dorsal_harness', harnessGeo, matGold));
    harnessMesh.position.set(0, 0, 0.006 * S);
    wingHubBone.add(harnessMesh);
    harnessGeo.dispose();

    const corePivot = makeBonePivot('core_pivot', wingHubBone, [0, 0.005 * S, -0.022 * S], {
        role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-180, 180] }, idleMotion: { spinRpm: 16, spinAxis: 'z' }
    });
    const coreRingGeo = makeRoundedBox(0.068 * S, 0.068 * S, 0.018 * S, 0.014 * S, 2, 2.4);
    const coreRing = makeMesh('fury_core_bezel', coreRingGeo, matTrim);
    corePivot.add(coreRing);
    coreRingGeo.dispose();
    const coreGemGeo = makeRoundedBox(0.044 * S, 0.044 * S, 0.022 * S, 0.012 * S, 2, 2.6);
    const coreGem = markNamedPart(makeMesh('fury_core_gem', coreGemGeo, matGem, false));
    coreGem.position.set(0, 0, -0.006 * S);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    for (const side of ['l', 'r']) {
        const chain = makeBackMountWingChain(side, wingHubBone, {
            space: 'humanoid_back', wingType: 'avian', scale: wingScale,
            scapulaHalfW: 0.072 * S, scapulaY: 0.02 * S, scapulaZ: -0.010 * S,
            humerusLength: L.humerusLen, radiusLength: L.radiusLen, manusLength: L.manusLen,
            foldAmount: 0.16
        });
        buildAvianWingPlumage(chain, {
            primary: matFeatherMain, covert: matFeatherCovert, tip: matFeatherTip, frame: matGold
        }, {
            scale: wingScale, style: 'plume_phoenix',
            scapularCount: 4,
            secondaryCount: pauldronsTier >= 3 ? 7 : 6,
            primaryCount: pauldronsTier >= 3 ? 8 : 7,
            includeLeadingArm: true
        });
    }

    // Avian Tail Plume Fan (Lower Back Focal Anchor)
    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.02 * S, -(L.torsoD * 0.45)], {
        role: 'tail_fan', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-22, 28], y: [-28, 28] }
    });
    const tailHubGeo = makeRoundedBox(0.095 * S, 0.048 * S, 0.044 * S, 0.014 * S, 2, 2.4);
    const tailHub = makeMesh('tail_plume_clasp', tailHubGeo, matGold);
    tailPivot.add(tailHub);
    tailHubGeo.dispose();

    for (let i = -2; i <= 2; i++) {
        const len = (0.34 - Math.abs(i) * 0.038) * S;
        const tfGeo = makeFeatherGeo(len, 0.062 * S, 0.010 * S, {
            side: i >= 0 ? 'l' : 'r', style: 'plume_phoenix', droop: 0.18
        });
        const tfMesh = makeMesh(`tail_plume_${i + 2}`, tfGeo, Math.abs(i) === 1 ? matFeatherCovert : (i === 0 ? matFeatherTip : matFeatherMain));
        tfMesh.position.set(i * 0.014 * S, -0.006 * S, -0.010 * S);
        tfMesh.rotation.set(0.58 + Math.abs(i) * 0.04, Math.PI + i * 0.24, 0);
        tailPivot.add(tfMesh);
        tfGeo.dispose();
    }

    // Arms, Feathered Bracers, Pauldrons & Mitten Hands
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const armletGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.38, yEndFrac: 0.62, clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.005 * S
        });
        arm.upperAttachFrame.add(makeMesh(`armlet_${side}`, armletGeo, matGold));
        armletGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.84, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matGold)));
        bracerGeo.dispose();

        for (let f = 0; f < 2; f++) {
            const wfGeo = makeFeatherGeo((0.12 - f * 0.025) * S, 0.032 * S, 0.007 * S, {
                side, style: 'plume_phoenix', droop: 0.08
            });
            const wfMesh = makeMesh(`bracer_plume_${side}_${f}`, wfGeo, f === 0 ? matFeatherMain : matFeatherCovert);
            wfMesh.position.set(sgn * 0.048 * S, -(0.06 + f * 0.045) * S, -0.012 * S);
            wfMesh.rotation.set(0.35, Math.PI + sgn * -0.45, sgn * 0.20);
            arm.lowerAttachFrame.add(wfMesh);
            wfGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = makeBonePivot(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matGold));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = makeFeatherGeo(0.14 * S, 0.044 * S, 0.009 * S, {
                    side, style: 'seraphim_mecha', droop: -0.10
                });
                const finMesh = makeMesh(`pauldron_wingfin_${side}`, finGeo, matFeatherTip);
                finMesh.position.set(sgn * (pW * 0.42), 0.046 * S, -0.015 * S);
                finMesh.rotation.set(-0.48, Math.PI + sgn * -0.45, sgn * 0.25);
                pPivot.add(finMesh);
                finGeo.dispose();
            }
        }
    }

    // Legs, Armored Greaves & Talon-Clawed Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTrim, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.055 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.06, yEndFrac: 0.44, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`greave_guard_${side}`, greaveGeo, matGold));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const bootHost = footPivot ?? leg.lowerAttachFrame;
        const bootRes = buildStylizedBoot(side, bootHost, {
            leather: matGold, sole: matTalon, hardware: matTrim
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });

        if (bootRes) {
            for (const cIdx of [-1, 0, 1]) {
                const clawPts = [
                    [cIdx * 0.024 * S, 0.024 * S, 0.095 * S],
                    [cIdx * 0.028 * S, 0.020 * S, 0.132 * S],
                    [cIdx * 0.030 * S, 0.011 * S, 0.152 * S]
                ];
                const clawGeo = makeTaperedTube(clawPts, [0.010 * S, 0.007 * S, 0.002 * S], 8, 6);
                const clawMesh = makeMesh(`boot_talon_${side}_${cIdx + 1}`, clawGeo, matTalon);
                bootRes.group.add(clawMesh);
                clawGeo.dispose();
            }
        }
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.08 * S, 0.06 * S, 0.03 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addAutoCollider(animGroup, { name: 'col_harpy_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    const totalWingSpan = Number((2 * (0.072 * S + L.humerusLen + L.radiusLen + L.manusLen)).toFixed(4));

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4)),
            wingSpan: totalWingSpan
        }
    });
}