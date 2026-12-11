// Asset: dark_elf_rogue | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Role: ranger_assassin
// Vinyl-Chibi Dark Elf Rogue with pointed ears, assassin cowl/circlet, bandolier, vial, and skinned scarf

export const meta = {
    id: 'dark_elf_rogue',
    name: 'Dark Elf Rogue',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'elf', 'rogue', 'assassin', 'dark_elf', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shadow_drow', options: ['shadow_drow', 'crimson_blade', 'moonlight_veil'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'hood_cowl', options: ['hood_cowl', 'mask_cowl', 'circlet'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shadow Drow', values: { colorway: 'shadow_drow', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'hood_cowl', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Agile Scout', values: { colorway: 'moonlight_veil', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'circlet', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dread Assassin', values: { colorway: 'crimson_blade', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'mask_cowl', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Nightblade', values: { colorway: 'shadow_drow', accentColor: '#00E5FF', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'mask_cowl', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Hood', values: { colorway: 'crimson_blade', accentColor: '#FF3B6B', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'hood_cowl', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['drow_shadow_dagger', 'assassin_throwing_knives', 'elven_poison_vial', 'underdark_stealth_cloak'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, makeHoodShell, mountPivotAtLocal,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        evalVinylHeadPoint, makeTorsoConformedStrap,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shadow_drow', 'crimson_blade', 'moonlight_veil'], 'shadow_drow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['hood_cowl', 'mask_cowl', 'circlet'], 'hood_cowl');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        shadow_drow: { cloth: '#2B2E42', leather: '#3B2848', metal: '#B8C4D0', skin: '#8E84A6', hair: '#DCE2EE', sole: '#232530', blush: '#B07AA8', gem: '#D946EF' },
        crimson_blade: { cloth: '#2E333B', leather: '#5A2430', metal: '#D4A24C', skin: '#847B9C', hair: '#E8ECF5', sole: '#242026', blush: '#C27488', gem: '#FF3B6B' },
        moonlight_veil: { cloth: '#243F4D', leather: '#352D40', metal: '#C4D2E0', skin: '#9A92B2', hair: '#EEF5FB', sole: '#1E2730', blush: '#A882B4', gem: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.shadow_drow;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.33 * S * buildWidth,
        torsoD: 0.23 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.19 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_drow_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_drow_blush', 'organic_skin', { color: pal.blush, roughness: 0.46, metalness: 0.02 });
    const matCloth = makeMat('mat_drow_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_drow_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_drow_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_drow_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.74 });
    const matSole = makeMat('mat_drow_sole', 'stone_mineral', { color: pal.sole, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matCork = makeMat('mat_drow_cork', 'wood_natural', { color: '#8C6239', roughness: 0.78, metalness: 0.02, microKind: 'cork' });
    const matGlass = makeMat('mat_drow_vial_glass', 'glass_clear', { color: '#C8E6F5', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.52, depthWrite: false });
    const matGem = makeMat('mat_drow_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28, nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_drow_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.leather,
            primaryColor: pal.metal,
            accentColor: gemHex,
            transparentBg: false
        });
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.28,
        emissive: gemHex, emissiveIntensity: nightMode ? 0.55 : 0.08,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.08, nightEmissive: gemHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shadow_drow;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_drow_skin) matByName.mat_drow_skin.color.set(p.skin);
        if (matByName.mat_drow_blush) matByName.mat_drow_blush.color.set(p.blush);
        if (matByName.mat_drow_cloth) matByName.mat_drow_cloth.color.set(p.cloth);
        if (matByName.mat_drow_leather) matByName.mat_drow_leather.color.set(p.leather);
        if (matByName.mat_drow_metal) matByName.mat_drow_metal.color.set(p.metal);
        if (matByName.mat_drow_hair) matByName.mat_drow_hair.color.set(p.hair);
        if (matByName.mat_drow_sole) matByName.mat_drow_sole.color.set(p.sole);
        if (matByName.mat_drow_gem) {
            matByName.mat_drow_gem.color.set(g);
            setDayEmissive(matByName.mat_drow_gem, g, 0.28);
            setNightEmissive(matByName.mat_drow_gem, g, 1.35);
        }
        if (matByName.mat_drow_crest_decal) {
            setDayEmissive(matByName.mat_drow_crest_decal, g, 0.08);
            setNightEmissive(matByName.mat_drow_crest_decal, g, 0.55);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.066 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.195 * S), 0.04 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matCloth));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.013 * S, thickness: 0.015 * S, openFrontDeg: 24, lapelFlare: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('rogue_tunic', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const vestGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.42, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const vestMesh = markNamedPart(makeMesh('rogue_leather_vest', vestGeo, matLeather));
    vestMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(vestMesh);
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('rogue_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.050 * S, 0.022 * S, 0.008 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('rogue_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.014 * S, 0.006 * S, 2, 2.2);
    const buckleGem = makeMesh('rogue_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.rotation.z = Math.PI * 0.25;
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Hero Asymmetry #1: Cross-chest leather bandolier strap + throwing-knife studs + circular elven filigree medallion
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.62, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.78, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.010 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    const bandolierMesh = markNamedPart(makeMesh('rogue_bandolier_strap', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolierMesh);
    bandolierGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const u = 0.26 + i * 0.22;
        const studY = L.torsoH * (0.28 + u * 0.56);
        const studAng = -0.58 + u * 1.10;
        const sp = torsoSpec.evalOuterSurfaceAt(studY, studAng, 0.014 * S);
        const studGeo = makeRoundedBox(0.016 * S, 0.030 * S, 0.014 * S, 0.004 * S, 2, 2.4);
        const stud = makeMesh(`bandolier_dagger_stud_${i}`, studGeo, matMetal);
        stud.position.set(sp[0], sp[1], sp[2]);
        stud.rotation.set(0, studAng, 0.55);
        trunk.torsoPivot.add(stud);
        studGeo.dispose();
    }

    const rCrest = 0.034 * S;
    const crestPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.24, 0.012 * S);
    const crestBezelGeo = makeLatheProfile([
        [0, -0.008 * S], [rCrest, -0.008 * S], [rCrest * 1.04, 0.004 * S], [rCrest * 0.88, 0.010 * S], [0, 0.010 * S]
    ], 16);
    const crestBezel = markNamedPart(makeMesh('rogue_chest_medallion', crestBezelGeo, matMetal));
    crestBezel.rotation.set(Math.PI * 0.5, 0.24, 0);
    crestBezel.position.set(crestPos[0], trunk.toUpperTorsoY(crestPos[1]), crestPos[2]);
    trunk.upperTorsoHost.add(crestBezel);
    crestBezelGeo.dispose();
    mountSurfaceDecal('rogue_crest_emblem', crestBezel, matCrestDecal, [rCrest * 1.56, rCrest * 1.56], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // Hero Asymmetry #2: Left hip leather pouch + right hip glowing elven poison vial
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.38, 0.022 * S);
    const pouchGeo = makeRoundedBox(0.072 * S, 0.086 * S, 0.048 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('rogue_hip_pouch', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.y = Math.PI * 0.42;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const flapGeo = makeRoundedBox(0.076 * S, 0.036 * S, 0.052 * S, 0.010 * S, 2, 2.3);
    const flapMesh = makeMesh('rogue_pouch_flap', flapGeo, matCloth);
    flapMesh.position.set(0, 0.028 * S, 0.004 * S);
    pouchMesh.add(flapMesh);
    flapGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.018 * S, 0.020 * S, 0.012 * S, 0.004 * S, 2, 2.5);
    const pouchClasp = makeMesh('rogue_pouch_clasp', pouchClaspGeo, matMetal);
    pouchClasp.position.set(0, 0.012 * S, 0.028 * S);
    pouchMesh.add(pouchClasp);
    pouchClaspGeo.dispose();

    const rVial = 0.024 * S;
    const vialPos = torsoSpec.evalOuterSurfaceAt(0.075 * S, -1.35, 0.024 * S);
    const vialGroup = K.makeGroup('rogue_poison_vial');
    vialGroup.position.set(vialPos[0], vialPos[1], vialPos[2]);
    vialGroup.rotation.set(0.08, 0, -0.18);
    trunk.torsoPivot.add(vialGroup);

    const vialGlassGeo = makeLatheProfile([
        [0, -0.038 * S], [rVial * 0.72, -0.038 * S], [rVial, -0.018 * S], [rVial * 0.92, 0.012 * S],
        [rVial * 0.46, 0.026 * S], [rVial * 0.56, 0.038 * S], [0, 0.038 * S]
    ], 14);
    vialGroup.add(makeMesh('vial_glass_body', vialGlassGeo, matGlass, false));
    vialGlassGeo.dispose();

    const vialLiquidGeo = makeLatheProfile([
        [0, -0.033 * S], [rVial * 0.62, -0.033 * S], [rVial * 0.82, -0.016 * S], [rVial * 0.74, 0.004 * S], [0, 0.004 * S]
    ], 12);
    vialGroup.add(makeMesh('vial_poison_core', vialLiquidGeo, matGem, false));
    vialLiquidGeo.dispose();

    const vialCorkGeo = makeLatheProfile([
        [0, 0.032 * S], [rVial * 0.42, 0.032 * S], [rVial * 0.48, 0.052 * S], [0, 0.052 * S]
    ], 10);
    vialGroup.add(makeMesh('vial_cork', vialCorkGeo, matCork));
    vialCorkGeo.dispose();

    // Back-View Focal Anchor: X-Harness + Moonsteel Back Crest + Split Assassin Coattails
    const backCrestPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, Math.PI, 0.010 * S);
    const backCrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.082 * S, 0.022 * S, 0.014 * S, 2, 2.5), 0.14);
    const backCrest = markNamedPart(makeMesh('rogue_back_crest', backCrestGeo, matMetal));
    backCrest.position.set(backCrestPos[0], trunk.toUpperTorsoY(backCrestPos[1]), backCrestPos[2]);
    backCrest.rotation.z = Math.PI * 0.25;
    trunk.upperTorsoHost.add(backCrest);
    backCrestGeo.dispose();

    const backGemGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.016 * S, 0.008 * S, 2, 2.3);
    const backGem = makeMesh('rogue_back_gem', backGemGeo, matGem, false);
    backGem.position.set(0, 0, -0.010 * S);
    backCrest.add(backGem);
    backGemGeo.dispose();

    for (const sgn of [-1, 1]) {
        const harnessGeo = makeRoundedBox(0.028 * S, 0.22 * S, 0.016 * S, 0.005 * S, 2, 2.4);
        const harness = makeMesh(`back_harness_strap_${sgn > 0 ? 'l' : 'r'}`, harnessGeo, matLeather);
        harness.position.set(sgn * 0.042 * S, trunk.toUpperTorsoY(L.torsoH * 0.64), backCrestPos[2] + 0.006 * S);
        harness.rotation.z = sgn * 0.42;
        trunk.upperTorsoHost.add(harness);
        harnessGeo.dispose();

        const tailGeo = makeCurvedPatch(0.115 * S, 0.25 * S, 0.014 * S, 1.4 / Math.max(0.06, 0.115 * S), -0.35 / Math.max(0.06, 0.25 * S), { oval: 0.35 });
        const tailMesh = makeMesh(`rogue_coattail_${sgn > 0 ? 'l' : 'r'}`, tailGeo, matCloth);
        tailMesh.position.set(sgn * 0.068 * S, -0.075 * S, -(hipSlice.rz + 0.036 * S));
        tailMesh.rotation.set(0.22, sgn * 0.24, -sgn * 0.08);
        trunk.hipsPivot.add(tailMesh);
        tailGeo.dispose();
    }

    // Neck Bridge & High Rogue Gorget Collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.060 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.078 * S, 0], [0.082 * S, 0.022 * S], [0.072 * S, 0.048 * S], [0.060 * S, 0.048 * S], [0, 0.042 * S]
    ], 16);
    const collarMesh = makeMesh('rogue_neck_collar', collarGeo, matLeather);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.025 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Head, Eyes, Blush, Facial Features & Pointed Dark Elf Ears
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.042 * S, 0.022 * S, 0.012 * S, 0.008 * S, 2, 2.5);
        const blushMesh = makeMesh(`cheek_blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle,
        mouthStyle: headgearStyle === 'mask_cowl' ? 'none' : roleProfile.mouthStyle
    });

    // Long Pointed Dark Elf Ears + Silver Ear Cuffs
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const earBase = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.012 * S);
        const earPts = [
            [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]],
            [earBase[0] + sgn * 0.052 * S, earBase[1] + L.headH * 0.46 + 0.014 * S, earBase[2] - 0.028 * S],
            [earBase[0] + sgn * 0.106 * S, earBase[1] + L.headH * 0.46 + 0.036 * S, earBase[2] - 0.068 * S],
            [earBase[0] + sgn * 0.148 * S, earBase[1] + L.headH * 0.46 + 0.058 * S, earBase[2] - 0.098 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.026 * S, 0.022 * S, 0.013 * S, 0.003 * S], 12, 8, {
            profile: 'blade_lock', aspect: 0.72, normalHint: [0, 1, 0]
        });
        trunk.headPivot.add(markNamedPart(makeMesh(`elf_ear_${tag}`, earGeo, matSkin)));
        earGeo.dispose();

        const cuffGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 12);
        const cuffMesh = makeMesh(`elf_ear_cuff_${tag}`, cuffGeo, matMetal);
        cuffMesh.position.set(earPts[2][0], earPts[2][1], earPts[2][2]);
        cuffMesh.rotation.set(0.35, sgn * 0.85, 0.25);
        trunk.headPivot.add(cuffMesh);
        cuffGeo.dispose();
    }

    // Hair & Headgear (hood_cowl / mask_cowl / circlet)
    const underHood = headgearStyle !== 'circlet';
    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: false, underHelmet: underHood, partXRatio: 0.26
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'hood_cowl' || headgearStyle === 'mask_cowl') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl', faceOpenHalfWDeg: 58, browPeak: 0.018 * S,
            browOverhang: 0.024 * S, tailLength: 0.16 * S, shoulderFlare: 0.022 * S
        });
        const hoodMesh = markNamedPart(makeMesh('rogue_assassin_hood', hoodGeo, matCloth));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const hoodBroochPos = evalVinylHeadPoint(L.headH, 0, 44, 0.036 * S);
        const hoodBroochGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.012 * S, 0.005 * S, 2, 2.3);
        const hoodBrooch = makeMesh('rogue_hood_crest', hoodBroochGeo, matMetal);
        hoodBrooch.position.set(hoodBroochPos[0], hoodBroochPos[1] + L.headH * 0.46, hoodBroochPos[2]);
        hoodBrooch.rotation.z = Math.PI * 0.25;
        trunk.headPivot.add(hoodBrooch);
        hoodBroochGeo.dispose();
    }

    if (headgearStyle === 'mask_cowl') {
        const maskCenter = evalVinylHeadPoint(L.headH, 0, -24, 0.014 * S);
        const maskGeo = makeCurvedPatch(0.19 * S, 0.115 * S, 0.014 * S, 4.4 / Math.max(0.06, 0.19 * S), 1.8 / Math.max(0.06, 0.115 * S), { oval: 0.55 });
        const maskMesh = markNamedPart(makeMesh('rogue_face_mask', maskGeo, matLeather));
        maskMesh.position.set(maskCenter[0], maskCenter[1] + L.headH * 0.46, maskCenter[2]);
        maskMesh.rotation.x = 0.12;
        trunk.headPivot.add(maskMesh);
        maskGeo.dispose();

        const maskTrimGeo = makeRoundedBox(0.034 * S, 0.020 * S, 0.012 * S, 0.004 * S, 2, 2.4);
        const maskTrim = makeMesh('rogue_mask_nose_clasp', maskTrimGeo, matMetal);
        maskTrim.position.set(0, 0.036 * S, 0.010 * S);
        maskMesh.add(maskTrim);
        maskTrimGeo.dispose();
    }

    if (headgearStyle === 'circlet') {
        const circletPts = [];
        for (let i = -4; i <= 4; i++) {
            const az = i * 18;
            const el = 34 - Math.abs(i) * 2.2;
            const p = evalVinylHeadPoint(L.headH, az, el, 0.018 * S);
            circletPts.push([p[0], p[1] + L.headH * 0.46, p[2]]);
        }
        const circletGeo = makeTaperedTube(circletPts, [0.006 * S, 0.008 * S, 0.010 * S, 0.012 * S, 0.015 * S, 0.012 * S, 0.010 * S, 0.008 * S, 0.006 * S], 18, 8, {
            profile: 'd_trim', aspect: 1.4, normalHint: [0, 1, 0]
        });
        trunk.headPivot.add(markNamedPart(makeMesh('elven_circlet_band', circletGeo, matMetal)));
        circletGeo.dispose();

        const gemPos = evalVinylHeadPoint(L.headH, 0, 32, 0.028 * S);
        const circletGemGeo = makeRoundedBox(0.026 * S, 0.034 * S, 0.014 * S, 0.006 * S, 2, 2.2);
        const circletGem = makeMesh('elven_circlet_gem', circletGemGeo, matGem, false);
        circletGem.position.set(gemPos[0], gemPos[1] + L.headH * 0.46, gemPos[2]);
        circletGem.rotation.z = Math.PI * 0.25;
        trunk.headPivot.add(circletGem);
        circletGemGeo.dispose();
    }

    // Skinned Arms, Upper Wraps, Forearm Bracers, Pauldrons & Gloved Mitten Hands
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCloth, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const wrapGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.34, yEndFrac: 0.78, clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.005 * S
        });
        arm.upperAttachFrame.add(makeMesh(`arm_wrap_${side}`, wrapGeo, matLeather));
        wrapGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.84, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`rogue_bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const bracerStudGeo = makeRoundedBox(0.018 * S, 0.052 * S, 0.016 * S, 0.004 * S, 2, 2.4);
        const bracerStud = makeMesh(`bracer_guard_${side}`, bracerStudGeo, matMetal);
        bracerStud.position.set(sgn * 0.048 * S, -L.lowerArmLen * 0.48, 0.008 * S);
        arm.lowerAttachFrame.add(bracerStud);
        bracerStudGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        // Tier 2: Asymmetric left rogue pauldron; Tier 3: Dual bladed dark-elf pauldrons
        const hasPauldron = (pauldronsTier === 2 && side === 'l') || pauldronsTier >= 3;
        if (hasPauldron) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`rogue_pauldron_${side}`, pGeo, matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(pW * 0.78, 0.022 * S, 0.056 * S, 0.006 * S, 2, 2.3), 0.14);
            const pFin = makeMesh(`pauldron_trim_${side}`, pFinGeo, matMetal);
            pFin.position.set(sgn * (pW * 0.42), 0.044 * S, 0);
            pFin.rotation.z = -sgn * 0.32;
            pPivot.add(pFin);
            pFinGeo.dispose();
        }
    }

    // Skinned Legs (Relaxed Agile Rogue Limits), Knee Guards, Thigh Holster & Assassin Boots
    let rightLeg = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matCloth, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-48, 48], y: [-24, 24], z: [-28, 32] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.072 * S, 0.076 * S, 0.016 * S, 4.2 / Math.max(0.05, 0.072 * S), 2.4 / Math.max(0.05, 0.076 * S), { oval: 0.70 }), 0.10);
        const kneeMesh = makeMesh(`rogue_knee_guard_${side}`, kneeGeo, matMetal);
        kneeMesh.position.set(0, -0.022 * S, 0.052 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        if (side === 'r') {
            rightLeg = leg;
            const holsterStrapGeo = makeConformedLimbCuff(leg, {
                segment: 'upper', yStartFrac: 0.34, yEndFrac: 0.58, clearance: 0.014 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
            });
            leg.upperAttachFrame.add(makeMesh('thigh_holster_strap', holsterStrapGeo, matLeather));
            holsterStrapGeo.dispose();

            const sheathGeo = makeRoundedBox(0.032 * S, 0.145 * S, 0.036 * S, 0.008 * S, 2, 2.4, 0.72);
            const sheathMesh = markNamedPart(makeMesh('thigh_dagger_sheath', sheathGeo, matLeather));
            sheathMesh.position.set(-0.068 * S, -L.upperLegLen * 0.48, 0.014 * S);
            sheathMesh.rotation.z = 0.08;
            leg.upperAttachFrame.add(sheathMesh);
            sheathGeo.dispose();

            const sheathTipGeo = makeRoundedBox(0.024 * S, 0.028 * S, 0.026 * S, 0.006 * S, 2, 2.5);
            const sheathTip = makeMesh('thigh_sheath_tip', sheathTipGeo, matMetal);
            sheathTip.position.set(0, -0.068 * S, 0);
            sheathMesh.add(sheathTip);
            sheathTipGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matSole, hardware: matMetal }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    // Soft-Rigged Flowing Assassin Scarf (scarf_1..3_bone)
    buildHumanoidScarf(torsoSpec, trunk, matCloth, {
        scale: S, side: 'l', tailLen: 0.44 * S, tailFlareZ: -0.08 * S, tasselMat: matMetal
    });

    // Mandatory Baseline Sockets + Ranger/Assassin Role Extensions
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [-0.08 * S, trunk.toUpperTorsoY(L.torsoH * 0.72), -L.torsoD * 0.56], [0, Math.PI, 0.28], {
        accepts: ['ammo_quiver']
    });
    if (rightLeg) {
        addSocket('thigh_holster_r', rightLeg.upperBone, [-0.078 * S, -L.upperLegLen * 0.44, 0.018 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee']
        });
    }
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.02 * S, 0.09 * S, pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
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