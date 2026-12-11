// Asset: elf_king | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: High-fantasy vinyl_chibi Elven Sovereign with branching antler crown, gilded leaf pauldrons, royal cape & 11/15-bone hybrid rig.

export const meta = {
    id: 'elf_king',
    name: 'Elf King',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'elf', 'king', 'royalty', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_sovereign', options: ['emerald_sovereign', 'silver_moon', 'autumn_gilded'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'antler_crown', options: ['antler_crown', 'circlet', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Sovereign', values: { colorway: 'emerald_sovereign', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'antler_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Uncrowned Prince', values: { colorway: 'emerald_sovereign', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Autumn High King', values: { colorway: 'autumn_gilded', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'antler_crown', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Silver Moon Monarch', values: { colorway: 'silver_moon', accentColor: '#00E5FF', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'antler_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Starlight Emissary', values: { colorway: 'silver_moon', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'circlet', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['elven_sunblade', 'elven_royal_crown', 'elven_war_stag', 'elven_citadel_spire'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSubdividedSheet,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_sovereign', 'silver_moon', 'autumn_gilded'], 'emerald_sovereign');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['antler_crown', 'circlet', 'none'], 'antler_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);
    const hasCape = pauldronsTier >= 2;

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        emerald_sovereign: {
            tunic: '#235C42', under: '#E8E2D0', cape: '#1B4734', leather: '#4E3422',
            sole: '#2D211B', gold: '#D9AD4B', skin: '#F5D0B8', hair: '#E8D7A8',
            blush: '#F59B90', gem: '#3CE6A0'
        },
        silver_moon: {
            tunic: '#2A3E5C', under: '#E5ECF4', cape: '#1F2D45', leather: '#28303E',
            sole: '#1C222D', gold: '#C4D0DC', skin: '#F2D6C8', hair: '#DCE4EE',
            blush: '#F2A0A0', gem: '#00E5FF'
        },
        autumn_gilded: {
            tunic: '#7D2F28', under: '#F0E4CC', cape: '#5C1F1A', leather: '#4A2B1D',
            sole: '#2A1B14', gold: '#E2AE46', skin: '#F4CAAE', hair: '#C98A42',
            blush: '#F29488', gem: '#FF9E2C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.emerald_sovereign;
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
        pauldronsTier,
        hasCape
    });

    const matSkin = makeMat('mat_elf_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_elf_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.02 });
    const matTunic = makeMat('mat_elf_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matUnder = makeMat('mat_elf_under', 'primary_surface', { color: pal.under, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matCape = makeMat('mat_elf_cape', 'cloth_accent', { color: pal.cape, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_elf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matSole = makeMat('mat_elf_sole', 'secondary_trim', { color: pal.sole, roughness: 0.86, metalness: 0.04, microKind: 'rubber' });
    const matGold = makeMat('mat_elf_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_elf_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_elf_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_elf_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.tunic,
            primaryColor: pal.gold,
            accentColor: gemHex,
            transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.38 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_sovereign;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_elf_tunic) matByName.mat_elf_tunic.color.set(p.tunic);
        if (matByName.mat_elf_under) matByName.mat_elf_under.color.set(p.under);
        if (matByName.mat_elf_cape) matByName.mat_elf_cape.color.set(p.cape);
        if (matByName.mat_elf_leather) matByName.mat_elf_leather.color.set(p.leather);
        if (matByName.mat_elf_sole) matByName.mat_elf_sole.color.set(p.sole);
        if (matByName.mat_elf_gold) matByName.mat_elf_gold.color.set(p.gold);
        if (matByName.mat_elf_skin) matByName.mat_elf_skin.color.set(p.skin);
        if (matByName.mat_elf_hair) matByName.mat_elf_hair.color.set(p.hair);
        if (matByName.mat_elf_blush) matByName.mat_elf_blush.color.set(p.blush);
        if (matByName.mat_elf_gem) {
            matByName.mat_elf_gem.color.set(g);
            setDayEmissive(matByName.mat_elf_gem, g, 0.28);
            setNightEmissive(matByName.mat_elf_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matUnder));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('char_cuirass', cuirassGeo, matGold));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const chestMedPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const rMedallion = 0.044 * S;
    const medGeo = makeLatheProfile([
        [0, -0.010 * S],
        [rMedallion * 0.96, -0.008 * S],
        [rMedallion, 0.002 * S],
        [rMedallion * 0.88, 0.011 * S],
        [0, 0.012 * S]
    ], 18);
    medGeo.rotateX(Math.PI * 0.5);
    const chestMedallion = makeMesh('chest_medallion', medGeo, matGold);
    chestMedallion.position.set(chestMedPos[0], trunk.toUpperTorsoY(chestMedPos[1]), chestMedPos[2]);
    trunk.upperTorsoHost.add(chestMedallion);
    medGeo.dispose();

    mountSurfaceDecal('decal_chest_crest', chestMedallion, crestDecalMat, [rMedallion * 1.62, rMedallion * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.102 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.056 * S, 0.022 * S, 0.010 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('char_belt_buckle', buckleGeo, matGold);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const rBeltGem = 0.017 * S;
    const beltGemGeo = makeLatheProfile([
        [0, -0.008 * S], [rBeltGem, -0.002 * S], [rBeltGem * 0.65, 0.010 * S], [0, 0.014 * S]
    ], 10);
    beltGemGeo.rotateX(Math.PI * 0.5);
    const beltGem = makeMesh('belt_gem', beltGemGeo, matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    // Hero Asymmetry 1: Diagonal royal baldric sash + gilded left shoulder brooch
    const sashGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.36, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.42, 0.11 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.036 * S, strapWidth: 0.044 * S, strapThick: 0.010 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('royal_sash', sashGeo, matUnder)));
    sashGeo.dispose();

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.84, 0.58, 0.012 * S);
    const broochGeo = makeLatheProfile([
        [0, -0.008 * S], [0.024 * S, 0], [0.018 * S, 0.010 * S], [0, 0.012 * S]
    ], 12);
    broochGeo.rotateX(Math.PI * 0.5);
    const broochMesh = makeMesh('sash_brooch', broochGeo, matGold);
    broochMesh.position.set(broochPos[0], trunk.toUpperTorsoY(broochPos[1]), broochPos[2]);
    broochMesh.rotation.y = 0.52;
    trunk.upperTorsoHost.add(broochMesh);
    broochGeo.dispose();

    // Hero Asymmetry 2: Royal scroll pouch on left hip (+X) & gilded tassel on right hip (-X)
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.46, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.095 * S, 0.072 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = makeMesh('hip_pouch_l', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.z = -0.14;
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const claspGeo = makeRoundedBox(0.062 * S, 0.020 * S, 0.024 * S, 0.005 * S, 2, 2.2);
    const claspMesh = makeMesh('hip_pouch_clasp', claspGeo, matGold);
    claspMesh.position.set(pouchPos[0] + 0.004 * S, pouchPos[1] + 0.018 * S, pouchPos[2] + 0.028 * S);
    trunk.hipsPivot.add(claspMesh);
    claspGeo.dispose();

    const tasselPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.44, 0.012 * S);
    const tasselGeo = makeLatheProfile([
        [0, -0.11 * S], [0.018 * S, -0.095 * S], [0.012 * S, -0.03 * S], [0.015 * S, 0.005 * S], [0, 0.012 * S]
    ], 10);
    const tasselMesh = makeMesh('hip_tassel_r', tasselGeo, matGold);
    tasselMesh.position.set(tasselPos[0], tasselPos[1], tasselPos[2]);
    tasselMesh.rotation.z = 0.16;
    trunk.hipsPivot.add(tasselMesh);
    tasselGeo.dispose();

    // Royal Front & Back Tunic Coattails (skinned soft sway)
    const frontTabardGeo = makeSubdividedSheet(0.15 * S, 0.26 * S, 0.012 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.08,
        curveZ: 0.025 * S, wrapCurvX: -0.9, centered: false
    });
    const frontTabardRig = bindAutoSkinByAxis('tabard_front', frontTabardGeo, matUnder, {
        boneCount: 2, bonePrefix: 'tabard_f', axis: 'y', invert: true, pinRoot: true, parent: trunk.hipsPivot
    });
    frontTabardRig.group.position.set(0, 0.055 * S, pelvisD * 0.5 + 0.016 * S);
    frontTabardGeo.dispose();

    const backTabardGeo = makeSubdividedSheet(0.22 * S, 0.30 * S, 0.014 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.85, bottomWidthRatio: 1.18,
        curveZ: -0.045 * S, wrapCurvX: 1.1, centered: false
    });
    const backTabardRig = bindAutoSkinByAxis('tabard_back', backTabardGeo, matTunic, {
        boneCount: 2, bonePrefix: 'tabard_b', axis: 'y', invert: true, pinRoot: true, parent: trunk.hipsPivot
    });
    backTabardRig.group.position.set(0, 0.055 * S, -(pelvisD * 0.5 + 0.016 * S));
    backTabardGeo.dispose();

    // Back-View Focal Anchor: Gilded Dorsal Spine Crest + Glowing Moonstone
    const backCrestPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.008 * S);
    const backCrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.15 * S, 0.026 * S, 0.010 * S, 2, 2.4, 1.15), 0.12);
    const backCrestMesh = markNamedPart(makeMesh('back_crest', backCrestGeo, matGold));
    backCrestMesh.position.set(backCrestPos[0], trunk.toUpperTorsoY(backCrestPos[1]), backCrestPos[2]);
    trunk.upperTorsoHost.add(backCrestMesh);
    backCrestGeo.dispose();

    const backGemGeo = makeLatheProfile([
        [0, -0.008 * S], [0.020 * S, 0], [0.014 * S, 0.012 * S], [0, 0.016 * S]
    ], 10);
    backGemGeo.rotateX(-Math.PI * 0.5);
    const backGem = makeMesh('back_gem', backGemGeo, matGem, false);
    backGem.position.set(backCrestPos[0], trunk.toUpperTorsoY(backCrestPos[1] + 0.015 * S), backCrestPos[2] - 0.010 * S);
    trunk.upperTorsoHost.add(backGem);
    backGemGeo.dispose();

    // Neck Bridge & Sculpted Royal Collar Ring
    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const rCollar = 0.078 * S;
    const collarPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const yLift = (1 - Math.cos(a)) * 0.016 * S;
        collarPts.push([Math.sin(a) * rCollar, yLift, Math.cos(a) * rCollar * 0.94]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.018 * S, 24, 10, { closed: true, profile: 'd_trim' });
    const collarMesh = markNamedPart(makeMesh('royal_collar', collarGeo, matGold));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.006 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Head, Eyes, Blush, 3D Facial Features & Morphs
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${side}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round',
            highlightStyle: 'anime_dual', showLash: true, showEyelid: true,
            eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        blushGeo.scale(1.35, 0.65, 0.35);
        const blushMesh = makeMesh(`blush_${side}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    // Iconic Long Pointed Elven Ears + Gilded Ear Cuffs
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.012 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [
            earAnchor[0], L.headH * 0.46 + earAnchor[1], earAnchor[2]
        ], {
            role: 'ear_articulation', order: 'XYZ', axes: ['z', 'y'],
            limitsDeg: side === 'l' ? { z: [-18, 22], y: [-15, 15] } : { z: [-22, 18], y: [-15, 15] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.048 * S, 0.016 * S, -0.018 * S],
            [sgn * 0.105 * S, 0.042 * S, -0.044 * S],
            [sgn * 0.148 * S, 0.068 * S, -0.062 * S]
        ], [0.024 * S, 0.022 * S, 0.014 * S, 0.003 * S], 12, 8, { profile: 'blade_lock', aspect: 0.68, normalHint: [0, 1, 0] });
        earPivot.add(markNamedPart(makeMesh(`elf_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        const cuffGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 12);
        const cuffMesh = makeMesh(`ear_cuff_${side}`, cuffGeo, matGold);
        cuffMesh.position.set(sgn * 0.062 * S, 0.022 * S, -0.024 * S);
        cuffMesh.rotation.set(0.35, sgn * 1.15, 0);
        earPivot.add(cuffMesh);
        cuffGeo.dispose();
    }

    // Regal Long Elven Hair + Twin Side Locks + Back Cascade
    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, { hasAhoge: false });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const lockStart = evalVinylHeadPoint(L.headH, sgn * 62, 16, 0.016 * S);
        const lockGeo = makeTaperedTube([
            [lockStart[0], L.headH * 0.46 + lockStart[1], lockStart[2]],
            [sgn * (L.headRx + 0.026 * S), L.headH * 0.28, 0.065 * S],
            [sgn * (L.headRx + 0.018 * S), L.headH * 0.06, 0.055 * S],
            [sgn * (L.headRx - 0.010 * S), -0.05 * S, 0.035 * S]
        ], [0.024 * S, 0.026 * S, 0.020 * S, 0.006 * S], 12, 8, { profile: 'blade_lock', aspect: 0.72, normalHint: [0, 0, 1] });
        trunk.headPivot.add(makeMesh(`hair_lock_${side}`, lockGeo, matHair));
        lockGeo.dispose();

        const hairRingGeo = new THREE.TorusGeometry(0.021 * S, 0.005 * S, 8, 12);
        const hairRing = makeMesh(`hair_clasp_${side}`, hairRingGeo, matGold);
        hairRing.position.set(sgn * (L.headRx + 0.018 * S), L.headH * 0.08, 0.055 * S);
        hairRing.rotation.x = Math.PI * 0.5;
        trunk.headPivot.add(hairRing);
        hairRingGeo.dispose();
    }

    const backHairStart = evalVinylHeadPoint(L.headH, 180, 14, 0.024 * S);
    const backHairGeo = makeTaperedTube([
        [0, L.headH * 0.46 + backHairStart[1], backHairStart[2]],
        [0, L.headH * 0.26, -(L.headRz + 0.052 * S)],
        [0, 0.02 * S, -(L.headRz + 0.044 * S)],
        [0, -0.11 * S, -(L.headRz + 0.018 * S)]
    ], [0.072 * S, 0.082 * S, 0.062 * S, 0.016 * S], 14, 10, { profile: 'ribbon', aspect: 0.42, normalHint: [0, 0, -1] });
    trunk.headPivot.add(makeMesh('hair_back_cascade', backHairGeo, matHair));
    backHairGeo.dispose();

    // Royal Headgear: Branching Elven Antler Crown or Sleek Circlet
    if (headgearStyle !== 'none') {
        const crownBandPts = [];
        for (let i = 0; i < 20; i++) {
            const azDeg = (i / 20) * 360;
            const elevDeg = 32 + Math.cos((azDeg * Math.PI) / 180) * 5;
            const pt = evalVinylHeadPoint(L.headH, azDeg, elevDeg, 0.024 * S);
            crownBandPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const bandGeo = makeTaperedTube(crownBandPts, headgearStyle === 'antler_crown' ? 0.015 * S : 0.010 * S, 28, 10, {
            closed: true, profile: 'd_trim'
        });
        trunk.headPivot.add(markNamedPart(makeMesh('royal_crown_band', bandGeo, matGold)));
        bandGeo.dispose();

        const frontPt = evalVinylHeadPoint(L.headH, 0, 36, 0.028 * S);
        const crestH = headgearStyle === 'antler_crown' ? 0.115 * S : 0.052 * S;
        const crestGeo = makeTaperedTube([
            [0, L.headH * 0.46 + frontPt[1] - 0.012 * S, frontPt[2]],
            [0, L.headH * 0.46 + frontPt[1] + crestH * 0.55, frontPt[2] + 0.012 * S],
            [0, L.headH * 0.46 + frontPt[1] + crestH, frontPt[2] + 0.004 * S]
        ], [0.022 * S, 0.018 * S, 0.004 * S], 10, 8, { profile: 'blade_lock', aspect: 0.55, widthHint: [1, 0, 0] });
        trunk.headPivot.add(makeMesh('crown_front_crest', crestGeo, matGold));
        crestGeo.dispose();

        const rCrownGem = headgearStyle === 'antler_crown' ? 0.020 * S : 0.015 * S;
        const crownGemGeo = makeLatheProfile([
            [0, -0.008 * S], [rCrownGem, 0], [rCrownGem * 0.65, 0.012 * S], [0, 0.016 * S]
        ], 10);
        crownGemGeo.rotateX(Math.PI * 0.5);
        const crownGem = makeMesh('crown_gem', crownGemGeo, matGem, false);
        crownGem.position.set(0, L.headH * 0.46 + frontPt[1] + 0.022 * S, frontPt[2] + 0.014 * S);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();

        if (headgearStyle === 'antler_crown') {
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const basePt = evalVinylHeadPoint(L.headH, sgn * 48, 34, 0.024 * S);
                const bx = basePt[0];
                const by = L.headH * 0.46 + basePt[1];
                const bz = basePt[2];

                const mainTineGeo = makeTaperedTube([
                    [bx, by, bz],
                    [bx + sgn * 0.045 * S, by + 0.075 * S, bz - 0.018 * S],
                    [bx + sgn * 0.088 * S, by + 0.155 * S, bz - 0.048 * S],
                    [bx + sgn * 0.072 * S, by + 0.215 * S, bz - 0.056 * S]
                ], [0.014 * S, 0.012 * S, 0.009 * S, 0.003 * S], 12, 8, { profile: 'blade_lock', aspect: 0.75 });
                trunk.headPivot.add(markNamedPart(makeMesh(`crown_antler_${side}`, mainTineGeo, matGold)));
                mainTineGeo.dispose();

                const forkTineGeo = makeTaperedTube([
                    [bx + sgn * 0.042 * S, by + 0.072 * S, bz - 0.016 * S],
                    [bx + sgn * 0.018 * S, by + 0.135 * S, bz + 0.006 * S],
                    [bx + sgn * 0.004 * S, by + 0.172 * S, bz + 0.002 * S]
                ], [0.010 * S, 0.008 * S, 0.003 * S], 10, 8, { profile: 'blade_lock', aspect: 0.75 });
                trunk.headPivot.add(makeMesh(`crown_tine_${side}`, forkTineGeo, matGold));
                forkTineGeo.dispose();
            }
        }
    }

    // Skinned Arms, Vambraces, Mitten Hands & Tiered Leaf Pauldrons
    const armLimitScale = pauldronsTier >= 3 ? 0.85 : 1.0;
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

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.88,
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matGold)));
        bracerGeo.dispose();

        const armbandGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.44, yEndFrac: 0.64,
            clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.005 * S
        });
        arm.upperAttachFrame.add(makeMesh(`armband_${side}`, armbandGeo, matGold));
        armbandGeo.dispose();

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
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l'
                    ? { z: [-10, Math.round(42 * armLimitScale)] }
                    : { z: [-Math.round(42 * armLimitScale), 10] }
            });
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.14 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matGold));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pFinGeo = makeTaperedTube([
                [sgn * 0.020 * S, 0.036 * S, 0],
                [sgn * (pW * 0.62), 0.064 * S, 0],
                [sgn * (pW * 0.92), 0.048 * S, 0]
            ], [0.012 * S, 0.014 * S, 0.004 * S], 10, 8, { profile: 'blade_lock', aspect: 0.65, normalHint: [0, 1, 0] });
            pPivot.add(makeMesh(`pauldron_crest_${side}`, pFinGeo, matGold));
            pFinGeo.dispose();

            if (pauldronsTier >= 3) {
                const subW = pW * 0.88;
                const subGeo = bakeConvexEdgeHighlight(makeCurvedPatch(subW, 0.12 * S, 0.018 * S, 2.6 / Math.max(0.05, subW), 1.3 / Math.max(0.05, 0.12 * S), { oval: 0.75 }), 0.12);
                const subMesh = makeMesh(`pauldron_tier2_${side}`, subGeo, matTunic);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.58);
                subMesh.position.set(sgn * (pW * 0.48), -0.028 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();

                const pGemGeo = makeLatheProfile([
                    [0, -0.006 * S], [0.016 * S, 0], [0.010 * S, 0.010 * S], [0, 0.014 * S]
                ], 10);
                const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
                pGem.position.set(sgn * (pW * 0.36), 0.046 * S, 0);
                pGem.rotation.z = -sgn * 0.42;
                pPivot.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    // Skinned Legs, Gilded Greaves, Leaf Knee Guards & Stylized Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.06, yEndFrac: 0.44,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.004 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`greave_${side}`, greaveGeo, matGold));
        greaveGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.062 * S, 0.068 * S, 0.016 * S, 2.2 / (0.062 * S), 1.4 / (0.068 * S), { oval: 0.78 }), 0.12);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matGold);
        kneeMesh.position.set(0, -0.025 * S, 0.062 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matGold
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Flowing Royal Cape (called AFTER all tunic/belt/collar shells)
    if (hasCape) {
        buildHumanoidCape(torsoSpec, trunk, matCape, {
            scale: S, style: 'full_cape', length: 0.72 * S, flareZ: -0.10 * S,
            claspMat: matGold, shoulderStrap: true
        });
    }

    // Mandatory Universal Sockets + Role-Specific Autonomous Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, -0.02 * S], [0.25, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.04 * S, 0.06 * S], [0, Math.PI * 0.35, 0], {
        accepts: ['pickup', 'tome']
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