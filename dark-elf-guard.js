// Asset: dark_elf_guard | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Dark Elf Citadel Sentinel with articulated armor, pointed ears, headgear modes, and blind-plug sockets.

export const meta = {
    id: 'dark_elf_guard',
    name: 'Dark Elf Guard',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'dark_elf', 'guard', 'elven', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_sentinel', options: ['obsidian_sentinel', 'crimson_drow', 'silver_nightwatch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.02, min: 0.90, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'open_helm', options: ['circlet', 'open_helm', 'shadow_hood'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Sentinel', values: { colorway: 'obsidian_sentinel', accentColor: '', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'open_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Scout Guard', values: { colorway: 'silver_nightwatch', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'circlet', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Citadel Warden', values: { colorway: 'crimson_drow', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'open_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Watch', values: { colorway: 'obsidian_sentinel', accentColor: '#B34DFF', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'shadow_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Veiled Captain', values: { colorway: 'crimson_drow', accentColor: '#FF3B6B', buildWidth: 1.08, pauldronsTier: 3, headgearStyle: 'circlet', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['drow_obsidian_halberd', 'elven_kite_shield', 'dark_elf_lantern_post', 'underdark_citadel_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHoodShell,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        buildStylizedHairstyle, makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand,
        buildStylizedBoot, buildHumanoidCape, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_sentinel', 'crimson_drow', 'silver_nightwatch'], 'obsidian_sentinel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.02);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['circlet', 'open_helm', 'shadow_hood'], 'open_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        obsidian_sentinel: {
            armor: '#2E3240', cloth: '#422E63', leather: '#26242E', trim: '#A6B2C2',
            skin: '#7A7288', blush: '#9D7B9E', hair: '#DCE2EC', gem: '#B34DFF'
        },
        crimson_drow: {
            armor: '#36333E', cloth: '#7E243B', leather: '#312328', trim: '#CFA052',
            skin: '#827890', blush: '#A87890', hair: '#E5E8F0', gem: '#FF3B6B'
        },
        silver_nightwatch: {
            armor: '#444E62', cloth: '#254C60', leather: '#242A34', trim: '#BCC8D8',
            skin: '#868BA0', blush: '#968CB0', hair: '#E8EFF7', gem: '#00E5FF'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.obsidian_sentinel;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_drow_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_drow_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.0 });
    const matCloth = makeMat('mat_drow_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_drow_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matArmor = makeMat('mat_drow_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.30, metalness: 0.54, microKind: 'metal', hdrMetalness: 0.88, hdrClearcoat: 0.25
    });
    const matTrim = makeMat('mat_drow_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, microKind: 'metal', hdrMetalness: 0.92, hdrClearcoat: 0.35
    });
    const matHair = makeMat('mat_drow_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_drow_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_drow_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.armor,
            primaryColor: pal.trim,
            accentColor: gemHex,
            transparentBg: false
        });
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.45,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.15,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_sentinel;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_drow_skin) matByName.mat_drow_skin.color.set(p.skin);
        if (matByName.mat_drow_blush) matByName.mat_drow_blush.color.set(p.blush);
        if (matByName.mat_drow_cloth) matByName.mat_drow_cloth.color.set(p.cloth);
        if (matByName.mat_drow_leather) matByName.mat_drow_leather.color.set(p.leather);
        if (matByName.mat_drow_armor) matByName.mat_drow_armor.color.set(p.armor);
        if (matByName.mat_drow_trim) matByName.mat_drow_trim.color.set(p.trim);
        if (matByName.mat_drow_hair) matByName.mat_drow_hair.color.set(p.hair);
        if (matByName.mat_drow_gem) {
            matByName.mat_drow_gem.color.set(g);
            setDayEmissive(matByName.mat_drow_gem, g, 0.28);
            setNightEmissive(matByName.mat_drow_gem, g, 1.45);
        }
        if (matByName.mat_drow_crest_decal) {
            setDayEmissive(matByName.mat_drow_crest_decal, g, 0.15);
            setNightEmissive(matByName.mat_drow_crest_decal, g, 0.85);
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
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.93, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('char_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.102 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.022 * S, 0.008 * S, 2, 2.4), 0.12);
    const buckle = makeMesh('belt_buckle', buckleGeo, matTrim);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const beltGemGeo = makeLatheProfile([
        [0, -0.014 * S], [0.016 * S, 0], [0, 0.014 * S]
    ], 6);
    const beltGem = makeMesh('belt_gem', beltGemGeo, matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    beltGem.rotation.x = Math.PI * 0.5;
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    const chestMedPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.006 * S);
    const rMedallion = 0.044 * S;
    const medGeo = makeLatheProfile([
        [0, -0.010 * S], [rMedallion, -0.010 * S], [rMedallion, 0.008 * S],
        [rMedallion * 0.86, 0.012 * S], [0, 0.012 * S]
    ], 16);
    const chestMedallion = makeMesh('chest_medallion', medGeo, matTrim);
    chestMedallion.position.set(chestMedPos[0], trunk.toUpperTorsoY(chestMedPos[1]), chestMedPos[2]);
    chestMedallion.rotation.x = Math.PI * 0.5;
    trunk.upperTorsoHost.add(chestMedallion);
    medGeo.dispose();

    const medDecalSize = rMedallion * 1.62;
    mountSurfaceDecal('chest_crest_decal', chestMedallion, matCrestDecal, [medDecalSize, medDecalSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: trunk.upperTorsoHost
    });

    const backCrestPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.005 * S);
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.16 * S, 0.024 * S, 0.008 * S, 2, 2.3, 0.76), 0.10);
    const backSpine = makeMesh('back_spine_crest', spineGeo, matTrim);
    backSpine.position.set(backCrestPos[0], trunk.toUpperTorsoY(backCrestPos[1]), backCrestPos[2]);
    trunk.upperTorsoHost.add(backSpine);
    spineGeo.dispose();

    const backGemGeo = makeRoundedBox(0.026 * S, 0.046 * S, 0.016 * S, 0.006 * S, 2, 2.2);
    const backGem = makeMesh('back_rune_gem', backGemGeo, matGem, false);
    backGem.position.set(backCrestPos[0], trunk.toUpperTorsoY(backCrestPos[1] + 0.02 * S), backCrestPos[2] - 0.012 * S);
    trunk.upperTorsoHost.add(backGem);
    backGemGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, Math.PI * 0.34, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -Math.PI * 0.48, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('chest_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -Math.PI * 0.56, 0.012 * S);
    const pouchGeo = makeRoundedBox(0.044 * S, 0.078 * S, 0.068 * S, 0.012 * S, 2, 2.3);
    const hipPouchR = makeMesh('hip_pouch_r', pouchGeo, matLeather);
    hipPouchR.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    hipPouchR.rotation.z = -0.14;
    trunk.torsoPivot.add(hipPouchR);
    pouchGeo.dispose();

    const claspGeo = makeRoundedBox(0.016 * S, 0.024 * S, 0.026 * S, 0.004 * S, 2, 2.2);
    const pouchClasp = makeMesh('hip_pouch_clasp', claspGeo, matTrim);
    pouchClasp.position.set(pouchPos[0] - 0.022 * S, pouchPos[1] + 0.008 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    claspGeo.dispose();

    const frogPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, Math.PI * 0.56, 0.010 * S);
    const frogGeo = makeRoundedBox(0.030 * S, 0.064 * S, 0.042 * S, 0.008 * S, 2, 2.2);
    const hipFrogL = makeMesh('hip_frog_l', frogGeo, matTrim);
    hipFrogL.position.set(frogPos[0], frogPos[1], frogPos[2]);
    trunk.torsoPivot.add(hipFrogL);
    frogGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.14 * S, 0.018 * S, 1.4 / (0.11 * S), 0.6 / (0.14 * S), { oval: 0.45 }), 0.10);
        const tasset = makeMesh(`hip_tasset_${side}`, tassetGeo, matArmor);
        tasset.position.set(sgn * (hipSlice.rx + 0.022 * S), -0.015 * S, 0.015 * S);
        tasset.rotation.set(0.08, sgn * Math.PI * 0.44, -sgn * 0.16);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }

    const rNeck = 0.056 * S;
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(rNeck, 0.064 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0.062 * S, -0.026 * S], [0.096 * S, -0.022 * S], [0.084 * S, 0.026 * S],
        [0.066 * S, 0.024 * S], [0.062 * S, -0.026 * S]
    ], 18);
    const gorgetMesh = markNamedPart(makeMesh('armor_gorget', gorgetGeo, matTrim));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.008 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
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
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.010 * S, 0.005 * S, 2, 2.2);
        const blushMesh = makeMesh(`blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 29, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: 'chiseled_bridge',
        mouthStyle: 'stoic_line'
    });

    const earOutScale = headgearStyle === 'shadow_hood' ? 0.86 : 1.0;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eBase = evalVinylHeadPoint(L.headH, sgn * 88, -3, -0.014 * S);
        const earPts = [
            [eBase[0], eBase[1] + L.headH * 0.46, eBase[2]],
            [eBase[0] + sgn * 0.055 * S * earOutScale, eBase[1] + L.headH * 0.46 + 0.016 * S, eBase[2] - 0.024 * S],
            [eBase[0] + sgn * 0.118 * S * earOutScale, eBase[1] + L.headH * 0.46 + 0.044 * S, eBase[2] - 0.058 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.022 * S, 0.015 * S, 0.004 * S], 10, 8, {
            profile: 'blade_lock', aspect: 0.55, normalHint: [0, 1, 0]
        });
        trunk.headPivot.add(markNamedPart(makeMesh(`elven_ear_${tag}`, earGeo, matSkin)));
        earGeo.dispose();

        const cuffGeo = new THREE.TorusGeometry(0.015 * S, 0.004 * S, 6, 12);
        const earCuff = makeMesh(`ear_cuff_${tag}`, cuffGeo, matTrim);
        earCuff.position.set(earPts[1][0], earPts[1][1], earPts[1][2]);
        earCuff.rotation.set(0.3, sgn * 0.4, sgn * 1.1);
        trunk.headPivot.add(earCuff);
        cuffGeo.dispose();
    }

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        underHelmet: headgearStyle !== 'circlet',
        showCap: headgearStyle !== 'shadow_hood',
        hasAhoge: headgearStyle === 'circlet'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'open_helm') {
        const helmCfg = {
            style: 'open_face',
            faceOpenHalfWDeg: 52,
            faceTopElevDeg: 26,
            browPeak: 0.020 * S,
            browOverhang: 0.016 * S,
            crownRidge: 0.024 * S,
            cheekDropDeg: 24,
            napeFlare: 0.016 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('elven_open_helm', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 26, 0.032 * S);
        const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.072 * S, 0.022 * S, 0.006 * S, 2, 2.2, 0.62), 0.12);
        const browCrest = makeMesh('helm_brow_crest', crestGeo, matTrim);
        browCrest.position.set(browPt[0], browPt[1] + L.headH * 0.46 + 0.024 * S, browPt[2] + 0.008 * S);
        browCrest.rotation.x = -0.22;
        trunk.headPivot.add(browCrest);
        crestGeo.dispose();

        const hGemGeo = makeRoundedBox(0.018 * S, 0.032 * S, 0.014 * S, 0.005 * S, 2, 2.2);
        const helmGem = makeMesh('helm_forehead_gem', hGemGeo, matGem, false);
        helmGem.position.set(browPt[0], browPt[1] + L.headH * 0.46 + 0.016 * S, browPt[2] + 0.018 * S);
        trunk.headPivot.add(helmGem);
        hGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const wBase = evalVinylHeadPoint(L.headH, sgn * 72, 18, 0.024 * S);
            const wingPts = [
                [wBase[0], wBase[1] + L.headH * 0.46, wBase[2]],
                [wBase[0] + sgn * 0.042 * S, wBase[1] + L.headH * 0.46 + 0.045 * S, wBase[2] - 0.055 * S],
                [wBase[0] + sgn * 0.068 * S, wBase[1] + L.headH * 0.46 + 0.115 * S, wBase[2] - 0.125 * S]
            ];
            const wingGeo = makeTaperedTube(wingPts, [0.018 * S, 0.014 * S, 0.004 * S], 10, 6, {
                profile: 'blade_lock', aspect: 0.42, normalHint: [0, 1, 0]
            });
            trunk.headPivot.add(makeMesh(`helm_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matTrim));
            wingGeo.dispose();
        }
    } else if (headgearStyle === 'shadow_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl',
            faceOpenHalfWDeg: 54,
            faceTopElevDeg: 24,
            browPeak: 0.022 * S,
            browOverhang: 0.024 * S,
            tailLength: 0.15 * S,
            tailDroop: 0.04 * S,
            shoulderFlare: 0.024 * S
        });
        const hoodMesh = markNamedPart(makeMesh('shadow_hood', hoodGeo, matCloth));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const pinPt = evalVinylHeadPoint(L.headH, 0, 26, 0.042 * S);
        const pinGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.014 * S, 0.006 * S, 2, 2.2);
        const hoodPin = makeMesh('hood_brow_brooch', pinGeo, matTrim);
        hoodPin.position.set(pinPt[0], pinPt[1] + L.headH * 0.46 + 0.010 * S, pinPt[2] + 0.012 * S);
        hoodPin.rotation.z = Math.PI * 0.25;
        trunk.headPivot.add(hoodPin);
        pinGeo.dispose();
    } else {
        const circPts = [];
        for (let i = 0; i <= 14; i++) {
            const az = -125 + (250 * i) / 14;
            const el = 20 + Math.cos((az * Math.PI) / 180) * 6;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.016 * S);
            circPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const circGeo = makeTaperedTube(circPts, 0.011 * S, 20, 8, { profile: 'd_trim', aspect: 0.65, normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('elven_circlet', circGeo, matTrim)));
        circGeo.dispose();

        const cFront = evalVinylHeadPoint(L.headH, 0, 26, 0.022 * S);
        const tiaraGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.062 * S, 0.016 * S, 0.005 * S, 2, 2.2, 0.55), 0.12);
        const tiaraCrest = makeMesh('circlet_crest', tiaraGeo, matTrim);
        tiaraCrest.position.set(cFront[0], cFront[1] + L.headH * 0.46 + 0.018 * S, cFront[2] + 0.004 * S);
        trunk.headPivot.add(tiaraCrest);
        tiaraGeo.dispose();

        const cGemGeo = makeRoundedBox(0.016 * S, 0.026 * S, 0.012 * S, 0.004 * S, 2, 2.2);
        const circletGem = makeMesh('circlet_gem', cGemGeo, matGem, false);
        circletGem.position.set(cFront[0], cFront[1] + L.headH * 0.46 + 0.012 * S, cFront[2] + 0.012 * S);
        trunk.headPivot.add(circletGem);
        cGemGeo.dispose();
    }

    const armorLimitScale = pauldronsTier >= 3 ? 0.78 : (pauldronsTier === 2 ? 0.88 : 1.0);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCloth, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.041 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const vambraceGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.88,
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`vambrace_${side}`, vambraceGeo, matArmor)));
        vambraceGeo.dispose();

        const vTrimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.72, yEndFrac: 0.90,
            clearance: 0.018 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`vambrace_trim_${side}`, vTrimGeo, matTrim));
        vTrimGeo.dispose();

        const elbowFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.068 * S, 0.048 * S, 0.007 * S, 2, 2.2, 0.65), 0.10);
        const elbowFin = makeMesh(`elbow_fin_${side}`, elbowFinGeo, matTrim);
        elbowFin.position.set(sgn * 0.048 * S, -0.02 * S, -0.016 * S);
        elbowFin.rotation.set(0.24, 0, -sgn * 0.22);
        arm.lowerAttachFrame.add(elbowFin);
        elbowFinGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.095 * S, 0.095 * S, 0.016 * S, 2.4 / (0.095 * S), 1.2 / (0.095 * S), { oval: 0.78 }), 0.10);
            const capMesh = makeMesh(`shoulder_cap_${side}`, capGeo, matTrim);
            capMesh.position.set(sgn * (L.shoulderHalfW + 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.48);
            trunk.upperTorsoHost.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.88 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.145 * S, 0.022 * S, 2.8 / pW, 1.3 / (0.145 * S), { oval: 0.68 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.84, 0.034 * S, 0.018 * S, 2.6 / (pW * 0.84), 0.8 / (0.034 * S), { oval: 0.35 }), 0.12);
            const pTrim = makeMesh(`pauldron_trim_${side}`, pTrimGeo, matTrim);
            pTrim.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pTrim.position.set(sgn * (pW * 0.38), 0.034 * S, 0);
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.088 * S, 0.082 * S, 0.007 * S, 2, 2.2, 0.52), 0.14);
                const finMesh = makeMesh(`pauldron_fin_${side}`, finGeo, matTrim);
                finMesh.position.set(sgn * (pW * 0.24), 0.072 * S, -0.012 * S);
                finMesh.rotation.set(-0.22, 0, -sgn * 0.36);
                pPivot.add(finMesh);
                finGeo.dispose();
            }
        }
    }

    let legRightUpper = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        if (side === 'r') legRightUpper = leg.upperBone;

        const legUpperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [Math.round(-38 * armorLimitScale), Math.round(38 * armorLimitScale)], y: [-18, 18], z: [-22, 22] }
        };
        registerJoint(leg.upperBone, legUpperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const cuisseGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.22, yEndFrac: 0.84,
            clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        leg.upperAttachFrame.add(makeMesh(`cuisse_${side}`, cuisseGeo, matArmor));
        cuisseGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.076 * S, 0.032 * S, 0.010 * S, 2, 2.3, 0.72), 0.12);
        const kneeGuard = makeMesh(`knee_guard_${side}`, kneeGeo, matTrim);
        kneeGuard.position.set(0, -0.018 * S, 0.052 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matArmor, sole: matLeather, hardware: matTrim
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (pauldronsTier >= 2) {
        buildHumanoidCape(torsoSpec, trunk, matCloth, {
            scale: S,
            style: 'full_cape',
            length: (pauldronsTier >= 3 ? 0.72 : 0.64) * S,
            flareZ: -0.10 * S,
            claspMat: matTrim,
            boneCount: 3
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [hipSlice.rx + 0.045 * S, 0.02 * S, -0.02 * S], [0.28, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    if (legRightUpper) {
        addSocket('thigh_holster_r', legRightUpper, [-0.082 * S, -L.upperLegLen * 0.42, 0.015 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee', 'pickup']
        });
    }

    addAutoCollider(animGroup, { name: 'col_dark_elf_guard', type: 'capsule', parentNode: animGroup, layer: 'character' });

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