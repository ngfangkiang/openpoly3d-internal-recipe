// Asset: dark_elf_king | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Direction: vinyl_chibi
// Hero Focal: Gothic obsidian crown, long pointed dark elf ears, royal plate cuirass, diagonal baldric & skinned velvet cape.

export const meta = {
    id: 'dark_elf_king',
    name: 'Dark Elf King',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'dark_elf', 'king', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_sovereign', options: ['obsidian_sovereign', 'blood_moon', 'abyssal_frost'] },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.92, max: 1.2, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'obsidian_crown', options: ['obsidian_crown', 'horned_diadem', 'circlet'] },
        hasCape: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Sovereign', values: { colorway: 'obsidian_sovereign', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'obsidian_crown', hasCape: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Exiled Prince', values: { colorway: 'obsidian_sovereign', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'circlet', hasCape: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Blood Moon Tyrant', values: { colorway: 'blood_moon', buildWidth: 1.2, pauldronsTier: 3, headgearStyle: 'horned_diadem', hasCape: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Abyssal Eclipse', values: { colorway: 'abyssal_frost', buildWidth: 1.06, pauldronsTier: 3, headgearStyle: 'obsidian_crown', hasCape: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crimson Duelist', values: { colorway: 'blood_moon', buildWidth: 0.99, pauldronsTier: 2, headgearStyle: 'horned_diadem', hasCape: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_runeblade', 'dark_elf_crown_relic', 'shadow_velvet_cape', 'elven_citadel_throne'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeDiamondBlade,
        makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        buildStylizedHairstyle, makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand,
        buildStylizedBoot, buildHumanoidCape, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        snapToSurface, registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_sovereign', 'blood_moon', 'abyssal_frost'], 'obsidian_sovereign');
    const buildWidth = clamp(options.buildWidth, 0.92, 1.2, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['obsidian_crown', 'horned_diadem', 'circlet'], 'obsidian_crown');
    const hasCape = options.hasCape !== undefined ? Boolean(options.hasCape) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, buildWidth, pauldronsTier, headgearStyle, hasCape, nightMode, scale: S });

    const PALETTES = {
        obsidian_sovereign: { skin: '#6A647A', armor: '#2A2D38', gold: '#C9A45C', cloth: '#4A1F3D', leather: '#322836', hair: '#DCE2EC', gem: '#B84DFF' },
        blood_moon: { skin: '#73687C', armor: '#2B252E', gold: '#D49A48', cloth: '#7A1E2E', leather: '#382628', hair: '#E6DDD4', gem: '#FF3B6B' },
        abyssal_frost: { skin: '#5D697E', armor: '#232C3B', gold: '#B2C2D4', cloth: '#1E3A54', leather: '#242B38', hair: '#CFE3F5', gem: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, roleHint: 'paladin_knight' });
    const pal = PALETTES[colorway] || PALETTES.obsidian_sovereign;
    const gemHex = resolveHex(options.accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.218 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.185 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.202 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_drow_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02, aoMode: 'cool' });
    const matArmor = makeMat('mat_drow_armor', 'primary_surface', { color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.3, microKind: 'metal' });
    const matGold = makeMat('mat_drow_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.4 });
    const matCloth = makeMat('mat_drow_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_drow_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matHair = makeMat('mat_drow_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.74 });
    const matGem = makeMat('mat_drow_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.1,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.32, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_drow_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.armor, primaryColor: pal.gold, accentColor: gemHex, transparentBg: true
        });
    }, { size: 256, clipCircle: true, roughness: 0.3, metalness: 0.45, nightEmissive: gemHex, nightEmissiveIntensity: 0.55 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_sovereign;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_drow_skin) matByName.mat_drow_skin.color.set(p.skin);
        if (matByName.mat_drow_armor) matByName.mat_drow_armor.color.set(p.armor);
        if (matByName.mat_drow_gold) matByName.mat_drow_gold.color.set(p.gold);
        if (matByName.mat_drow_cloth) matByName.mat_drow_cloth.color.set(p.cloth);
        if (matByName.mat_drow_leather) matByName.mat_drow_leather.color.set(p.leather);
        if (matByName.mat_drow_hair) matByName.mat_drow_hair.color.set(p.hair);
        if (matByName.mat_drow_gem) {
            matByName.mat_drow_gem.color.set(g);
            setDayEmissive(matByName.mat_drow_gem, g, 0.32);
            setNightEmissive(matByName.mat_drow_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.24 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.015 * S, hemFlare: 0.024 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('royal_surcoat', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.92, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.02 * S }), 0.14);
    const cuirassMesh = markNamedPart(makeMesh('obsidian_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    mountSurfaceDecal('royal_chest_crest', cuirassMesh, crestDecalMat, [0.105 * S, 0.105 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.015 * S], conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const collarBroochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.9, 0, 0.006 * S);
    const broochRim = makeMesh('collar_brooch_rim', makeRoundedBox(0.056 * S, 0.044 * S, 0.02 * S, 0.009 * S, 2, 2.4), matGold);
    broochRim.position.set(collarBroochPos[0], trunk.toUpperTorsoY(collarBroochPos[1]), collarBroochPos[2]);
    trunk.upperTorsoHost.add(broochRim);
    const broochGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
    const broochGem = makeMesh('collar_brooch_gem', broochGemGeo, matGem, false);
    broochGem.scale.set(0.85, 1.25, 0.55);
    broochGem.position.set(collarBroochPos[0], trunk.toUpperTorsoY(collarBroochPos[1]), collarBroochPos[2] + 0.01 * S);
    trunk.upperTorsoHost.add(broochGem);

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.017 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('sovereign_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.005 * S);
    const buckleFrame = makeMesh('belt_buckle_frame', makeRoundedBox(0.068 * S, 0.058 * S, 0.024 * S, 0.009 * S, 2, 2.5), matGold);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    const buckleGem = makeMesh('belt_buckle_gem', makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), matGem, false);
    buckleGem.scale.set(0.8, 1.2, 0.5);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleGem);

    // Hero Asymmetry 1: Diagonal gilded royal baldric strap across chest + left clavicle clasp
    const baldricStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.91, 0.52, 0.004 * S);
    const baldricEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.78, 0.004 * S);
    const baldricGeo = makeTorsoConformedStrap(torsoSpec, baldricStart, baldricEnd, {
        mode: 'cross_chest', clearance: 0.007 * S, strapWidth: 0.032 * S, strapThick: 0.011 * S, inBackMountSpace: false
    });
    const baldricMesh = markNamedPart(makeMesh('royal_baldric_strap', baldricGeo, matGold));
    trunk.torsoPivot.add(baldricMesh);
    baldricGeo.dispose();

    // Hero Asymmetry 2: Right-hip royal reliquary pouch & seal
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.42, 0.014 * S);
    const pouchMesh = makeMesh('hip_reliquary_r', makeRoundedBox(0.056 * S, 0.085 * S, 0.072 * S, 0.014 * S, 2, 2.4), matLeather);
    pouchMesh.position.set(pouchPos[0] - 0.01 * S, pouchPos[1] - 0.02 * S, pouchPos[2]);
    pouchMesh.rotation.set(0, 0, -0.14);
    trunk.torsoPivot.add(pouchMesh);
    const pouchClasp = makeMesh('hip_reliquary_clasp', makeRoundedBox(0.018 * S, 0.024 * S, 0.028 * S, 0.004 * S, 2, 2.2), matGold);
    pouchClasp.position.set(pouchPos[0] - 0.034 * S, pouchPos[1] - 0.012 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);

    // Armored hip tassets (left/right) for regal silhouette
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.115 * S, 0.145 * S, 0.018 * S, 3.2 / Math.max(0.05, 0.115 * S), 0.9 / Math.max(0.05, 0.145 * S), { oval: 0.45 }), 0.12);
        const tasset = makeMesh(`hip_tasset_${side}`, tassetGeo, matArmor);
        tasset.position.set(sgn * (pelvisW * 0.52), -0.02 * S, 0.022 * S);
        tasset.rotation.set(0.1, sgn * 1.12, sgn * 0.14);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();

        const tassetTrim = makeMesh(`hip_tasset_trim_${side}`, makeRoundedBox(0.024 * S, 0.024 * S, 0.018 * S, 0.006 * S, 2, 2.4), matGold);
        tassetTrim.position.set(sgn * (pelvisW * 0.56), 0.018 * S, 0.03 * S);
        trunk.hipsPivot.add(tassetTrim);
    }

    // Back-View Focal Anchor: Sculpted gothic spine plate & arcane dorsal gem
    const spinePlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, Math.PI, 0.006 * S);
    const spinePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.21 * S, 0.028 * S, 0.01 * S, 2, 2.4, 1.12), 0.12);
    const spinePlate = markNamedPart(makeMesh('back_spine_plate', spinePlateGeo, matArmor));
    spinePlate.position.set(0, trunk.toUpperTorsoY(spinePlatePos[1]), spinePlatePos[2] - 0.006 * S);
    trunk.upperTorsoHost.add(spinePlate);
    spinePlateGeo.dispose();
    const spineGem = makeMesh('back_spine_gem', makeFaceted(new THREE.OctahedronGeometry(0.02 * S, 0)), matGem, false);
    spineGem.scale.set(0.75, 1.35, 0.55);
    spineGem.position.set(0, trunk.toUpperTorsoY(spinePlatePos[1] + 0.03 * S), spinePlatePos[2] - 0.022 * S);
    trunk.upperTorsoHost.add(spineGem);

    // High Royal Armored Gorget & Flaring Collar Wings around neck
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetPts = [];
    const rGorget = 0.088 * S;
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        gorgetPts.push([Math.sin(a) * rGorget, 0, Math.cos(a) * rGorget]);
    }
    const gorgetGeo = makeTaperedTube(gorgetPts, 0.02 * S, 24, 8, { closed: true, profile: 'd_trim', aspect: 1.35 });
    const gorgetMesh = makeMesh('royal_gorget_ring', gorgetGeo, matGold);
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.01 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const collarWingPts = [[-0.015 * S, 0], [0.068 * S, 0.01 * S], [0.095 * S, 0.125 * S], [0.028 * S, 0.095 * S], [-0.015 * S, 0.04 * S]];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(collarWingPts, 0.016 * S, 0.004 * S, { cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
        const wingMesh = makeMesh(`collar_wing_${side}`, wingGeo, matArmor);
        wingMesh.position.set(sgn * 0.062 * S, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), -0.052 * S);
        wingMesh.rotation.set(-0.28, sgn > 0 ? -0.45 : Math.PI + 0.45, 0);
        trunk.upperTorsoHost.add(wingMesh);
        wingGeo.dispose();
    }

    // Head, Eyes, Facial Features, Long Pointed Dark Elf Ears & Royal Hair
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earRoot = evalVinylHeadPoint(L.headH, sgn * 88, -3, -0.015 * S);
        const earPts = [
            [earRoot[0], earRoot[1] + L.headH * 0.46, earRoot[2]],
            [earRoot[0] + sgn * 0.055 * S, earRoot[1] + L.headH * 0.46 + 0.018 * S, earRoot[2] - 0.022 * S],
            [earRoot[0] + sgn * 0.118 * S, earRoot[1] + L.headH * 0.46 + 0.044 * S, earRoot[2] - 0.052 * S],
            [earRoot[0] + sgn * 0.158 * S, earRoot[1] + L.headH * 0.46 + 0.066 * S, earRoot[2] - 0.072 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.026 * S, 0.022 * S, 0.013 * S, 0.003 * S], 12, 8, { profile: 'blade_lock', aspect: 1.55, widthHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh(`elven_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        const cuffGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 10);
        const earCuff = makeMesh(`ear_cuff_${side}`, cuffGeo, matGold);
        earCuff.position.set(earRoot[0] + sgn * 0.075 * S, earRoot[1] + L.headH * 0.46 + 0.026 * S, earRoot[2] - 0.032 * S);
        earCuff.rotation.set(0.3, sgn * 0.45, Math.PI * 0.5);
        trunk.headPivot.add(earCuff);
    }

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { hasAhoge: false });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Royal Headgear (obsidian_crown | horned_diadem | circlet)
    const rCrown = L.headRx * 0.88;
    const crownY = L.headH * 0.81;
    const bandPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const frontDip = Math.cos(a) > 0.6 ? -0.012 * S * Math.pow(Math.cos(a), 2) : 0;
        bandPts.push([Math.sin(a) * rCrown, crownY + frontDip, Math.cos(a) * (L.headRz * 0.92)]);
    }
    const bandGeo = makeTaperedTube(bandPts, headgearStyle === 'circlet' ? 0.011 * S : 0.016 * S, 28, 8, { closed: true, profile: 'd_trim', aspect: 1.45 });
    trunk.headPivot.add(markNamedPart(makeMesh('royal_crown_band', bandGeo, headgearStyle === 'circlet' ? matGold : matArmor)));
    bandGeo.dispose();

    const browGem = makeMesh('crown_brow_gem', makeFaceted(new THREE.OctahedronGeometry(0.02 * S, 0)), matGem, false);
    browGem.scale.set(0.72, 1.32, 0.55);
    browGem.position.set(0, crownY - 0.005 * S, L.headRz * 0.92 + 0.012 * S);
    trunk.headPivot.add(browGem);

    if (headgearStyle === 'obsidian_crown') {
        const spireSpecs = [
            { az: 0, h: 0.145 * S, w: 0.032 * S, mat: matGold },
            { az: 0.58, h: 0.115 * S, w: 0.026 * S, mat: matArmor },
            { az: -0.58, h: 0.115 * S, w: 0.026 * S, mat: matArmor },
            { az: 1.25, h: 0.088 * S, w: 0.022 * S, mat: matGold },
            { az: -1.25, h: 0.088 * S, w: 0.022 * S, mat: matGold },
            { az: 2.35, h: 0.072 * S, w: 0.02 * S, mat: matArmor },
            { az: -2.35, h: 0.072 * S, w: 0.02 * S, mat: matArmor }
        ];
        for (const [idx, sp] of spireSpecs.entries()) {
            const spireGeo = bakeConvexEdgeHighlight(makeDiamondBlade(sp.h, sp.w, sp.w * 0.72, 0.012 * S, 0.25), 0.15);
            const spire = makeMesh(`crown_spire_${idx}`, spireGeo, sp.mat);
            spire.position.set(Math.sin(sp.az) * rCrown, crownY + 0.005 * S, Math.cos(sp.az) * (L.headRz * 0.92));
            spire.rotation.set(Math.cos(sp.az) * 0.16, sp.az, -Math.sin(sp.az) * 0.16);
            trunk.headPivot.add(spire);
            spireGeo.dispose();
        }
    } else if (headgearStyle === 'horned_diadem') {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hornPts = [
                [sgn * rCrown * 0.78, crownY + 0.002 * S, L.headRz * 0.58],
                [sgn * (rCrown + 0.055 * S), crownY + 0.068 * S, L.headRz * 0.34],
                [sgn * (rCrown + 0.085 * S), crownY + 0.155 * S, -0.02 * S],
                [sgn * (rCrown + 0.042 * S), crownY + 0.235 * S, -0.075 * S]
            ];
            const hornGeo = makeTaperedTube(hornPts, [0.022 * S, 0.019 * S, 0.013 * S, 0.004 * S], 16, 8, { profile: 'd_trim', aspect: 1.25 });
            trunk.headPivot.add(markNamedPart(makeMesh(`diadem_horn_${side}`, hornGeo, matArmor)));
            hornGeo.dispose();

            const hornRing = makeMesh(`diadem_horn_ring_${side}`, new THREE.TorusGeometry(0.021 * S, 0.005 * S, 6, 10), matGold);
            hornRing.position.set(sgn * (rCrown + 0.036 * S), crownY + 0.042 * S, L.headRz * 0.44);
            hornRing.rotation.set(0.45, 0, -sgn * 0.55);
            trunk.headPivot.add(hornRing);
        }
    } else {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const finGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.075 * S, 0.018 * S, 0.024 * S, 0.008 * S, 0.3), 0.12);
            const fin = makeMesh(`circlet_fin_${side}`, finGeo, matGold);
            fin.position.set(sgn * (rCrown + 0.006 * S), crownY + 0.008 * S, 0.04 * S);
            fin.rotation.set(-0.95, sgn * 0.28, -sgn * 0.35);
            trunk.headPivot.add(fin);
            finGeo.dispose();
        }
    }

    // Arms, Armored Bracers, Pauldrons & Gauntlet Mitten Hands
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCloth, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.06 * S, rJoint: 0.049 * S, rEnd: 0.043 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.014 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matArmor)));
        bracerGeo.dispose();

        const trimGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.04, yEndFrac: 0.22, clearance: 0.019 * S, flareTop: 0.012 * S, flareBot: 0.004 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_trim_${side}`, trimGeo, matGold));
        trimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matArmor, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.132 * S * (0.88 + pauldronsTier * 0.11);
            const pH = 0.142 * S * (0.9 + pauldronsTier * 0.07);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.45 / Math.max(0.05, pH), { oval: 0.68 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeCurvedPatch(pW * 0.96, 0.032 * S, 0.028 * S, 2.6 / Math.max(0.05, pW), 0.8, { oval: 0.5 });
            const pTrim = makeMesh(`pauldron_trim_${side}`, pTrimGeo, matGold);
            pTrim.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pTrim.position.set(sgn * (pW * 0.48), -0.012 * S, 0);
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                const spireGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.115 * S, 0.034 * S, 0.028 * S, 0.016 * S, 0.25), 0.16);
                const spire = makeMesh(`pauldron_spire_${side}`, spireGeo, matGold);
                spire.position.set(sgn * (pW * 0.36), 0.048 * S, 0);
                spire.rotation.set(0, 0, -sgn * 0.58);
                pPivot.add(spire);
                spireGeo.dispose();

                const pGem = makeMesh(`pauldron_gem_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), matGem, false);
                pGem.position.set(sgn * (pW * 0.44), 0.032 * S, 0.028 * S);
                pPivot.add(pGem);
            }
        } else {
            const capGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.02, yEndFrac: 0.35, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.004 * S });
            arm.upperAttachFrame.add(makeMesh(`shoulder_cap_${side}`, capGeo, matGold));
            capGeo.dispose();
        }
    }

    // Legs, Gothic Knee Guards & Armored Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.07 * S, rJoint: 0.057 * S, rEnd: 0.049 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-28, 28], y: [-18, 18], z: side === 'l' ? [-8, 24] : [-24, 8] } };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.092 * S, 0.018 * S, 4.2 / Math.max(0.05, 0.088 * S), 1.8 / Math.max(0.05, 0.092 * S), { oval: 0.65 }), 0.14);
        const kneeGuard = makeMesh(`knee_guard_${side}`, kneeGeo, matArmor);
        kneeGuard.position.set(0, -0.02 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matArmor, sole: matLeather, hardware: matGold }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Skinned Royal Velvet Cape (built AFTER all outer torso/belt/collar shells)
    if (hasCape && roleProfile.recommendCape !== false) {
        buildHumanoidCape(torsoSpec, trunk, matCloth, {
            scale: S, style: 'full_cape', topYFrac: 0.89, length: 0.72 * S,
            topWidth: L.torsoW * 0.92, bottomWidthRatio: 1.48, flareZ: -0.11 * S,
            pleatAmp: 0.018 * S, pleatCount: 5, claspMat: matGold, shoulderStrap: false
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.95, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.56, 0.02 * S, -0.02 * S], [0.22, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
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