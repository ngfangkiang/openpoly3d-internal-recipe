// Asset: elf_guard | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Elven Sentinel with conformed cuirass, pointed ears, tiered pauldrons,
// and switchable open-face elven helm / leaf circlet headgear.

export const meta = {
    id: 'elf_guard',
    name: 'Elf Guard',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'elf', 'guard', 'sentinel', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silver_grove', options: ['silver_grove', 'golden_citadel', 'moon_warden'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'sentinel_helm', options: ['sentinel_helm', 'leaf_circlet', 'bare'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Grove Sentinel',
            values: { colorway: 'silver_grove', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'sentinel_helm', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Scout',
            values: { colorway: 'silver_grove', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'bare', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Citadel Captain',
            values: { colorway: 'golden_citadel', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'sentinel_helm', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Moonlight Warden',
            values: { colorway: 'moon_warden', accentColor: '#00E5FF', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'leaf_circlet', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ceremonial Guard',
            values: { colorway: 'golden_citadel', accentColor: '#3FB950', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'leaf_circlet', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['elven_glaive_spear', 'elven_leaf_shield', 'elven_watchtower', 'elven_archway_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, buildHumanoidScarf, bindAutoSkinByAxis,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silver_grove', 'golden_citadel', 'moon_warden'], 'silver_grove');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['sentinel_helm', 'leaf_circlet', 'bare'], 'sentinel_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        silver_grove: {
            tunic: '#2E6F4E', cape: '#23593E', under: '#26332D', leather: '#5A3A22', sole: '#2B2420',
            armor: '#B8C4D0', trim: '#D4A24C', skin: '#F6CFB4', hair: '#E6CFA0', gem: '#3FB950', blush: '#FF8A80'
        },
        golden_citadel: {
            tunic: '#C93B4B', cape: '#9B2736', under: '#362328', leather: '#4E311E', sole: '#261D18',
            armor: '#D8DEE6', trim: '#E5B44B', skin: '#F5CBB0', hair: '#F0DEC0', gem: '#FF9E2C', blush: '#FF8A80'
        },
        moon_warden: {
            tunic: '#2B3E63', cape: '#1E2B48', under: '#1C2233', leather: '#3A3142', sole: '#1D1D26',
            armor: '#97A8C0', trim: '#C6D4E8', skin: '#EDD0BE', hair: '#DCE4F2', gem: '#00E5FF', blush: '#F48FB1'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.silver_grove;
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

    const matSkin = makeMat('mat_elf_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_elf_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.0 });
    const matHair = makeMat('mat_elf_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matTunic = makeMat('mat_elf_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matCape = makeMat('mat_elf_cape', 'cloth_accent', { color: pal.cape, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matUnder = makeMat('mat_elf_under', 'cloth_accent', { color: pal.under, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_elf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matSole = makeMat('mat_elf_sole', 'secondary_trim', { color: pal.sole, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matArmor = makeMat('mat_elf_armor', 'metal_hardware', { color: pal.armor, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matTrim = makeMat('mat_elf_trim', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.40 });
    const matGem = makeMat('mat_elf_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalCrestMat = makeCanvasDecal('decal_elf_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.tunic,
            primaryColor: pal.trim,
            accentColor: gemHex,
            transparentBg: true
        });
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silver_grove;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_elf_tunic) matByName.mat_elf_tunic.color.set(p.tunic);
        if (matByName.mat_elf_cape) matByName.mat_elf_cape.color.set(p.cape);
        if (matByName.mat_elf_under) matByName.mat_elf_under.color.set(p.under);
        if (matByName.mat_elf_leather) matByName.mat_elf_leather.color.set(p.leather);
        if (matByName.mat_elf_armor) matByName.mat_elf_armor.color.set(p.armor);
        if (matByName.mat_elf_trim) matByName.mat_elf_trim.color.set(p.trim);
        if (matByName.mat_elf_hair) matByName.mat_elf_hair.color.set(p.hair);
        if (matByName.mat_elf_skin) matByName.mat_elf_skin.color.set(p.skin);
        if (matByName.mat_elf_gem) {
            matByName.mat_elf_gem.color.set(g);
            setDayEmissive(matByName.mat_elf_gem, g, 0.22);
            setNightEmissive(matByName.mat_elf_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // ---- Pelvis & Torso Garment Layering ----
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matUnder);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matUnder));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.015 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.93, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('char_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const trimBandGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.51, {
        isTrimBand: true, thickness: 0.010 * S
    });
    const trimBand = markNamedPart(makeMesh('cuirass_trim_band', trimBandGeo, matTrim));
    trimBand.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(trimBand);
    trimBandGeo.dispose();

    mountSurfaceDecal('decal_chest_crest', cuirassMesh, decalCrestMat, [0.11 * S, 0.11 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto',
        offsetUV: [0, 0.012 * S], parent: trunk.upperTorsoHost
    });

    // Sculpted back-view cuirass spine crest & filigree medallion
    const backMid = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.004 * S);
    const backSpineGeo = makeRoundedBox(0.052 * S, 0.17 * S, 0.026 * S, 0.012 * S, 2, 2.5, 0.86);
    const backSpine = makeMesh('back_spine_plate', backSpineGeo, matTrim);
    backSpine.position.set(0, trunk.toUpperTorsoY(backMid[1]), backMid[2] - 0.006 * S);
    trunk.upperTorsoHost.add(backSpine);
    backSpineGeo.dispose();

    const backGemGeo = makeLatheProfile([
        [0, -0.010 * S], [0.024 * S, -0.004 * S], [0.026 * S, 0.004 * S], [0.014 * S, 0.012 * S], [0, 0.014 * S]
    ], 12);
    const backGem = makeMesh('back_gem_medallion', backGemGeo, matGem, false);
    backGem.rotation.x = -Math.PI * 0.5;
    backGem.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.72), backMid[2] - 0.018 * S);
    trunk.upperTorsoHost.add(backGem);
    backGemGeo.dispose();

    // Waist belt, buckle & asymmetric scout pouch
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(makeMesh('char_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.002 * S);
    const buckleFrameGeo = makeRoundedBox(0.064 * S, 0.054 * S, 0.022 * S, 0.010 * S, 2, 2.5);
    const buckleFrame = makeMesh('char_belt_buckle', buckleFrameGeo, matTrim);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.030 * S, 0.030 * S, 0.016 * S, 0.008 * S, 2, 2.5);
    const buckleGem = makeMesh('buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Hero Asymmetry 1: Diagonal leather bandolier strap from left shoulder to right hip
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.62, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.15, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.008 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    const bandolierMesh = makeMesh('bandolier_strap', bandolierGeo, matLeather);
    trunk.torsoPivot.add(bandolierMesh);
    bandolierGeo.dispose();

    // Hero Asymmetry 2: Left hip leather pouch + brass clasp
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.42, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.058 * S, 0.082 * S, 0.068 * S, 0.014 * S, 2, 2.4);
    const hipPouch = makeMesh('hip_pouch_l', pouchGeo, matLeather);
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    hipPouch.rotation.y = 0.28;
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const claspGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.022 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp', claspGeo, matTrim, false);
    pouchClasp.position.set(pouchPos[0] + 0.026 * S, pouchPos[1] + 0.012 * S, pouchPos[2] + 0.008 * S);
    trunk.torsoPivot.add(pouchClasp);
    claspGeo.dispose();

    // Sculpted neck gorget collar (lathe around neck_column, closed watertight)
    const gorgetGeo = makeLatheProfile([
        [0, 0], [0.082 * S, 0.004 * S], [0.094 * S, 0.020 * S],
        [0.078 * S, 0.048 * S], [0.066 * S, 0.054 * S], [0, 0.054 * S]
    ], 16);
    const gorgetMesh = makeMesh('neck_gorget', gorgetGeo, matTrim);
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.028 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    // ---- Neck & Head ----
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    // Eyes, Blush & Facial Features (6-Channel Morphs)
    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: gemHex, highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.010 * S, 0.006 * S, 2, 2.4);
        const blush = makeMesh(`blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.001 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    // Signature Pointed Elf Ears + Gold Ear Cuffs
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const earRoot = evalVinylHeadPoint(L.headH, sgn * 90, -2, -0.010 * S);
        const earPts = [
            [earRoot[0], earRoot[1] + L.headH * 0.46, earRoot[2]],
            [earRoot[0] + sgn * 0.042 * S, earRoot[1] + L.headH * 0.46 + 0.010 * S, earRoot[2] - 0.018 * S],
            [earRoot[0] + sgn * 0.088 * S, earRoot[1] + L.headH * 0.46 + 0.026 * S, earRoot[2] - 0.040 * S],
            [earRoot[0] + sgn * 0.118 * S, earRoot[1] + L.headH * 0.46 + 0.038 * S, earRoot[2] - 0.056 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.020 * S, 0.017 * S, 0.010 * S, 0.003 * S], 10, 8, {
            profile: 'blade_lock', aspect: 1.45, normalHint: [0, 1, 0]
        });
        trunk.headPivot.add(markNamedPart(makeMesh(`elf_ear_${tag}`, earGeo, matSkin)));
        earGeo.dispose();

        const cuffGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12);
        const earCuff = makeMesh(`ear_cuff_${tag}`, cuffGeo, matTrim, false);
        earCuff.position.set(earPts[1][0] + sgn * 0.014 * S, earPts[1][1] + 0.005 * S, earPts[1][2] - 0.007 * S);
        earCuff.rotation.set(0.3, sgn * 0.9, 0.25 * sgn);
        trunk.headPivot.add(earCuff);
        cuffGeo.dispose();
    }

    // Stylized Hair (flattens cleanly under sentinel_helm)
    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: headgearStyle !== 'sentinel_helm',
        underHelmet: headgearStyle === 'sentinel_helm'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Switchable Headgear (Structure Knob)
    if (headgearStyle === 'sentinel_helm') {
        const helmCfg = {
            style: 'open_face',
            expand: 1.07,
            crownExpand: 1.13,
            sideExpand: 1.08,
            backExpand: 1.10,
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 26,
            faceBotElevDeg: -38,
            crownRidge: 0.024 * S,
            browPeak: 0.026 * S,
            browOverhang: 0.018 * S,
            cheekDropDeg: 8,
            napeDropDeg: 22
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('sentinel_helm', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        // Swept sagittal elven crest fin
        const crestPts = [
            [0.02 * S, 0.00 * S],
            [0.14 * S, 0.03 * S],
            [0.19 * S, 0.11 * S],
            [0.04 * S, 0.15 * S],
            [-0.14 * S, 0.13 * S],
            [-0.22 * S, 0.05 * S],
            [-0.12 * S, -0.02 * S]
        ];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.022 * S, 0.006 * S, { axis: 'x', bevelSegments: 2 }), 0.12);
        const crestMesh = makeMesh('helm_crest_fin', crestGeo, matTrim);
        crestMesh.position.set(0, L.headH * 0.88, -0.01 * S);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        // Brow gem on helmet peak
        const browPt = evalVinylHeadPoint(L.headH, 0, 30, 0.026 * S);
        const browGemGeo = makeRoundedBox(0.026 * S, 0.038 * S, 0.018 * S, 0.008 * S, 2, 2.4);
        const browGem = makeMesh('helm_brow_gem', browGemGeo, matGem, false);
        browGem.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        // Twin stylized elven leaf-wing temple ornaments
        const wingPts = [
            [0, 0], [0.05 * S, 0.02 * S], [0.11 * S, 0.08 * S],
            [0.07 * S, 0.11 * S], [0.01 * S, 0.06 * S], [-0.02 * S, 0.02 * S]
        ];
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const templePt = evalVinylHeadPoint(L.headH, sgn * 76, 18, 0.014 * S);
            const wGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.012 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 }), 0.12);
            const wMesh = makeMesh(`helm_wing_${tag}`, wGeo, matTrim);
            wMesh.position.set(templePt[0], templePt[1] + L.headH * 0.46, templePt[2]);
            wMesh.rotation.set(0.10, sgn * 0.24 + Math.PI, sgn * -0.18);
            trunk.headPivot.add(wMesh);
            wGeo.dispose();
        }
    } else if (headgearStyle === 'leaf_circlet') {
        const circletPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -115 + (230 * i) / 16;
            const el = 32 - 6 * Math.cos((az * Math.PI) / 180);
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.014 * S);
            circletPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const circletGeo = makeTaperedTube(circletPts, [0.006 * S, 0.011 * S, 0.013 * S, 0.011 * S, 0.006 * S], 20, 8, {
            profile: 'd_trim', aspect: 1.5, normalHint: [0, 1, 0]
        });
        trunk.headPivot.add(markNamedPart(makeMesh('leaf_circlet_band', circletGeo, matTrim)));
        circletGeo.dispose();

        const frontPt = evalVinylHeadPoint(L.headH, 0, 27, 0.018 * S);
        const cGemGeo = makeRoundedBox(0.028 * S, 0.042 * S, 0.018 * S, 0.008 * S, 2, 2.4);
        const cGem = makeMesh('circlet_gem', cGemGeo, matGem, false);
        cGem.position.set(frontPt[0], frontPt[1] + L.headH * 0.46, frontPt[2]);
        trunk.headPivot.add(cGem);
        cGemGeo.dispose();

        const leafPts = [[0, 0], [0.036 * S, 0.012 * S], [0.064 * S, 0.046 * S], [0.024 * S, 0.042 * S], [-0.008 * S, 0.014 * S]];
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lp = evalVinylHeadPoint(L.headH, sgn * 48, 30, 0.014 * S);
            const lGeo = makeBeveledExtrude(leafPts, 0.008 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
            const lMesh = makeMesh(`circlet_leaf_${tag}`, lGeo, matTrim);
            lMesh.position.set(lp[0], lp[1] + L.headH * 0.46, lp[2]);
            lMesh.rotation.set(-0.15, sgn * 0.65, sgn * 0.15);
            trunk.headPivot.add(lMesh);
            lGeo.dispose();
        }
    }

    // ---- Arms, Vambraces, Mitten Hands & Tiered Pauldrons ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.18, yEndFrac: 0.68, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.008 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, sleeveCuffGeo, matUnder));
        sleeveCuffGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.86, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matArmor)));
        bracerGeo.dispose();

        const bracerTrimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.30, clearance: 0.018 * S, flareTop: 0.014 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bracer_trim_${side}`, bracerTrimGeo, matTrim));
        bracerTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = makeCurvedPatch(0.095 * S, 0.10 * S, 0.016 * S, 2.8 / (0.095 * S), 1.4 / (0.10 * S), { oval: 0.78 });
            const capMesh = makeMesh(`shoulder_cap_${side}`, capGeo, matLeather);
            capMesh.position.set(sgn * (L.shoulderHalfW + 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.044 * S), 0);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.45);
            trunk.upperTorsoHost.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.125 * S * (0.85 + pauldronsTier * 0.12);
            const pH = 0.135 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeCurvedPatch(pW * 0.92, 0.036 * S, 0.014 * S, 2.6 / Math.max(0.05, pW), 0.6, { oval: 0.45 });
            const pRim = makeMesh(`pauldron_rim_${side}`, pRimGeo, matTrim);
            pRim.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.46);
            pRim.position.set(sgn * (pW * 0.42), 0.012 * S, 0);
            pPivot.add(pRim);
            pRimGeo.dispose();

            if (pauldronsTier >= 3) {
                const tier2Geo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.88, pH * 0.74, 0.020 * S, 2.5 / Math.max(0.05, pW), 1.2 / Math.max(0.05, pH), { oval: 0.68 }), 0.12);
                const tier2 = makeMesh(`pauldron_tier2_${side}`, tier2Geo, matArmor);
                tier2.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.62);
                tier2.position.set(sgn * (pW * 0.56), -0.026 * S, 0);
                pPivot.add(tier2);
                tier2Geo.dispose();

                const finGeo = makeRoundedBox(0.022 * S, 0.068 * S, 0.036 * S, 0.008 * S, 2, 2.5, 0.55);
                const fin = makeMesh(`pauldron_finial_${side}`, finGeo, matTrim);
                fin.position.set(sgn * (pW * 0.26), 0.052 * S, 0);
                fin.rotation.z = -sgn * 0.25;
                pPivot.add(fin);
                finGeo.dispose();
            }
        }
    }

    // ---- Legs, Knee Guards & Elven Boots ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUnder, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const cuisseGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.22, yEndFrac: 0.78, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        leg.upperAttachFrame.add(makeMesh(`thigh_cuisse_${side}`, cuisseGeo, pauldronsTier >= 2 ? matArmor : matTunic));
        cuisseGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.072 * S, 0.078 * S, 0.016 * S, 3.2 / (0.072 * S), 2.0 / (0.078 * S), { oval: 0.76 }), 0.12);
        const kneeGuard = makeMesh(`knee_guard_${side}`, kneeGeo, matTrim);
        kneeGuard.position.set(0, -0.018 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matTrim
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // ---- Role-Conditional Flowing Cape / Scarf + Rear Coattail ----
    if (roleProfile.recommendCape) {
        buildHumanoidCape(torsoSpec, trunk, matCape, {
            scale: S, style: 'full_cape', length: 0.66 * S, flareZ: -0.10 * S, claspMat: matTrim
        });
    } else {
        buildHumanoidScarf(torsoSpec, trunk, matCape, { scale: S, side: 'l', tasselMat: matTrim });
        const tailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(hipSlice.rz + 0.022 * S)], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-12, 42], z: [-18, 18] }
        });
        const tailGeo = makeSubdividedSheet(0.24 * S * buildWidth, 0.36 * S, 0.012 * S, {
            segX: 6, segY: 8, topWidthRatio: 0.82, bottomWidthRatio: 1.24,
            curveZ: -0.05 * S, wrapCurvX: 1.2, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
        });
        const tailRig = bindAutoSkinByAxis('coattail_skirt', tailGeo, matCape, {
            boneCount: 3, bonePrefix: 'coattail', axis: 'y', invert: true, pinRoot: true, parent: tailPivot
        });
        if (tailRig.mesh) tailRig.mesh.receiveShadow = false;
        tailGeo.dispose();
    }

    // ---- Standard & Role-Driven Sockets + Analytical Collider ----
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.088 * S, 0.02 * S, -0.02 * S], [0.22, 0, 0.14], {
        accepts: ['weapon_melee']
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [-0.055 * S, trunk.toUpperTorsoY(L.torsoH * 0.66), -(L.torsoD * 0.56)], [0, Math.PI, 0.24], {
        accepts: ['ammo_quiver']
    });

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