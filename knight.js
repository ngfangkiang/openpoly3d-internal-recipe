// Asset: knight | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Royal Paladin Knight (vinyl_chibi 4.2x head-to-body, hybrid skinned biped_humanoid, articulated visor & pauldrons)
export const meta = {
    id: 'knight',
    name: 'Royal Knight',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_visor'],
    sceneTags: ['character', 'knight', 'paladin', 'medieval', 'armor', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_steel', options: ['royal_steel', 'gilded_paladin', 'obsidian_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.10, min: 0.96, max: 1.24, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'visored_helm', options: ['visored_helm', 'open_sallet', 'bare_head'] },
        hasCape: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Knight',
            values: { colorway: 'royal_steel', accentColor: '', buildWidth: 1.10, pauldronsTier: 2, headgearStyle: 'visored_helm', hasCape: true, scale: 1.0 }
        },
        compact_min: {
            label: 'Squire Light',
            values: { colorway: 'royal_steel', accentColor: '', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'bare_head', hasCape: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Paladin',
            values: { colorway: 'gilded_paladin', accentColor: '#FF9E2C', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'visored_helm', hasCape: true, scale: 1.15 }
        },
        night_or_state: {
            label: 'Obsidian Vanguard',
            values: { colorway: 'obsidian_vanguard', accentColor: '#00E5FF', buildWidth: 1.12, pauldronsTier: 3, headgearStyle: 'visored_helm', hasCape: false, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tournament Champion',
            values: { colorway: 'gilded_paladin', accentColor: '#FF3B6B', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'open_sallet', hasCape: true, scale: 1.0 }
        }
    },
    relatedAssets: ['paladin_greatsword', 'heraldic_kite_shield', 'armored_warhorse', 'medieval_stone_keep'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHelmetVisor, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_steel', 'gilded_paladin', 'obsidian_vanguard'], 'royal_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.96, 1.24, 1.10);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['visored_helm', 'open_sallet', 'bare_head'], 'visored_helm');
    const hasCape = options.hasCape !== undefined ? Boolean(options.hasCape) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, hasCape, scale: S });

    const PALETTES = {
        royal_steel: {
            steel: '#B8C4D0', darkIron: '#3A414A', brass: '#D4A24C',
            cloth: '#2F6FD6', leather: '#5A3A22', skin: '#F4C6A8',
            hair: '#3B2820', blush: '#FF8A80', gem: '#00E5FF', plume: '#C93B4B'
        },
        gilded_paladin: {
            steel: '#D5DCE6', darkIron: '#48505C', brass: '#DFB04C',
            cloth: '#C93B4B', leather: '#6E4726', skin: '#F2C1A0',
            hair: '#4A3326', blush: '#FF8A80', gem: '#FF9E2C', plume: '#FFF6E5'
        },
        obsidian_vanguard: {
            steel: '#3E4652', darkIron: '#242933', brass: '#C49240',
            cloth: '#283247', leather: '#3B2B22', skin: '#E8BCA0',
            hair: '#262A34', blush: '#E57C76', gem: '#00E5FF', plume: '#3A4A68'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.royal_steel;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.202 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S
    });

    const matSkin = makeMat('mat_knight_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_knight_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.0, transparent: true, opacity: 0.45 });
    const matHair = makeMat('mat_knight_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matSteel = makeMat('mat_knight_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32, microKind: 'metal'
    });
    const matDarkIron = makeMat('mat_knight_dark_iron', 'secondary_trim', {
        color: pal.darkIron, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matBrass = makeMat('mat_knight_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.38
    });
    const matCloth = makeMat('mat_knight_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPlume = makeMat('mat_knight_plume', 'cloth_accent', {
        color: pal.plume, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_knight_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matGem = makeMat('mat_knight_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.24,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matHeraldryDecal = makeCanvasDecal('mat_knight_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth,
            primaryColor: pal.brass,
            accentColor: gemHex,
            transparentBg: false
        });
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.38,
        metalness: 0.22
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_steel;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_knight_steel) matByName.mat_knight_steel.color.set(p.steel);
        if (matByName.mat_knight_dark_iron) matByName.mat_knight_dark_iron.color.set(p.darkIron);
        if (matByName.mat_knight_brass) matByName.mat_knight_brass.color.set(p.brass);
        if (matByName.mat_knight_cloth) matByName.mat_knight_cloth.color.set(p.cloth);
        if (matByName.mat_knight_plume) matByName.mat_knight_plume.color.set(p.plume);
        if (matByName.mat_knight_leather) matByName.mat_knight_leather.color.set(p.leather);
        if (matByName.mat_knight_gem) {
            matByName.mat_knight_gem.color.set(g);
            setDayEmissive(matByName.mat_knight_gem, g, 0.24);
            setNightEmissive(matByName.mat_knight_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5
    });

    // Pelvis, tassets & front tabard skirt
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.32);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matDarkIron);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.115 * S, 0.14 * S, 0.018 * S, 2.2 / Math.max(0.05, 0.115 * S), 0.9 / Math.max(0.05, 0.14 * S), { oval: 0.35 }), 0.10);
        const tasset = makeMesh(`tasset_${side}`, tassetGeo, matSteel);
        tasset.position.set(sgn * (pelvisW * 0.46), -0.02 * S, 0.025 * S);
        tasset.rotation.set(0.14, sgn * 0.78, sgn * 0.12);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();

        const tassetTrimGeo = makeRoundedBox(0.105 * S, 0.016 * S, 0.022 * S, 0.005 * S, 2, 2.4);
        const tassetTrim = makeMesh(`tasset_trim_${side}`, tassetTrimGeo, matBrass);
        tassetTrim.position.set(sgn * (pelvisW * 0.47), -0.08 * S, 0.032 * S);
        tassetTrim.rotation.set(0.14, sgn * 0.78, sgn * 0.12);
        trunk.hipsPivot.add(tassetTrim);
        tassetTrimGeo.dispose();
    }

    const frontTabardGeo = makeRoundedBox(0.115 * S, 0.17 * S, 0.018 * S, 0.007 * S, 2, 2.3, 0.88);
    const frontTabard = makeMesh('front_tabard', frontTabardGeo, matCloth);
    frontTabard.position.set(0, -0.035 * S, pelvisD * 0.50 + 0.008 * S);
    frontTabard.rotation.x = -0.08;
    trunk.hipsPivot.add(frontTabard);
    frontTabardGeo.dispose();

    const tabardHemGeo = makeRoundedBox(0.105 * S, 0.018 * S, 0.022 * S, 0.005 * S, 2, 2.4);
    const tabardHem = makeMesh('front_tabard_hem', tabardHemGeo, matBrass);
    tabardHem.position.set(0, -0.112 * S, pelvisD * 0.50 + 0.015 * S);
    trunk.hipsPivot.add(tabardHem);
    tabardHemGeo.dispose();

    // Torso & 3 conformed garment/armor layers (surcoat -> cuirass -> waist belt)
    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matDarkIron));
    trunk.torsoPivot.add(torsoMesh);

    const surcoatGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S,
        thickness: 0.015 * S,
        hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('knight_surcoat', surcoatGeo, matCloth)));
    surcoatGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.42, L.torsoH * 0.95, {
        isArmorPlate: true,
        clearance: 0.010 * S,
        thickness: 0.020 * S
    }), 0.12);
    const cuirass = markNamedPart(makeMesh('knight_cuirass', cuirassGeo, matSteel));
    cuirass.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirass);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, {
        overOuterGarment: true,
        thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('knight_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const beltBucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.003 * S);
    const beltBuckleGeo = makeRoundedBox(0.068 * S, 0.058 * S, 0.024 * S, 0.009 * S, 2, 2.5);
    const beltBuckle = makeMesh('belt_buckle', beltBuckleGeo, matBrass);
    beltBuckle.position.set(beltBucklePos[0], beltBucklePos[1], beltBucklePos[2]);
    trunk.torsoPivot.add(beltBuckle);
    beltBuckleGeo.dispose();

    const beltGemGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.014 * S, 0.006 * S, 2, 2.6);
    const beltGem = makeMesh('belt_buckle_gem', beltGemGeo, matGem, false);
    beltGem.position.set(beltBucklePos[0], beltBucklePos[1], beltBucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    // Chest heraldic medallion & energy core_pivot
    const chestCenterPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const medallionGeo = makeLatheProfile([
        [0, -0.010 * S],
        [0.052 * S, -0.010 * S],
        [0.056 * S, 0.0],
        [0.048 * S, 0.010 * S],
        [0, 0.010 * S]
    ], 18);
    const chestMedallion = markNamedPart(makeMesh('chest_medallion', medallionGeo, matBrass));
    chestMedallion.position.set(chestCenterPos[0], trunk.toUpperTorsoY(chestCenterPos[1]), chestCenterPos[2]);
    chestMedallion.rotation.x = Math.PI * 0.5;
    trunk.upperTorsoHost.add(chestMedallion);
    medallionGeo.dispose();

    mountSurfaceDecal('chest_heraldry_decal', chestMedallion, matHeraldryDecal, [0.084 * S, 0.084 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        chestCenterPos[0],
        trunk.toUpperTorsoY(L.torsoH * 0.56),
        chestCenterPos[2] + 0.004 * S
    ], { role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] } });
    const coreBezelGeo = makeRoundedBox(0.036 * S, 0.042 * S, 0.018 * S, 0.007 * S, 2, 2.5);
    corePivot.add(makeMesh('chest_core_bezel', coreBezelGeo, matBrass));
    coreBezelGeo.dispose();
    const coreGemGeo = makeRoundedBox(0.020 * S, 0.026 * S, 0.016 * S, 0.006 * S, 2, 2.6);
    const coreGem = makeMesh('chest_core_gem', coreGemGeo, matGem, false);
    coreGem.position.set(0, 0, 0.008 * S);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    // Hero asymmetry: diagonal leather baldric + left hip pouch + right sword-frog ring
    const baldricStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.62, 0.006 * S);
    const baldricEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.28, 0.008 * S);
    const baldricGeo = makeTorsoConformedStrap(torsoSpec, baldricStart, baldricEnd, {
        mode: 'cross_chest',
        clearance: 0.012 * S,
        strapWidth: 0.036 * S,
        strapThick: 0.012 * S,
        inBackMountSpace: false
    });
    trunk.torsoPivot.add(makeMesh('knight_baldric_strap', baldricGeo, matLeather));
    baldricGeo.dispose();

    const baldricClaspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0.44, 0.014 * S);
    const baldricClaspGeo = makeRoundedBox(0.034 * S, 0.038 * S, 0.016 * S, 0.006 * S, 2, 2.5);
    const baldricClasp = makeMesh('baldric_clasp', baldricClaspGeo, matBrass);
    baldricClasp.position.set(baldricClaspPos[0], baldricClaspPos[1], baldricClaspPos[2]);
    baldricClasp.rotation.set(0, 0.35, -0.45);
    trunk.torsoPivot.add(baldricClasp);
    baldricClaspGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.38, 0.012 * S);
    const pouchGeo = makeRoundedBox(0.064 * S, 0.082 * S, 0.044 * S, 0.012 * S, 2, 2.4);
    const pouch = makeMesh('hip_pouch_l', pouchGeo, matLeather);
    pouch.position.set(pouchPos[0] + 0.012 * S, pouchPos[1] - 0.01 * S, pouchPos[2]);
    pouch.rotation.y = Math.PI * 0.5;
    trunk.torsoPivot.add(pouch);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp_l', pouchClaspGeo, matBrass);
    pouchClasp.position.set(pouchPos[0] + 0.034 * S, pouchPos[1] - 0.012 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const frogPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, -1.42, 0.010 * S);
    const frogRingGeo = new THREE.TorusGeometry(0.026 * S, 0.0065 * S, 8, 16);
    const frogRing = makeMesh('hip_sword_frog_r', frogRingGeo, matBrass);
    frogRing.position.set(frogPos[0] - 0.012 * S, frogPos[1] - 0.018 * S, frogPos[2]);
    frogRing.rotation.y = Math.PI * 0.5;
    trunk.torsoPivot.add(frogRing);
    frogRingGeo.dispose();

    // Back-view focal detail: dorsal spine ridge + 3 backplate clasps + back belt clasp
    const backMidPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.004 * S);
    const spineRidgeGeo = makeRoundedBox(0.042 * S, 0.22 * S, 0.026 * S, 0.010 * S, 2, 2.4, 0.90);
    const spineRidge = makeMesh('back_spine_ridge', spineRidgeGeo, matDarkIron);
    spineRidge.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.68), backMidPos[2] - 0.006 * S);
    trunk.upperTorsoHost.add(spineRidge);
    spineRidgeGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const yF = L.torsoH * (0.54 + i * 0.14);
        const bp = torsoSpec.evalOuterSurfaceAt(yF, Math.PI, 0.006 * S);
        const claspGeo = makeRoundedBox(0.056 * S, 0.018 * S, 0.020 * S, 0.005 * S, 2, 2.5);
        const clasp = makeMesh(`back_clasp_${i + 1}`, claspGeo, matBrass);
        clasp.position.set(0, trunk.toUpperTorsoY(yF), bp[2] - 0.008 * S);
        trunk.upperTorsoHost.add(clasp);
        claspGeo.dispose();
    }

    const backBeltPos = torsoSpec.evalOuterSurfaceAt(0.10 * S, Math.PI, 0.004 * S);
    const backBeltGeo = makeRoundedBox(0.052 * S, 0.046 * S, 0.018 * S, 0.007 * S, 2, 2.4);
    const backBelt = makeMesh('back_belt_clasp', backBeltGeo, matBrass);
    backBelt.position.set(0, backBeltPos[1], backBeltPos[2] - 0.004 * S);
    trunk.torsoPivot.add(backBelt);
    backBeltGeo.dispose();

    // Neck column & sculpted steel gorget collar
    const rNeck = 0.058 * S;
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(rNeck * 0.96, rNeck * 1.08, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.014 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0, 0],
        [0.105 * S, 0.0],
        [0.116 * S, 0.016 * S],
        [0.088 * S, 0.048 * S],
        [0.072 * S, 0.054 * S],
        [0, 0.054 * S]
    ], 20);
    const gorget = markNamedPart(makeMesh('knight_gorget', gorgetGeo, matSteel));
    gorget.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.014 * S), 0);
    trunk.upperTorsoHost.add(gorget);
    gorgetGeo.dispose();

    for (const sgn of [-1, 1]) {
        const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 8);
        const stud = makeMesh(`gorget_stud_${sgn > 0 ? 'l' : 'r'}`, studGeo, matBrass);
        stud.position.set(sgn * 0.074 * S, trunk.toUpperTorsoY(L.torsoH + 0.008 * S), 0.070 * S);
        trunk.upperTorsoHost.add(stud);
        studGeo.dispose();
    }

    // Head, stylized eyes, blush, facial morphs & hair
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye,
            irisColor: gemHex,
            pupilShape: roleProfile.pupilShape,
            highlightStyle: roleProfile.highlightStyle,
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

        const blushGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
        blushGeo.scale(1.4, 0.65, 0.35);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 30,
            elevationDeg: -14,
            normalOffset: 0.001 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle,
        mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: headgearStyle === 'bare_head',
        underHelmet: headgearStyle !== 'bare_head'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Helmet, crest plume & articulated visor
    if (headgearStyle !== 'bare_head') {
        const helmCfg = {
            style: 'combat_helm',
            expand: 1.12,
            crownExpand: 1.15,
            sideExpand: 1.12,
            backExpand: 1.14,
            wallThick: 0.016 * S,
            faceOpenHalfWDeg: headgearStyle === 'visored_helm' ? 54 : 62,
            faceTopElevDeg: 22,
            faceBotElevDeg: -30,
            chinGuard: false,
            browPeak: 0.014 * S,
            browOverhang: 0.012 * S,
            napeFlare: 0.016 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('knight_helmet', helmGeo, matSteel));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        // Brass crown crest ridge (back-to-top sagittal arc, never below el +52 in front)
        const crestPts = [
            evalVinylHeadPoint(L.headH, 0, 56, 0.042 * S),
            evalVinylHeadPoint(L.headH, 0, 82, 0.056 * S),
            evalVinylHeadPoint(L.headH, 180, 74, 0.056 * S),
            evalVinylHeadPoint(L.headH, 180, 42, 0.048 * S),
            evalVinylHeadPoint(L.headH, 180, 14, 0.040 * S)
        ];
        const crestGeo = makeTaperedTube(crestPts, [0.010 * S, 0.018 * S, 0.020 * S, 0.016 * S, 0.010 * S], 16, 8, {
            profile: 'd_trim',
            aspect: 1.4,
            widthHint: [1, 0, 0]
        });
        const crestMesh = makeMesh('helm_crest_ridge', crestGeo, matBrass);
        crestMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        // Flowing knight plume sweeping backward from crown top
        const plumeBase = evalVinylHeadPoint(L.headH, 180, 82, 0.062 * S);
        const plumePts = [
            plumeBase,
            [0, plumeBase[1] + 0.045 * S, plumeBase[2] - 0.075 * S],
            [0, plumeBase[1] + 0.015 * S, plumeBase[2] - 0.165 * S],
            [0, plumeBase[1] - 0.075 * S, plumeBase[2] - 0.215 * S],
            [0, plumeBase[1] - 0.165 * S, plumeBase[2] - 0.235 * S]
        ];
        const plumeGeo = makeTaperedTube(plumePts, [0.018 * S, 0.032 * S, 0.036 * S, 0.026 * S, 0.008 * S], 18, 8, {
            profile: 'blade_lock',
            aspect: 1.45,
            widthHint: [1, 0, 0]
        });
        const plumeMesh = markNamedPart(makeMesh('helm_plume', plumeGeo, matPlume));
        plumeMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(plumeMesh);
        plumeGeo.dispose();

        for (const sgn of [-1, 1]) {
            const rivetPt = evalVinylHeadPoint(L.headH, sgn * 88, 2, 0.036 * S);
            const rivetGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.014 * S, 10);
            const rivet = makeMesh(`visor_rivet_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            rivet.position.set(rivetPt[0], L.headH * 0.46 + rivetPt[1], rivetPt[2]);
            rivet.rotation.z = Math.PI * 0.5;
            trunk.headPivot.add(rivet);
            rivetGeo.dispose();
        }

        if (headgearStyle === 'visored_helm') {
            const visorOrigin = [0, 0.012 * S, 0.008 * S];
            const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [
                visorOrigin[0],
                L.headH * 0.46 + visorOrigin[1],
                visorOrigin[2]
            ], {
                role: 'visor_hinge',
                order: 'XYZ',
                axes: ['x'],
                limitsDeg: { x: [-65, 5] }
            });

            const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
                ...helmCfg,
                visorStyle: 'tactical_armored',
                pivotOrigin: visorOrigin
            }), 0.12);
            const visorMesh = markNamedPart(makeMesh('knight_visor', visorGeo, matDarkIron));
            visorPivot.add(visorMesh);
            visorGeo.dispose();

            // Localized glowing rune eye slit on visor bridge
            const slitPt = evalVinylHeadPoint(L.headH, 0, -2, 0.048 * S);
            const slitGeo = makeRoundedBox(0.115 * S, 0.016 * S, 0.018 * S, 0.005 * S, 2, 2.4);
            const slitMesh = makeMesh('visor_rune_slit', slitGeo, matGem, false);
            slitMesh.position.set(0, slitPt[1] - visorOrigin[1], slitPt[2] - visorOrigin[2]);
            visorPivot.add(slitMesh);
            slitGeo.dispose();
        }
    }

    // Skinned arms, gauntlets, couters, pauldrons & hand sockets (heavy plate tightened limits)
    const limitScale = roleProfile.limitsScale || 0.7;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matDarkIron, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.060 * S,
            rJoint: 0.050 * S,
            rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22,
            lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, {
            ...arm.jointSpecs.upper,
            limitsDeg: {
                x: [-Math.round(135 * limitScale), Math.round(50 * limitScale)],
                y: [-Math.round(60 * limitScale), Math.round(60 * limitScale)],
                z: side === 'l' ? [-20, Math.round(110 * limitScale)] : [-Math.round(110 * limitScale), 20]
            }
        });
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const rerebraceGeo = makeConformedLimbCuff(arm, {
            segment: 'upper',
            yStartFrac: 0.18,
            yEndFrac: 0.86,
            clearance: 0.014 * S,
            flareTop: 0.008 * S,
            flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`rerebrace_${side}`, rerebraceGeo, matSteel));
        rerebraceGeo.dispose();

        const vambraceGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'lower',
            yStartFrac: 0.08,
            yEndFrac: 0.88,
            clearance: 0.015 * S,
            flareTop: 0.012 * S,
            flareBot: 0.006 * S
        }), 0.10);
        arm.lowerAttachFrame.add(makeMesh(`vambrace_${side}`, vambraceGeo, matSteel));
        vambraceGeo.dispose();

        const couterGeo = makeRoundedBox(0.056 * S, 0.052 * S, 0.042 * S, 0.016 * S, 2, 2.5);
        const couter = makeMesh(`elbow_couter_${side}`, couterGeo, matBrass);
        couter.position.set(sgn * 0.012 * S, 0.0, -0.044 * S);
        arm.lowerAttachFrame.add(couter);
        couterGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSteel, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        // Tiered pauldrons (tier 1 sleek shoulder cop; tier 2-3 articulated pauldron_*_pivot)
        if (pauldronsTier === 1) {
            const capGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.11 * S, 0.018 * S, 2.4 / Math.max(0.05, 0.11 * S), 1.4 / Math.max(0.05, 0.11 * S), { oval: 0.78 }), 0.10);
            const capMesh = makeMesh(`shoulder_cop_${side}`, capGeo, matSteel);
            capMesh.position.set(sgn * (L.shoulderHalfW + 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            trunk.upperTorsoHost.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S),
                trunk.toUpperTorsoY(L.shoulderLocalY + 0.040 * S),
                0
            ], {
                role: 'pauldron_hinge',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 45] } : { z: [-45, 10] }
            });
            const pW = (pauldronsTier === 3 ? 0.175 : 0.145) * S;
            const pH = (pauldronsTier === 3 ? 0.170 : 0.145) * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matSteel));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeRoundedBox(pW * 0.84, 0.018 * S, pH * 0.88, 0.006 * S, 2, 2.4);
            const pRim = makeMesh(`pauldron_rim_${side}`, pRimGeo, matBrass);
            pRim.rotation.set(0, 0, -sgn * 0.40);
            pRim.position.set(sgn * (pW * 0.40), -0.012 * S, 0);
            pPivot.add(pRim);
            pRimGeo.dispose();

            if (pauldronsTier === 3) {
                const flangeGeo = makeRoundedBox(0.024 * S, 0.088 * S, 0.115 * S, 0.008 * S, 2, 2.4, 0.85);
                const flange = makeMesh(`pauldron_flange_${side}`, flangeGeo, matBrass);
                flange.position.set(sgn * 0.024 * S, 0.056 * S, 0);
                flange.rotation.z = sgn * 0.22;
                pPivot.add(flange);
                flangeGeo.dispose();
            }
        }
    }

    // Skinned legs, cuisses, knee poleyns & armored sabaton boots (tightened heavy-plate leg limits)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matDarkIron, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.072 * S,
            rJoint: 0.058 * S,
            rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-24, 24], y: [-18, 18], z: [-18, 18] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const cuisseGeo = makeConformedLimbCuff(leg, {
            segment: 'upper',
            yStartFrac: 0.16,
            yEndFrac: 0.86,
            clearance: 0.014 * S,
            flareTop: 0.008 * S,
            flareBot: 0.006 * S
        });
        leg.upperAttachFrame.add(makeMesh(`cuisse_${side}`, cuisseGeo, matSteel));
        cuisseGeo.dispose();

        const poleynGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.082 * S, 0.048 * S, 0.020 * S, 2, 2.5, 0.88), 0.12);
        const poleyn = makeMesh(`knee_poleyn_${side}`, poleynGeo, matBrass);
        poleyn.position.set(0, 0.008 * S, 0.056 * S);
        leg.lowerAttachFrame.add(poleyn);
        poleynGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matSteel,
            sole: matDarkIron,
            hardware: matBrass
        }, {
            leg,
            soleH: L.soleH,
            scale: S,
            hasToeCap: true,
            hasBuckle: true
        });
    }

    // Skinned flowing royal cape (called AFTER all torso garment shells)
    if (hasCape && roleProfile.recommendCape !== false) {
        buildHumanoidCape(torsoSpec, trunk, matCloth, {
            scale: S,
            style: 'full_cape',
            length: 0.72 * S,
            flareZ: -0.11 * S,
            claspMat: matBrass,
            shoulderStrap: true
        });
    }

    // Standard + role-specific sockets & character capsule collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.15 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.02 * S, -0.02 * S], [0.22, 0, 0.12], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_knight_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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