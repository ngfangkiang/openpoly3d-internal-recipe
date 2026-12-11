// Asset: royal_pharaoh | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Vinyl Chibi Royal Pharaoh
// Features: Nemes/Pschent/Diadem headgear, Wesekh broad collar, Uraeus, false beard, skinned royal cape

export const meta = {
    id: 'royal_pharaoh',
    name: 'Royal Pharaoh',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'pharaoh', 'egypt', 'royal', 'mage', 'vinyl_chibi'],
    region: ['ancient_egypt'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'solar_gold', options: ['solar_gold', 'lapis_dynasty', 'obsidian_anubis'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.18, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'nemes_uraeus', options: ['nemes_uraeus', 'pschent_crown', 'solar_diadem'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Solar Sovereign',
            values: { colorway: 'solar_gold', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'nemes_uraeus', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Scribe Prince',
            values: { colorway: 'solar_gold', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'solar_diadem', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Dynasty Emperor',
            values: { colorway: 'lapis_dynasty', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'pschent_crown', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Obsidian Underworld',
            values: { colorway: 'obsidian_anubis', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 3, headgearStyle: 'nemes_uraeus', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Lapis Double Crown',
            values: { colorway: 'lapis_dynasty', accentColor: '#FF9E2C', buildWidth: 0.97, pauldronsTier: 2, headgearStyle: 'pschent_crown', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['pharaoh_was_scepter', 'golden_khopesh_blade', 'canopic_relic_chest', 'sandstone_obelisk_temple'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeSmoothBlob, makeSubdividedSheet, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHelmetShell, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, bindAutoSkinByAxis,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['solar_gold', 'lapis_dynasty', 'obsidian_anubis'], 'solar_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['nemes_uraeus', 'pschent_crown', 'solar_diadem'], 'nemes_uraeus');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        solar_gold: {
            linen: '#FFF6E5', lapis: '#2352A8', gold: '#D4A24C', leather: '#6E4726',
            dark: '#353C46', skin: '#DC9F77', hair: '#252933', crimson: '#B93A3A', gem: '#00E5FF'
        },
        lapis_dynasty: {
            linen: '#F5E9D3', lapis: '#1A3E78', gold: '#E6B84C', leather: '#5A3A22',
            dark: '#2B303C', skin: '#D4956D', hair: '#20242E', crimson: '#A8323E', gem: '#FF9E2C'
        },
        obsidian_anubis: {
            linen: '#3D4350', lapis: '#1F2533', gold: '#D4A24C', leather: '#473326',
            dark: '#1C2029', skin: '#C98E68', hair: '#1E212B', crimson: '#8F293B', gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.solar_gold;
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
        soleH: 0.044 * S,
        hasCape: pauldronsTier >= 2
    });

    const matSkin = makeMat('mat_pharaoh_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matLinen = makeMat('mat_pharaoh_linen', 'cloth_accent', { color: pal.linen, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLapis = makeMat('mat_pharaoh_lapis', 'primary_surface', { color: pal.lapis, roughness: 0.46, metalness: 0.08, microKind: 'cloth_fold' });
    const matGold = makeMat('mat_pharaoh_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matLeather = makeMat('mat_pharaoh_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matDark = makeMat('mat_pharaoh_dark', 'stone_mineral', { color: pal.dark, roughness: 0.56, metalness: 0.28 });
    const matHair = makeMat('mat_pharaoh_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matCrimson = makeMat('mat_pharaoh_crimson', 'cloth_accent', { color: pal.crimson, roughness: 0.78, metalness: 0.04, microKind: 'cloth_fold' });
    const matBlush = makeMat('mat_pharaoh_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matGem = makeMat('mat_pharaoh_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCartoucheDecal = makeCanvasDecal('mat_pharaoh_cartouche', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', {
            bgColor: pal.lapis,
            primaryColor: pal.gold,
            accentColor: gemHex
        });
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.30, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.solar_gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_pharaoh_linen) matByName.mat_pharaoh_linen.color.set(p.linen);
        if (matByName.mat_pharaoh_lapis) matByName.mat_pharaoh_lapis.color.set(p.lapis);
        if (matByName.mat_pharaoh_gold) matByName.mat_pharaoh_gold.color.set(p.gold);
        if (matByName.mat_pharaoh_leather) matByName.mat_pharaoh_leather.color.set(p.leather);
        if (matByName.mat_pharaoh_dark) matByName.mat_pharaoh_dark.color.set(p.dark);
        if (matByName.mat_pharaoh_skin) matByName.mat_pharaoh_skin.color.set(p.skin);
        if (matByName.mat_pharaoh_crimson) matByName.mat_pharaoh_crimson.color.set(p.crimson);
        if (matByName.mat_pharaoh_gem) {
            matByName.mat_pharaoh_gem.color.set(g);
            setDayEmissive(matByName.mat_pharaoh_gem, g, 0.28);
            setNightEmissive(matByName.mat_pharaoh_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.32);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.205 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_shendyt_wrap', pelvisGeo, matLinen);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('pharaoh_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.72, {
        clearance: 0.012 * S, thickness: 0.015 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('pharaoh_linen_tunic', tunicGeo, matLinen)));
    tunicGeo.dispose();

    const wesekhGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.60, L.torsoH * 0.96, {
        isArmorPlate: true, clearance: 0.010 * S, thickness: 0.020 * S, hemFlare: 0.014 * S
    });
    const wesekhCollar = markNamedPart(makeMesh('wesekh_broad_collar', wesekhGeo, matGold));
    wesekhCollar.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(wesekhCollar);
    wesekhGeo.dispose();

    const collarRingPts = [];
    const collarY = L.torsoH * 0.65;
    for (let i = 0; i <= 20; i++) {
        const ang = (i / 20) * Math.PI * 2;
        const p = torsoSpec.evalOuterSurfaceAt(collarY, ang, 0.008 * S);
        collarRingPts.push([p[0], trunk.toUpperTorsoY(p[1]), p[2]]);
    }
    const collarRingGeo = makeTaperedTube(collarRingPts, 0.012 * S, 24, 8, { closed: true, profile: 'd_trim' });
    trunk.upperTorsoHost.add(makeMesh('wesekh_lapis_inlay', collarRingGeo, matLapis));
    collarRingGeo.dispose();

    const chestMedPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.76, 0, 0.006 * S);
    const chestMedGeo = makeRoundedBox(0.068 * S, 0.052 * S, 0.022 * S, 0.010 * S, 2, 2.4);
    const chestMed = makeMesh('wesekh_pectoral_scarab', chestMedGeo, matGold);
    chestMed.position.set(chestMedPos[0], trunk.toUpperTorsoY(chestMedPos[1]), chestMedPos[2]);
    trunk.upperTorsoHost.add(chestMed);
    chestMedGeo.dispose();

    const chestGemGeo = makeSmoothBlob(0.016 * S, { scaleX: 1.15, scaleY: 0.92, scaleZ: 0.65, seed: 11 });
    const chestGem = makeMesh('wesekh_scarab_gem', chestGemGeo, matGem, false);
    chestGem.position.set(chestMedPos[0], trunk.toUpperTorsoY(chestMedPos[1]), chestMedPos[2] + 0.011 * S);
    trunk.upperTorsoHost.add(chestGem);
    chestGemGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.14 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('royal_girdle_belt', beltGeo, matGold)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.005 * S);
    const buckleGeo = makeRoundedBox(0.078 * S, 0.088 * S, 0.026 * S, 0.010 * S, 2, 2.4);
    const buckleMesh = makeMesh('belt_cartouche_buckle', buckleGeo, matGold);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();
    mountSurfaceDecal('cartouche_glyph_decal', buckleMesh, matCartoucheDecal, [0.056 * S, 0.064 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const apronGeo = makeSubdividedSheet(0.115 * S, 0.30 * S, 0.014 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.86, bottomWidthRatio: 1.08,
        curveZ: 0.024 * S, wrapCurvX: 0.9, centered: false
    });
    const apronRig = bindAutoSkinByAxis('shendyt_front_apron', apronGeo, matLapis, {
        boneCount: 2, bonePrefix: 'apron', axis: 'y', invert: true, pinRoot: true, parent: trunk.hipsPivot
    });
    apronRig.group.position.set(0, 0.055 * S, pelvisD * 0.5 + 0.016 * S);
    apronRig.mesh.receiveShadow = false;
    apronGeo.dispose();

    const apronTrimGeo = makeRoundedBox(0.118 * S, 0.026 * S, 0.018 * S, 0.005 * S, 2, 2.4);
    const apronTrim = makeMesh('apron_gold_hem', apronTrimGeo, matGold);
    apronTrim.position.set(0, -0.14 * S, 0.012 * S);
    apronRig.tipBone.add(apronTrim);
    apronTrimGeo.dispose();

    const sashStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.65, 0.008 * S);
    const sashEnd = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.15, 0.008 * S);
    const sashGeo = makeTorsoConformedStrap(torsoSpec, sashStart, sashEnd, {
        mode: 'cross_chest', clearance: 0.014 * S, strapWidth: 0.044 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('ceremonial_diagonal_sash', sashGeo, matCrimson)));
    sashGeo.dispose();

    const hipPouchGeo = makeRoundedBox(0.058 * S, 0.072 * S, 0.042 * S, 0.012 * S, 2, 2.3);
    const hipPouch = makeMesh('royal_relic_pouch_l', hipPouchGeo, matLeather);
    hipPouch.position.set(pelvisW * 0.5 + 0.016 * S, 0.01 * S, 0.025 * S);
    hipPouch.rotation.set(0.05, 0.15, -0.12);
    trunk.hipsPivot.add(hipPouch);
    hipPouchGeo.dispose();

    const pouchClaspGeo = makeSmoothBlob(0.013 * S, { scaleX: 1.0, scaleY: 1.15, scaleZ: 0.6, seed: 23 });
    const pouchClasp = makeMesh('relic_pouch_gem', pouchClaspGeo, matGem, false);
    pouchClasp.position.set(0.024 * S, 0.008 * S, 0.014 * S);
    hipPouch.add(pouchClasp);
    pouchClaspGeo.dispose();

    const backDiscPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, Math.PI, 0.008 * S);
    const backDiscGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.052 * S, 0.010 * S], [0.044 * S, 0.022 * S], [0, 0.024 * S]
    ], 16);
    const backDisc = makeMesh('back_solar_clasp', backDiscGeo, matGold);
    backDisc.rotation.set(-Math.PI * 0.5, 0, 0);
    backDisc.position.set(backDiscPos[0], trunk.toUpperTorsoY(backDiscPos[1]), backDiscPos[2]);
    trunk.upperTorsoHost.add(backDisc);
    backDiscGeo.dispose();

    const backGemGeo = makeSmoothBlob(0.020 * S, { scaleX: 1.0, scaleY: 1.0, scaleZ: 0.55, seed: 31 });
    const backGem = makeMesh('back_solar_gem', backGemGeo, matGem, false);
    backGem.position.set(backDiscPos[0], trunk.toUpperTorsoY(backDiscPos[1]), backDiscPos[2] - 0.018 * S);
    trunk.upperTorsoHost.add(backGem);
    backGemGeo.dispose();

    const backKnotPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, Math.PI, 0.006 * S);
    const backKnotGeo = makeRoundedBox(0.072 * S, 0.052 * S, 0.028 * S, 0.010 * S, 2, 2.4);
    const backKnot = makeMesh('back_belt_knot', backKnotGeo, matLapis);
    backKnot.position.set(backKnotPos[0], backKnotPos[1], backKnotPos[2]);
    trunk.torsoPivot.add(backKnot);
    backKnotGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('pharaoh_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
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

        const kohlA = evalVinylHeadPoint(L.headH, sgn * 31, -3, 0.003 * S);
        const kohlB = evalVinylHeadPoint(L.headH, sgn * 42, -1, 0.004 * S);
        const kohlGeo = makeTaperedTube([
            [kohlA[0], kohlA[1] + L.headH * 0.46, kohlA[2]],
            [kohlB[0], kohlB[1] + L.headH * 0.46, kohlB[2]]
        ], [0.0055 * S, 0.0022 * S], 6, 6);
        trunk.headPivot.add(makeMesh(`kohl_wing_${tag}`, kohlGeo, matHair, false));
        kohlGeo.dispose();

        const blushGeo = makeSmoothBlob(0.020 * S, { scaleX: 1.25, scaleY: 0.72, scaleZ: 0.35, seed: 40 + sgn });
        const blushMesh = makeMesh(`cheek_blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -15, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    const chinPt = evalVinylHeadPoint(L.headH, 0, -78, 0.006 * S);
    const beardPts = [
        [0, chinPt[1] + L.headH * 0.46 + 0.012 * S, chinPt[2] - 0.004 * S],
        [0, chinPt[1] + L.headH * 0.46 - 0.055 * S, chinPt[2] + 0.016 * S],
        [0, chinPt[1] + L.headH * 0.46 - 0.115 * S, chinPt[2] + 0.022 * S],
        [0, chinPt[1] + L.headH * 0.46 - 0.132 * S, chinPt[2] + 0.042 * S]
    ];
    const beardGeo = makeTaperedTube(beardPts, [0.020 * S, 0.018 * S, 0.016 * S, 0.013 * S], 12, 8, { profile: 'rect', aspect: 0.85 });
    const beardMesh = markNamedPart(makeMesh('pharaoh_false_beard', beardGeo, matGold));
    trunk.headPivot.add(beardMesh);
    beardGeo.dispose();

    const beardBandGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.032 * S, 0.004 * S, 2, 2.4);
    const beardBand = makeMesh('beard_lapis_band', beardBandGeo, matLapis);
    beardBand.position.set(0, chinPt[1] + L.headH * 0.46 - 0.068 * S, chinPt[2] + 0.018 * S);
    trunk.headPivot.add(beardBand);
    beardBandGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: 'chiseled_bridge',
        mouthStyle: 'stoic_line',
        extraFeatureMeshes: [{ mesh: beardMesh, partRole: 'beard' }]
    });

    const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
    underHair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(underHair.group);

    const browRingPts = [];
    for (let i = 0; i <= 24; i++) {
        const az = (i / 24) * 360;
        const bp = evalVinylHeadPoint(L.headH, az, 22, 0.014 * S);
        browRingPts.push([bp[0], bp[1] + L.headH * 0.46, bp[2]]);
    }
    const browBandGeo = makeTaperedTube(browRingPts, 0.012 * S, 28, 8, { closed: true, profile: 'd_trim' });
    trunk.headPivot.add(makeMesh('royal_brow_circlet', browBandGeo, matGold));
    browBandGeo.dispose();

    const uraeusBase = evalVinylHeadPoint(L.headH, 0, 32, 0.016 * S);
    const uraeusPts = [
        [0, uraeusBase[1] + L.headH * 0.46 - 0.008 * S, uraeusBase[2] - 0.008 * S],
        [0, uraeusBase[1] + L.headH * 0.46 + 0.030 * S, uraeusBase[2] + 0.022 * S],
        [0, uraeusBase[1] + L.headH * 0.46 + 0.072 * S, uraeusBase[2] + 0.026 * S],
        [0, uraeusBase[1] + L.headH * 0.46 + 0.088 * S, uraeusBase[2] + 0.044 * S]
    ];
    const uraeusBodyGeo = makeTaperedTube(uraeusPts, [0.014 * S, 0.018 * S, 0.013 * S, 0.008 * S], 10, 8);
    trunk.headPivot.add(markNamedPart(makeMesh('uraeus_cobra_body', uraeusBodyGeo, matGold)));
    uraeusBodyGeo.dispose();

    const hoodPts2D = [
        [0, -0.026 * S], [0.026 * S, -0.008 * S], [0.032 * S, 0.016 * S],
        [0.018 * S, 0.036 * S], [0, 0.042 * S], [-0.018 * S, 0.036 * S],
        [-0.032 * S, 0.016 * S], [-0.026 * S, -0.008 * S]
    ];
    const uraeusHoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts2D, 0.012 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }), 0.12);
    const uraeusHood = makeMesh('uraeus_cobra_hood', uraeusHoodGeo, matGold);
    uraeusHood.position.set(0, uraeusBase[1] + L.headH * 0.46 + 0.048 * S, uraeusBase[2] + 0.022 * S);
    uraeusHood.rotation.x = -0.18;
    trunk.headPivot.add(uraeusHood);
    uraeusHoodGeo.dispose();

    const uraeusGemGeo = makeSmoothBlob(0.010 * S, { scaleX: 0.85, scaleY: 1.25, scaleZ: 0.65, seed: 51 });
    const uraeusGem = makeMesh('uraeus_hood_gem', uraeusGemGeo, matGem, false);
    uraeusGem.position.set(0, uraeusBase[1] + L.headH * 0.46 + 0.052 * S, uraeusBase[2] + 0.032 * S);
    trunk.headPivot.add(uraeusGem);
    uraeusGemGeo.dispose();

    if (headgearStyle === 'nemes_uraeus') {
        const nemesCapGeo = makeHelmetShell(L.headH, {
            style: 'dome_helm',
            expand: 1.07,
            crownExpand: 1.12,
            sideExpand: 1.14,
            backExpand: 1.16,
            faceOpenHalfWDeg: 62,
            faceTopElevDeg: 24,
            wallThick: 0.018 * S,
            browOverhang: 0.014 * S
        });
        const nemesCap = markNamedPart(makeMesh('nemes_crown_cap', nemesCapGeo, matLapis));
        nemesCap.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(nemesCap);
        nemesCapGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const elev = 36 + i * 18;
            const stripePts = [];
            for (let k = 0; k <= 14; k++) {
                const az = -125 + (k / 14) * 250;
                const sp = evalVinylHeadPoint(L.headH, az, elev, 0.026 * S);
                stripePts.push([sp[0], sp[1] + L.headH * 0.46, sp[2]]);
            }
            const stripeGeo = makeTaperedTube(stripePts, 0.009 * S, 16, 6, { profile: 'd_trim' });
            trunk.headPivot.add(makeMesh(`nemes_gold_stripe_${i + 1}`, stripeGeo, matGold));
            stripeGeo.dispose();
        }

        const lappetPts2D = [
            [-0.042 * S, 0.055 * S], [0.052 * S, 0.045 * S], [0.068 * S, -0.085 * S],
            [0.036 * S, -0.225 * S], [-0.032 * S, -0.225 * S], [-0.052 * S, -0.075 * S]
        ];
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lappetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lappetPts2D, 0.026 * S, 0.007 * S, { axis: 'z', bevelSegments: 2 }), 0.10);
            const lappetMesh = markNamedPart(makeMesh(`nemes_lappet_${tag}`, lappetGeo, matLapis));
            lappetMesh.position.set(sgn * (L.headRx + 0.055 * S), L.headH * 0.40, 0.038 * S);
            lappetMesh.rotation.set(-0.08, sgn * 0.34, sgn * 0.22);
            trunk.headPivot.add(lappetMesh);
            lappetGeo.dispose();

            const barGeo = makeRoundedBox(0.088 * S, 0.020 * S, 0.036 * S, 0.005 * S, 2, 2.4);
            const barMesh = makeMesh(`nemes_lappet_gold_${tag}`, barGeo, matGold);
            barMesh.position.set(0, -0.135 * S, 0.004 * S);
            lappetMesh.add(barMesh);
            barGeo.dispose();
        }

        const napePt = evalVinylHeadPoint(L.headH, 180, -14, 0.020 * S);
        const tailPts = [
            [0, napePt[1] + L.headH * 0.46 + 0.04 * S, napePt[2] + 0.01 * S],
            [0, napePt[1] + L.headH * 0.46 - 0.06 * S, napePt[2] - 0.025 * S],
            [0, napePt[1] + L.headH * 0.46 - 0.17 * S, napePt[2] - 0.045 * S]
        ];
        const nemesTailGeo = makeTaperedTube(tailPts, [0.036 * S, 0.028 * S, 0.018 * S], 10, 8);
        trunk.headPivot.add(makeMesh('nemes_back_tail', nemesTailGeo, matLapis));
        nemesTailGeo.dispose();

        const tailBandGeo = makeLatheProfile([
            [0, 0], [0.030 * S, 0], [0.032 * S, 0.024 * S], [0, 0.024 * S]
        ], 12);
        const tailBand = makeMesh('nemes_tail_clasp', tailBandGeo, matGold);
        tailBand.position.set(0, napePt[1] + L.headH * 0.46 - 0.11 * S, napePt[2] - 0.035 * S);
        trunk.headPivot.add(tailBand);
        tailBandGeo.dispose();
    } else if (headgearStyle === 'pschent_crown') {
        const deshretGeo = makeHelmetShell(L.headH, {
            style: 'dome_helm',
            expand: 1.07,
            crownExpand: 1.10,
            sideExpand: 1.08,
            backExpand: 1.12,
            faceOpenHalfWDeg: 60,
            faceTopElevDeg: 24,
            wallThick: 0.018 * S
        });
        const deshret = markNamedPart(makeMesh('pschent_red_crown', deshretGeo, matCrimson));
        deshret.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(deshret);
        deshretGeo.dispose();

        const hedjetGeo = makeLatheProfile([
            [0, 0], [0.135 * S, 0], [0.118 * S, 0.09 * S], [0.088 * S, 0.19 * S],
            [0.068 * S, 0.27 * S], [0.074 * S, 0.31 * S], [0.048 * S, 0.345 * S], [0, 0.355 * S]
        ], 18);
        const hedjet = markNamedPart(makeMesh('pschent_white_crown', hedjetGeo, matLinen));
        hedjet.position.set(0, L.headH * 0.86, -0.012 * S);
        trunk.headPivot.add(hedjet);
        hedjetGeo.dispose();

        const curlPts = [
            [0, L.headH * 0.78, L.headRz * 0.85],
            [0, L.headH * 0.92, L.headRz * 1.18],
            [0, L.headH * 1.06, L.headRz * 1.12],
            [0, L.headH * 1.03, L.headRz * 0.95]
        ];
        const curlGeo = makeTaperedTube(curlPts, [0.010 * S, 0.008 * S, 0.007 * S, 0.006 * S], 12, 8);
        trunk.headPivot.add(makeMesh('pschent_gold_curl', curlGeo, matGold));
        curlGeo.dispose();

        const crownCollarGeo = makeLatheProfile([
            [0, 0], [0.145 * S, 0], [0.148 * S, 0.022 * S], [0, 0.022 * S]
        ], 18);
        const crownCollar = makeMesh('pschent_gold_rim', crownCollarGeo, matGold);
        crownCollar.position.set(0, L.headH * 0.85, -0.012 * S);
        trunk.headPivot.add(crownCollar);
        crownCollarGeo.dispose();
    } else {
        const solarDiscGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.072 * S, 0.014 * S], [0.068 * S, 0.028 * S], [0, 0.028 * S]
        ], 18);
        const solarDisc = markNamedPart(makeMesh('solar_diadem_disc', solarDiscGeo, matGold));
        solarDisc.rotation.set(Math.PI * 0.5, 0, 0);
        solarDisc.position.set(0, L.headH * 1.04, 0.065 * S);
        trunk.headPivot.add(solarDisc);
        solarDiscGeo.dispose();

        const discGemGeo = makeSmoothBlob(0.032 * S, { scaleX: 1.0, scaleY: 1.0, scaleZ: 0.48, seed: 61 });
        const discGem = makeMesh('solar_diadem_gem', discGemGeo, matGem, false);
        discGem.position.set(0, L.headH * 1.04, 0.080 * S);
        trunk.headPivot.add(discGem);
        discGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hornPts = [
                [sgn * 0.045 * S, L.headH * 0.94, 0.060 * S],
                [sgn * 0.115 * S, L.headH * 1.02, 0.055 * S],
                [sgn * 0.105 * S, L.headH * 1.15, 0.050 * S],
                [sgn * 0.068 * S, L.headH * 1.21, 0.048 * S]
            ];
            const hornGeo = makeTaperedTube(hornPts, [0.014 * S, 0.012 * S, 0.009 * S, 0.005 * S], 12, 8);
            trunk.headPivot.add(makeMesh(`solar_horn_${tag}`, hornGeo, matGold));
            hornGeo.dispose();

            const ribStart = evalVinylHeadPoint(L.headH, 180 - sgn * 22, 16, 0.016 * S);
            const ribPts = [
                [ribStart[0], ribStart[1] + L.headH * 0.46, ribStart[2]],
                [ribStart[0] + sgn * 0.03 * S, ribStart[1] + L.headH * 0.46 - 0.10 * S, ribStart[2] - 0.035 * S],
                [ribStart[0] + sgn * 0.05 * S, ribStart[1] + L.headH * 0.46 - 0.20 * S, ribStart[2] - 0.060 * S]
            ];
            const ribGeo = makeTaperedTube(ribPts, [0.014 * S, 0.016 * S, 0.012 * S], 10, 6, { profile: 'ribbon', aspect: 0.35 });
            trunk.headPivot.add(makeMesh(`diadem_ribbon_${tag}`, ribGeo, matLapis));
            ribGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.047 * S, rEnd: 0.041 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 21, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const armletGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.36, yEndFrac: 0.64,
            clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.005 * S
        });
        arm.upperAttachFrame.add(makeMesh(`gold_armlet_${side}`, armletGeo, matGold));
        armletGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.24, yEndFrac: 0.86,
            clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`royal_bracer_${side}`, bracerGeo, matGold)));
        bracerGeo.dispose();

        const bracerGemGeo = makeSmoothBlob(0.012 * S, { scaleX: 0.75, scaleY: 1.2, scaleZ: 0.75, seed: 70 + sgn });
        const bracerGem = makeMesh(`bracer_gem_${side}`, bracerGemGeo, matGem, false);
        bracerGem.position.set(sgn * 0.056 * S, -L.lowerArmLen * 0.55, 0);
        arm.lowerAttachFrame.add(bracerGem);
        bracerGemGeo.dispose();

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
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }),
                0.12
            );
            const pMesh = markNamedPart(makeMesh(`royal_pauldron_${side}`, pGeo, matGold));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const subGeo = bakeConvexEdgeHighlight(
                    makeCurvedPatch(pW * 0.88, 0.11 * S, 0.016 * S, 2.5 / Math.max(0.05, pW), 1.2 / Math.max(0.05, 0.11 * S), { oval: 0.78 }),
                    0.10
                );
                const subMesh = makeMesh(`pauldron_lapis_tier_${side}`, subGeo, matLapis);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.52);
                subMesh.position.set(sgn * (pW * 0.44), -0.018 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();

                const pGemGeo = makeSmoothBlob(0.016 * S, { scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0, seed: 80 + sgn });
                const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
                pGem.position.set(sgn * (pW * 0.34), 0.044 * S, 0);
                pPivot.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const ankletGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.54, yEndFrac: 0.88,
            clearance: 0.013 * S, flareTop: 0.007 * S, flareBot: 0.005 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`royal_anklet_${side}`, ankletGeo, matGold));
        ankletGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matDark, hardware: matGold
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (L.hasCape) {
        buildHumanoidCape(torsoSpec, trunk, matLapis, {
            scale: S,
            style: 'full_cape',
            length: 0.66 * S,
            flareZ: -0.10 * S,
            claspMat: matGold
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.02 * S, 0.02 * S, -0.02 * S], [0.22, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_pharaoh_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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