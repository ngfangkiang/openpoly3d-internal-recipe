// Asset: royal_prince | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Royal Prince with gilded doublet, diagonal sash, articulated pauldrons, crown/circlet & skinned cape.

export const meta = {
    id: 'royal_prince',
    name: 'Royal Prince',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'prince', 'royal', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'azure_regent', options: ['azure_regent', 'crimson_sovereign', 'midnight_heir'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.16, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'crown', options: ['crown', 'circlet', 'none'] },
        hasCape: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Azure Regent', values: { colorway: 'azure_regent', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'crown', hasCape: true, scale: 1.0 } },
        compact_min: { label: 'Young Squire', values: { colorway: 'azure_regent', accentColor: '', buildWidth: 0.9, pauldronsTier: 1, headgearStyle: 'none', hasCape: false, scale: 0.85 } },
        grand_max: { label: 'Sovereign Heir', values: { colorway: 'crimson_sovereign', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'crown', hasCape: true, scale: 1.2 } },
        night_or_state: { label: 'Starlight Prince', values: { colorway: 'midnight_heir', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'circlet', hasCape: true, scale: 1.0 } },
        alt_silhouette: { label: 'Court Duelist', values: { colorway: 'crimson_sovereign', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'circlet', hasCape: false, scale: 1.0 } }
    },
    relatedAssets: ['royal_gilded_rapier', 'regal_crest_shield', 'noble_warhorse_mount', 'medieval_throne_chair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, makeSubdividedSheet,
        mountPivotAtLocal, mountSurfaceDecal, makeCanvasDecal, drawCivilizationMotif, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, bindAutoSkinByAxis,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['azure_regent', 'crimson_sovereign', 'midnight_heir'], 'azure_regent');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.9, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['crown', 'circlet', 'none'], 'crown');
    const hasCape = options.hasCape !== undefined ? Boolean(options.hasCape) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, hasCape, scale: S });

    const PALETTES = {
        azure_regent: {
            doublet: '#2F6FD6', cape: '#C93B4B', sash: '#FFF6E5', leather: '#5A3A22',
            gold: '#D4A24C', steel: '#B8C4D0', skin: '#F4C6A8', hair: '#4A2E1B',
            glove: '#FFF6E5', gem: '#29B6F6', sole: '#2D2420'
        },
        crimson_sovereign: {
            doublet: '#B83242', cape: '#2C3140', sash: '#F5ECD7', leather: '#473124',
            gold: '#E2B44F', steel: '#C2CCD6', skin: '#F2C1A0', hair: '#262A34',
            glove: '#F5ECD7', gem: '#FF9E2C', sole: '#252026'
        },
        midnight_heir: {
            doublet: '#2A3B63', cape: '#4A336E', sash: '#D8E2F0', leather: '#242B3D',
            gold: '#C9B37E', steel: '#B8C4D0', skin: '#ECC0A4', hair: '#BCC8D8',
            glove: '#D8E2F0', gem: '#00E5FF', sole: '#1B202C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.azure_regent;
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
        rCrown: 0.142 * S
    });

    const matSkin = makeMat('mat_prince_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_prince_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.46, metalness: 0.0 });
    const matDoublet = makeMat('mat_prince_doublet', 'cloth_accent', { color: pal.doublet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matCape = makeMat('mat_prince_cape', 'cloth_accent', { color: pal.cape, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matSash = makeMat('mat_prince_sash', 'cloth_accent', { color: pal.sash, roughness: 0.78, metalness: 0.04, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_prince_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matSole = makeMat('mat_prince_sole', 'secondary_trim', { color: pal.sole, roughness: 0.82, metalness: 0.02, microKind: 'rubber' });
    const matGlove = makeMat('mat_prince_glove', 'secondary_trim', { color: pal.glove, roughness: 0.66, metalness: 0.02, microKind: 'leather' });
    const matHair = makeMat('mat_prince_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGold = makeMat('mat_prince_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matSteel = makeMat('mat_prince_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matGem = makeMat('mat_prince_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_prince_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.doublet, primaryColor: pal.gold, accentColor: pal.sash, transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.azure_regent;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_prince_doublet) matByName.mat_prince_doublet.color.set(p.doublet);
        if (matByName.mat_prince_cape) matByName.mat_prince_cape.color.set(p.cape);
        if (matByName.mat_prince_sash) matByName.mat_prince_sash.color.set(p.sash);
        if (matByName.mat_prince_leather) matByName.mat_prince_leather.color.set(p.leather);
        if (matByName.mat_prince_glove) matByName.mat_prince_glove.color.set(p.glove);
        if (matByName.mat_prince_hair) matByName.mat_prince_hair.color.set(p.hair);
        if (matByName.mat_prince_gold) matByName.mat_prince_gold.color.set(p.gold);
        if (matByName.mat_prince_steel) matByName.mat_prince_steel.color.set(p.steel);
        if (matByName.mat_prince_gem) {
            matByName.mat_prince_gem.color.set(g);
            setDayEmissive(matByName.mat_prince_gem, g, 0.25);
            setNightEmissive(matByName.mat_prince_gem, g, 1.40);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('prince_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const doubletGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.95, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('royal_doublet', doubletGeo, matDoublet)));
    doubletGeo.dispose();

    const plastronGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.52, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const plastronMesh = markNamedPart(makeMesh('royal_plastron', plastronGeo, matSteel));
    plastronMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(plastronMesh);
    plastronGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('royal_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.002 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.052 * S, 0.022 * S, 0.009 * S, 2, 2.5);
    const buckleMesh = makeMesh('royal_belt_buckle', buckleGeo, matGold);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const beltGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), 0.14);
    const beltGemMesh = makeMesh('royal_belt_gem', beltGemGeo, matGem, false);
    beltGemMesh.scale.set(1.0, 1.15, 0.55);
    beltGemMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(beltGemMesh);
    beltGemGeo.dispose();

    const sashStart = [L.torsoW * 0.34, L.torsoH * 0.90, L.torsoD * 0.20];
    const sashEnd = [-L.torsoW * 0.44, 0.105 * S, L.torsoD * 0.15];
    const sashGeo = makeTorsoConformedStrap(torsoSpec, sashStart, sashEnd, {
        mode: 'cross_chest', clearance: 0.026 * S, strapWidth: 0.048 * S, strapThick: 0.011 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('royal_sash', sashGeo, matSash)));
    sashGeo.dispose();

    const medY = L.torsoH * 0.72;
    const medPos = torsoSpec.evalOuterSurfaceAt(medY, 0, 0.004 * S);
    const medPts = [];
    const rMed = 0.042 * S;
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        medPts.push([Math.cos(a) * rMed, Math.sin(a) * rMed]);
    }
    const medGeo = makeBeveledExtrude(medPts, 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
    const medMesh = markNamedPart(makeMesh('chest_medallion', medGeo, matGold));
    medMesh.position.set(medPos[0], trunk.toUpperTorsoY(medPos[1]), medPos[2]);
    trunk.upperTorsoHost.add(medMesh);
    medGeo.dispose();
    mountSurfaceDecal('chest_crest_decal', medMesh, matCrestDecal, [rMed * 1.65, rMed * 1.65], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.44, 0.002 * S);
    const pouchGeo = makeRoundedBox(0.044 * S, 0.068 * S, 0.064 * S, 0.012 * S, 2, 2.3);
    const pouchMesh = makeMesh('hip_pouch_r', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPos[0] - 0.014 * S, pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.048 * S, 0.026 * S, 0.066 * S, 0.008 * S, 2, 2.4);
    const pouchFlap = makeMesh('hip_pouch_flap_r', pouchFlapGeo, matDoublet);
    pouchFlap.position.set(pouchPos[0] - 0.015 * S, pouchPos[1] + 0.024 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.012 * S, 0.018 * S, 0.016 * S, 0.003 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp_r', pouchClaspGeo, matGold, false);
    pouchClasp.position.set(pouchPos[0] - 0.036 * S, pouchPos[1] + 0.014 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const frogPos = torsoSpec.evalOuterSurfaceAt(0.075 * S, Math.PI * 0.45, 0.004 * S);
    const frogGeo = makeRoundedBox(0.028 * S, 0.052 * S, 0.044 * S, 0.008 * S, 2, 2.4);
    const frogMesh = makeMesh('sword_frog_l', frogGeo, matGold);
    frogMesh.position.set(frogPos[0] + 0.008 * S, frogPos[1], frogPos[2]);
    trunk.torsoPivot.add(frogMesh);
    frogGeo.dispose();

    const backCrestPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.002 * S);
    const backCrestGeo = makeBeveledExtrude([[0, 0.052 * S], [0.036 * S, 0.012 * S], [0, -0.056 * S], [-0.036 * S, 0.012 * S]], 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
    const backCrest = makeMesh('back_royal_crest', backCrestGeo, matGold);
    backCrest.position.set(backCrestPos[0], trunk.toUpperTorsoY(backCrestPos[1]), backCrestPos[2] - 0.004 * S);
    trunk.upperTorsoHost.add(backCrest);
    backCrestGeo.dispose();

    const backBeltPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, Math.PI, 0.002 * S);
    const backBeltPlateGeo = makeRoundedBox(0.078 * S, 0.044 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    const backBeltPlate = makeMesh('back_belt_plate', backBeltPlateGeo, matGold);
    backBeltPlate.position.set(backBeltPos[0], backBeltPos[1], backBeltPos[2] - 0.002 * S);
    trunk.torsoPivot.add(backBeltPlate);
    backBeltPlateGeo.dispose();

    const tabardGeo = makeSubdividedSheet(0.115 * S, 0.22 * S, 0.014 * S, {
        segX: 4, segY: 6, topWidthRatio: 0.85, bottomWidthRatio: 1.08,
        curveZ: 0.03 * S, wrapCurvX: -0.6, centered: false
    });
    const tabardRes = bindAutoSkinByAxis('royal_tabard', tabardGeo, matSash, {
        boneCount: 2, bonePrefix: 'tabard', axis: 'y', invert: true, parent: trunk.hipsPivot, ignoreGroundAlign: true
    });
    tabardRes.group.position.set(0, 0.06 * S, Math.max(hipSlice.rz, 0.105 * S) + 0.022 * S);
    tabardRes.mesh.receiveShadow = false;
    tabardGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.054 * S, -0.01 * S], [0.078 * S, -0.01 * S], [0.086 * S, 0.018 * S],
        [0.082 * S, 0.042 * S], [0.068 * S, 0.042 * S], [0.064 * S, 0.014 * S], [0.054 * S, -0.01 * S]
    ], 18);
    const collarMesh = makeMesh('royal_collar', collarGeo, matDoublet);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const collarTrimGeo = makeLatheProfile([
        [0.072 * S, 0.036 * S], [0.089 * S, 0.036 * S], [0.088 * S, 0.049 * S], [0.070 * S, 0.049 * S], [0.072 * S, 0.036 * S]
    ], 18);
    const collarTrim = makeMesh('royal_collar_trim', collarTrimGeo, matGold);
    collarTrim.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarTrim);
    collarTrimGeo.dispose();

    const headMesh = markNamedPart(makeMesh('prince_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
        const blushGeo = makeRoundedBox(0.032 * S, 0.015 * S, 0.008 * S, 0.005 * S, 2, 2.5);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.001 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: headgearStyle !== 'crown', partXRatio: 0.22
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'crown') {
        const crownBaseY = L.headH * 0.85;
        const rC = L.rCrown;
        const bandGeo = makeLatheProfile([
            [rC * 0.84, 0], [rC, 0], [rC * 1.08, 0.048 * S],
            [rC * 0.94, 0.052 * S], [rC * 0.84, 0.012 * S], [rC * 0.84, 0]
        ], 20);
        const crownBand = markNamedPart(makeMesh('royal_crown_band', bandGeo, matGold));
        crownBand.position.set(0, crownBaseY, -0.006 * S);
        trunk.headPivot.add(crownBand);
        bandGeo.dispose();

        const velvetGeo = makeLatheProfile([
            [0, 0.005 * S], [rC * 0.86, 0.005 * S], [rC * 0.88, 0.054 * S],
            [rC * 0.56, 0.084 * S], [0, 0.092 * S]
        ], 18);
        const velvetCap = makeMesh('royal_crown_velvet', velvetGeo, matCape);
        velvetCap.position.set(0, crownBaseY, -0.006 * S);
        trunk.headPivot.add(velvetCap);
        velvetGeo.dispose();

        const spirePts = [[-0.022 * S, 0], [0.022 * S, 0], [0.014 * S, 0.046 * S], [0, 0.072 * S], [-0.014 * S, 0.046 * S]];
        const spireGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spirePts, 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }), 0.14);
        for (let i = 0; i < 5; i++) {
            const ang = (i / 5) * Math.PI * 2;
            const spire = makeMesh(`crown_spire_${i}`, spireGeo, matGold);
            spire.position.set(Math.sin(ang) * rC * 1.02, crownBaseY + 0.042 * S, -0.006 * S + Math.cos(ang) * rC * 1.02);
            spire.rotation.y = ang;
            spire.rotation.x = -0.14;
            if (i === 0) spire.scale.set(1.18, 1.24, 1.12);
            trunk.headPivot.add(spire);
        }
        spireGeo.dispose();

        const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), 0.16);
        const crownGem = makeMesh('royal_crown_gem', crownGemGeo, matGem, false);
        crownGem.scale.set(0.95, 1.25, 0.65);
        crownGem.position.set(0, crownBaseY + 0.032 * S, -0.006 * S + rC * 1.07);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();

        const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 8);
        for (let i = 1; i < 5; i++) {
            const ang = (i / 5) * Math.PI * 2;
            const stud = makeMesh(`crown_stud_${i}`, studGeo, matSash, false);
            stud.position.set(Math.sin(ang) * rC * 1.05, crownBaseY + 0.028 * S, -0.006 * S + Math.cos(ang) * rC * 1.05);
            trunk.headPivot.add(stud);
        }
        studGeo.dispose();
    } else if (headgearStyle === 'circlet') {
        const circY = L.headH * 0.68;
        const circPts = [];
        for (let i = 0; i <= 14; i++) {
            const a = -Math.PI * 0.78 + (i / 14) * Math.PI * 1.56;
            circPts.push([Math.sin(a) * L.headRx * 1.08, circY + Math.cos(a) * 0.012 * S, Math.cos(a) * L.headRz * 1.12]);
        }
        const circGeo = makeTaperedTube(circPts, 0.010 * S, 20, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('royal_circlet', circGeo, matGold)));
        circGeo.dispose();

        const crestPts = [[0, 0.044 * S], [0.026 * S, 0.012 * S], [0, -0.024 * S], [-0.026 * S, 0.012 * S]];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }), 0.14);
        const crestMesh = makeMesh('circlet_crest', crestGeo, matGold);
        crestMesh.position.set(0, circY + 0.014 * S, L.headRz * 1.14);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        const circGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), 0.16);
        const circGem = makeMesh('circlet_gem', circGemGeo, matGem, false);
        circGem.scale.set(0.9, 1.2, 0.6);
        circGem.position.set(0, circY + 0.018 * S, L.headRz * 1.155);
        trunk.headPivot.add(circGem);
        circGemGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matDoublet, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S, yStartFrac: 0.36, yEndFrac: 0.96
        });
        arm.lowerAttachFrame.add(makeMesh(`royal_cuff_${side}`, cuffGeo, matGlove));
        cuffGeo.dispose();

        const trimGeo = makeConformedLimbCuff(arm, {
            clearance: 0.019 * S, flareTop: 0.014 * S, flareBot: 0.010 * S, yStartFrac: 0.34, yEndFrac: 0.50
        });
        arm.lowerAttachFrame.add(makeMesh(`cuff_gold_trim_${side}`, trimGeo, matGold));
        trimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matGlove, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const epGeo = makeRoundedBox(0.088 * S, 0.026 * S, 0.068 * S, 0.009 * S, 2, 2.4);
            const epMesh = makeMesh(`epaulette_${side}`, epGeo, matGold);
            epMesh.position.set(sgn * (L.shoulderHalfW - 0.008 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.044 * S), 0);
            epMesh.rotation.z = -sgn * 0.24;
            trunk.upperTorsoHost.add(epMesh);
            epGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pH = 0.135 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matSteel));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeRoundedBox(pW * 0.88, 0.016 * S, 0.022 * S, 0.005 * S, 2, 2.4);
            const pTrim = makeMesh(`pauldron_ridge_${side}`, pTrimGeo, matGold);
            pTrim.position.set(sgn * (pW * 0.30), 0.044 * S, 0);
            pTrim.rotation.z = -sgn * 0.38;
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                const subW = pW * 0.84;
                const subGeo = bakeConvexEdgeHighlight(makeCurvedPatch(subW, pH * 0.78, 0.018 * S, 2.6 / Math.max(0.05, subW), 1.3 / Math.max(0.05, pH), { oval: 0.72 }), 0.12);
                const subMesh = makeMesh(`pauldron_tier2_${side}`, subGeo, matGold);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.54);
                subMesh.position.set(sgn * (pW * 0.54), -0.028 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();

                const bossGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), 0.14);
                const boss = makeMesh(`pauldron_gem_${side}`, bossGeo, matGem, false);
                boss.position.set(sgn * (pW * 0.38), 0.048 * S, 0.026 * S);
                pPivot.add(boss);
                bossGeo.dispose();
            }
        }
    }

    const legLimitScale = pauldronsTier >= 3 ? 0.72 : (roleProfile.limitsScale || 1.0);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSash, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [Math.round(-38 * legLimitScale), Math.round(32 * legLimitScale)], z: side === 'l' ? [-8, 22] : [-22, 8] } };
        registerJoint(leg.upperBone, upSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matGold
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });

        const bootCuffGeo = makeConformedLimbCuff(leg, {
            clearance: 0.015 * S, flareTop: 0.016 * S, flareBot: 0.008 * S, yStartFrac: 0.04, yEndFrac: 0.24
        });
        leg.lowerAttachFrame.add(makeMesh(`boot_cuff_${side}`, bootCuffGeo, matGold));
        bootCuffGeo.dispose();
    }

    if (hasCape) {
        buildHumanoidCape(torsoSpec, trunk, matCape, {
            scale: S, style: 'full_cape', length: 0.66 * S, flareZ: -0.10 * S,
            claspMat: matGold, shoulderStrap: true
        });
        const chainY = L.torsoH * 0.87;
        const cL = torsoSpec.evalOuterSurfaceAt(chainY, 0.56, 0.010 * S);
        const cM = torsoSpec.evalOuterSurfaceAt(chainY - 0.032 * S, 0, 0.014 * S);
        const cR = torsoSpec.evalOuterSurfaceAt(chainY, -0.56, 0.010 * S);
        const chainGeo = makeTaperedTube([
            [cL[0], trunk.toUpperTorsoY(cL[1]), cL[2]],
            [cM[0], trunk.toUpperTorsoY(cM[1]), cM[2]],
            [cR[0], trunk.toUpperTorsoY(cR[1]), cR[2]]
        ], 0.006 * S, 12, 6, { profile: 'round' });
        trunk.upperTorsoHost.add(makeMesh('cape_collar_chain', chainGeo, matGold));
        chainGeo.dispose();
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.075 * S, 0.05 * S, 0.01 * S], [0.35, 0, 0.15], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_prince_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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