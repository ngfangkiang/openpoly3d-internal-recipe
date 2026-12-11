// Asset: dark_knight | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid (lite_11 / standard_15)
// Features: Horned Greathelm + Articulated Visor, Layered Plate Armor, Baldric, Skinned Cape

export const meta = {
    id: 'dark_knight',
    name: 'Dark Knight',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_visor'],
    sceneTags: ['character', 'knight', 'dark_knight', 'paladin', 'fantasy', 'heavy_armor', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_crimson', options: ['obsidian_crimson', 'ashen_amethyst', 'iron_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.96, max: 1.24, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'horned_greathelm', options: ['horned_greathelm', 'open_sallet', 'unhelmeted'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Dread', values: { colorway: 'obsidian_crimson', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'horned_greathelm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Vanguard', values: { colorway: 'iron_gold', accentColor: '', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'unhelmeted', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Abyssal Overlord', values: { colorway: 'obsidian_crimson', accentColor: '#FF3B6B', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'horned_greathelm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Cursed Eclipse', values: { colorway: 'ashen_amethyst', accentColor: '#FF3B6B', buildWidth: 1.12, pauldronsTier: 3, headgearStyle: 'horned_greathelm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sallet Champion', values: { colorway: 'iron_gold', accentColor: '#FF9E2C', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'open_sallet', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['obsidian_greatsword', 'dread_kite_shield', 'warhorse_barded_mount', 'gothic_keep_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHelmetVisor, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, inferHumanoidRoleProfile,
        buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_crimson', 'ashen_amethyst', 'iron_gold'], 'obsidian_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.96, 1.24, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['horned_greathelm', 'open_sallet', 'unhelmeted'], 'horned_greathelm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        obsidian_crimson: { armor: '#2C313C', trim: '#98A4B3', cloth: '#8F2434', leather: '#4A3122', skin: '#EAC0A6', hair: '#262A34', horn: '#4B4650', gem: '#FF3B6B' },
        ashen_amethyst: { armor: '#383345', trim: '#C2B2D4', cloth: '#5B3472', leather: '#3F2F3C', skin: '#E4BCA4', hair: '#2A2636', horn: '#5E566B', gem: '#00E5FF' },
        iron_gold: { armor: '#4B5260', trim: '#D4A24C', cloth: '#2B3E5E', leather: '#5A3A22', skin: '#F2C4A6', hair: '#3B2820', horn: '#C9B896', gem: '#FF9E2C' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S,
        hasCape: pauldronsTier >= 2
    });

    const matArmor = makeMat('mat_dk_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.28, microKind: 'metal'
    });
    const matTrim = makeMat('mat_dk_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.36
    });
    const matCloth = makeMat('mat_dk_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_dk_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matSkin = makeMat('mat_dk_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.02
    });
    const matHair = makeMat('mat_dk_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72
    });
    const matHorn = makeMat('mat_dk_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.56, metalness: 0.06, microKind: 'horn_bone'
    });
    const matGem = makeMat('mat_dk_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    const matCrestDecal = makeCanvasDecal('mat_dk_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1D2028';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.16);
        ctx.lineTo(w * 0.68, h * 0.50);
        ctx.lineTo(w * 0.5, h * 0.84);
        ctx.lineTo(w * 0.32, h * 0.50);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.03;
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_dk_armor) matByName.mat_dk_armor.color.set(p.armor);
        if (matByName.mat_dk_trim) matByName.mat_dk_trim.color.set(p.trim);
        if (matByName.mat_dk_cloth) matByName.mat_dk_cloth.color.set(p.cloth);
        if (matByName.mat_dk_leather) matByName.mat_dk_leather.color.set(p.leather);
        if (matByName.mat_dk_skin) matByName.mat_dk_skin.color.set(p.skin);
        if (matByName.mat_dk_hair) matByName.mat_dk_hair.color.set(p.hair);
        if (matByName.mat_dk_horn) matByName.mat_dk_horn.color.set(p.horn);
        if (matByName.mat_dk_gem) {
            matByName.mat_dk_gem.color.set(g);
            setDayEmissive(matByName.mat_dk_gem, g, 0.30);
            setNightEmissive(matByName.mat_dk_gem, g, 1.40);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.32);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const chestPlateGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.94, {
        isArmorPlate: true, clearance: 0.010 * S, thickness: 0.020 * S
    });
    const chestPlate = markNamedPart(makeMesh('char_chest_plate', chestPlateGeo, matArmor));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    chestPlateGeo.dispose();

    const fauldGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.24, L.torsoH * 0.42, {
        isTrimBand: true, thickness: 0.012 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_fauld_band', fauldGeo, matTrim)));
    fauldGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleMesh = makeMesh('char_belt_buckle', makeRoundedBox(0.068 * S, 0.056 * S, 0.024 * S, 0.008 * S, 2, 2.5), matTrim);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);

    const frontTabardGeo = makeRoundedBox(0.115 * S, 0.22 * S, 0.018 * S, 0.006 * S, 2, 2.4, 0.82);
    const frontTabard = markNamedPart(makeMesh('front_tabard', frontTabardGeo, matCloth));
    frontTabard.position.set(0, -0.055 * S, hipSlice.rz + 0.024 * S);
    frontTabard.rotation.x = -0.08;
    trunk.hipsPivot.add(frontTabard);
    frontTabardGeo.dispose();

    const tabardTrimGeo = makeRoundedBox(0.072 * S, 0.022 * S, 0.022 * S, 0.005 * S, 2, 2.4);
    const tabardTrim = makeMesh('front_tabard_trim', tabardTrimGeo, matTrim);
    tabardTrim.position.set(0, -0.145 * S, hipSlice.rz + 0.032 * S);
    tabardTrim.rotation.x = -0.08;
    trunk.hipsPivot.add(tabardTrim);
    tabardTrimGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.12 * S, 0.14 * S, 0.018 * S, 3.2 / S, 0.8 / S, { oval: 0.45 }), 0.12);
        const tasset = makeMesh(`hip_tasset_${side}`, tassetGeo, matArmor);
        tasset.position.set(sgn * (hipSlice.rx + 0.030 * S), -0.015 * S, 0.015 * S);
        tasset.rotation.set(0, sgn * Math.PI * 0.48, sgn * 0.18);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }

    const coreAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.006 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [coreAnchor[0], trunk.toUpperTorsoY(coreAnchor[1]), coreAnchor[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    });
    const coreBezelGeo = makeRoundedBox(0.068 * S, 0.082 * S, 0.024 * S, 0.010 * S, 2, 2.6);
    corePivot.add(makeMesh('chest_core_bezel', coreBezelGeo, matTrim));
    coreBezelGeo.dispose();
    const coreGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0));
    const coreGem = makeMesh('chest_core_gem', coreGemGeo, matGem, false);
    coreGem.scale.set(0.82, 1.25, 0.55);
    coreGem.position.set(0, 0, 0.010 * S);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const baldricGeo = makeTorsoConformedStrap(
        torsoSpec,
        [-L.torsoW * 0.42, L.torsoH * 0.90, 0.01 * S],
        [L.torsoW * 0.40, 0.10 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.026 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    const baldricMesh = markNamedPart(makeMesh('asymmetric_baldric', baldricGeo, matLeather));
    trunk.torsoPivot.add(baldricMesh);
    baldricGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -Math.PI * 0.34, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.072 * S, 0.088 * S, 0.052 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('hip_pouch_r', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.y = -Math.PI * 0.34;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp_r', pouchClaspGeo, matTrim, false);
    pouchClasp.position.set(0, 0.012 * S, 0.026 * S);
    pouchMesh.add(pouchClasp);
    pouchClaspGeo.dispose();

    const backPlateGeo = makeRoundedBox(0.15 * S * buildWidth, 0.20 * S, 0.044 * S, 0.014 * S, 2, 2.5, 1.15);
    const backPlate = markNamedPart(makeMesh('back_spine_plate', backPlateGeo, matArmor));
    backPlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.66), -(L.torsoD * 0.5 + 0.014 * S));
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    mountSurfaceDecal('back_heraldry_decal', backPlate, matCrestDecal, [0.105 * S, 0.105 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    const gorgetGeo = makeLatheProfile([
        [0.058 * S, 0.000 * S],
        [0.092 * S, 0.006 * S],
        [0.098 * S, 0.026 * S],
        [0.086 * S, 0.052 * S],
        [0.064 * S, 0.052 * S],
        [0.058 * S, 0.000 * S]
    ], 18);
    const gorgetMesh = markNamedPart(makeMesh('armor_gorget', gorgetGeo, matTrim));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.014 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.064 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    if (headgearStyle === 'unhelmeted') {
        const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const browGeo = makeLatheProfile([
            [L.headRx * 0.96, 0],
            [L.headRx * 1.07, 0.004 * S],
            [L.headRx * 1.07, 0.032 * S],
            [L.headRx * 0.96, 0.036 * S],
            [L.headRx * 0.96, 0]
        ], 20, [1.0, 1.0, 0.96]);
        const circlet = markNamedPart(makeMesh('knight_circlet', browGeo, matTrim));
        circlet.position.set(0, L.headH * 0.62, 0);
        circlet.rotation.z = 0.06;
        trunk.headPivot.add(circlet);
        browGeo.dispose();
    } else {
        const isGreathelm = headgearStyle === 'horned_greathelm';
        const helmCfg = {
            style: 'combat_helm',
            expand: isGreathelm ? 1.13 : 1.11,
            crownExpand: isGreathelm ? 1.16 : 1.13,
            sideExpand: isGreathelm ? 1.14 : 1.12,
            backExpand: isGreathelm ? 1.15 : 1.13,
            wallThick: 0.018 * S,
            faceOpenHalfWDeg: isGreathelm ? 54 : 58,
            faceTopElevDeg: isGreathelm ? 30 : 34,
            faceBotElevDeg: isGreathelm ? -36 : -28,
            chinGuard: isGreathelm,
            browPeak: 0.024 * S,
            napeFlare: 0.024 * S
        };
        if (!isGreathelm) {
            const underHair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { underHelmet: true });
            underHair.group.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(underHair.group);
        }
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('dark_knight_helmet', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crestPts = [
            evalVinylHeadPoint(L.headH, 0, 56, 0.042 * S),
            evalVinylHeadPoint(L.headH, 0, 82, 0.056 * S),
            evalVinylHeadPoint(L.headH, 180, 62, 0.054 * S),
            evalVinylHeadPoint(L.headH, 180, 26, 0.046 * S),
            evalVinylHeadPoint(L.headH, 180, -8, 0.042 * S)
        ];
        const crestGeo = makeTaperedTube(crestPts, [0.012 * S, 0.022 * S, 0.024 * S, 0.018 * S, 0.010 * S], 14, 6, {
            profile: 'blade_lock', widthHint: [1, 0, 0]
        });
        const crestMesh = markNamedPart(makeMesh('helmet_dorsal_crest', crestGeo, matTrim));
        crestMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        if (isGreathelm) {
            const visorPivotOffset = [0, 0.035 * L.headH, -0.015 * L.headH];
            const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [
                visorPivotOffset[0], L.headH * 0.46 + visorPivotOffset[1], visorPivotOffset[2]
            ], {
                role: 'helmet_visor', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] }
            });
            const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
                ...helmCfg,
                visorStyle: 'tactical_armored',
                keelRidge: 0.018 * S,
                domeBulge: 0.016 * S,
                pivotOrigin: visorPivotOffset
            }), 0.14);
            visorPivot.add(markNamedPart(makeMesh('greathelm_visor', visorGeo, matArmor)));
            visorGeo.dispose();

            for (const sgn of [-1, 1]) {
                const slitPt = evalVinylHeadPoint(L.headH, sgn * 22, 2, 0.056 * S);
                const slitGeo = makeRoundedBox(0.048 * S, 0.012 * S, 0.016 * S, 0.004 * S, 2, 2.4);
                const slitMesh = makeMesh(`visor_eye_slit_${sgn > 0 ? 'l' : 'r'}`, slitGeo, matGem, false);
                slitMesh.position.set(
                    slitPt[0] - visorPivotOffset[0],
                    slitPt[1] - visorPivotOffset[1],
                    slitPt[2] - visorPivotOffset[2]
                );
                slitMesh.rotation.set(0, sgn * 0.36, sgn * -0.14);
                visorPivot.add(slitMesh);
                slitGeo.dispose();

                const hBase = evalVinylHeadPoint(L.headH, sgn * 66, 40, 0.018 * S);
                const hornPts = [
                    hBase,
                    [hBase[0] + sgn * 0.075 * S, hBase[1] + 0.042 * S, hBase[2] + 0.020 * S],
                    [hBase[0] + sgn * 0.125 * S, hBase[1] + 0.115 * S, hBase[2] + 0.055 * S],
                    [hBase[0] + sgn * 0.105 * S, hBase[1] + 0.195 * S, hBase[2] + 0.095 * S]
                ];
                const hornGeo = makeTaperedTube(hornPts, [0.032 * S, 0.026 * S, 0.016 * S, 0.005 * S], 12, 8);
                const hornMesh = markNamedPart(makeMesh(`greathelm_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matHorn));
                hornMesh.position.set(0, L.headH * 0.46, 0);
                trunk.headPivot.add(hornMesh);
                hornGeo.dispose();

                const collarGeo = new THREE.CylinderGeometry(0.036 * S, 0.038 * S, 0.026 * S, 10);
                const collarMesh = makeMesh(`horn_collar_${sgn > 0 ? 'l' : 'r'}`, collarGeo, matTrim);
                collarMesh.position.set(hBase[0], L.headH * 0.46 + hBase[1], hBase[2]);
                collarMesh.rotation.z = -sgn * 0.95;
                trunk.headPivot.add(collarMesh);
                collarGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matLeather, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const rerebraceGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.18, yEndFrac: 0.80, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`rerebrace_${side}`, rerebraceGeo, matArmor));
        rerebraceGeo.dispose();

        const vambraceGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.88, clearance: 0.016 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`vambrace_${side}`, vambraceGeo, matArmor)));
        vambraceGeo.dispose();

        const couterGeo = makeRoundedBox(0.058 * S, 0.062 * S, 0.042 * S, 0.016 * S, 2, 2.5);
        const couter = makeMesh(`elbow_couter_${side}`, couterGeo, matTrim);
        couter.position.set(0, 0.006 * S, -0.042 * S);
        arm.lowerAttachFrame.add(couter);
        couterGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matArmor, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pOffset = makeOffsetGroup(pPivot, `pauldron_${side}_offset`, { rot: [0, 0, -sgn * 0.16] });
            const pW = 0.135 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.145 * S, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.5 / Math.max(0.05, 0.145 * S), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.36);
            pMesh.position.set(sgn * (pW * 0.36), 0.024 * S, 0);
            pOffset.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeRoundedBox(pW * 0.78, 0.020 * S, 0.026 * S, 0.006 * S, 2, 2.4);
            const pTrim = makeMesh(`pauldron_trim_${side}`, pTrimGeo, matTrim);
            pTrim.position.set(sgn * (pW * 0.52), -0.016 * S, 0);
            pTrim.rotation.z = -sgn * 0.36;
            pOffset.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                const finPts = [
                    [sgn * 0.038 * S, 0.028 * S, 0],
                    [sgn * 0.088 * S, 0.085 * S, -0.014 * S],
                    [sgn * 0.125 * S, 0.148 * S, -0.032 * S]
                ];
                const finGeo = makeTaperedTube(finPts, [0.026 * S, 0.018 * S, 0.004 * S], 10, 6, {
                    profile: 'blade_lock', widthHint: [0, 0, 1]
                });
                pOffset.add(makeMesh(`pauldron_fin_${side}`, finGeo, matTrim));
                finGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperLegJointSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-26, 26], y: [-18, 18], z: [-18, 18] }
        };
        registerJoint(leg.upperBone, upperLegJointSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const cuisseGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.82, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        leg.upperAttachFrame.add(makeMesh(`cuisse_${side}`, cuisseGeo, matArmor));
        cuisseGeo.dispose();

        const poleynGeo = makeRoundedBox(0.074 * S, 0.078 * S, 0.044 * S, 0.018 * S, 2, 2.5);
        const poleyn = makeMesh(`knee_poleyn_${side}`, poleynGeo, matTrim);
        poleyn.position.set(0, 0.008 * S, 0.050 * S);
        leg.lowerAttachFrame.add(poleyn);
        poleynGeo.dispose();

        const greaveGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.62, clearance: 0.015 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`greave_${side}`, greaveGeo, matArmor)));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matArmor, sole: matLeather, hardware: matTrim
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (L.hasCape) {
        buildHumanoidCape(torsoSpec, trunk, matCloth, {
            scale: S, style: 'full_cape', length: 0.72 * S, topWidth: 0.34 * S * buildWidth,
            bottomWidthRatio: 1.55, flareZ: -0.11 * S, pleatAmp: 0.014 * S, pleatCount: 5,
            claspMat: matTrim, shoulderStrap: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -(L.torsoD * 0.5 + 0.036 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [hipSlice.rx + 0.042 * S, 0.02 * S, -0.02 * S], [0.22, 0, 0.14], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addAutoCollider(trunk.headPivot, { name: 'col_char_head', type: 'sphere', parentNode: trunk.headPivot, layer: 'character' });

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