// Asset: goblin_necromancer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Vinyl Chibi Goblin Necromancer with articulated goblin ears, bone reliquary core, and tiered bone pauldrons.
// Rig: biped_humanoid (lite_11 / standard_15 ready) + ear_l/r_pivot, jaw_pivot, core_pivot, robe_hem_1..2_bone.

export const meta = {
    id: 'goblin_necromancer',
    name: 'Goblin Necromancer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'goblin', 'necromancer', 'mage', 'fantasy', 'undead', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'grave_moss', options: ['grave_moss', 'crypt_violet', 'ashen_bone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.96, min: 0.86, max: 1.14, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'mage_hood', options: ['mage_hood', 'skull_crown', 'bare_ears'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 0.95, min: 0.8, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Grave Moss Hood', values: { colorway: 'grave_moss', accentColor: '', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'mage_hood', nightMode: false, scale: 0.95 } },
        compact_min: { label: 'Lean Acolyte', values: { colorway: 'grave_moss', accentColor: '', buildWidth: 0.86, pauldronsTier: 1, headgearStyle: 'bare_ears', nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Crypt Overlord', values: { colorway: 'crypt_violet', accentColor: '', buildWidth: 1.14, pauldronsTier: 3, headgearStyle: 'skull_crown', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Soulfire Ritual', values: { colorway: 'crypt_violet', accentColor: '#39FF88', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'mage_hood', nightMode: true, scale: 0.95 } },
        alt_silhouette: { label: 'Ashen Bone Lord', values: { colorway: 'ashen_bone', accentColor: '#FF3B6B', buildWidth: 0.93, pauldronsTier: 3, headgearStyle: 'bare_ears', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['necromancer_skull_staff', 'bone_phylactery_lantern', 'undead_skeletal_hound', 'crypt_summoning_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHoodShell, mountPivotAtLocal, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['grave_moss', 'crypt_violet', 'ashen_bone'], 'grave_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.86, 1.14, 0.96);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['mage_hood', 'skull_crown', 'bare_ears'], 'mage_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.15, 0.95);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        grave_moss: {
            skin: '#6E9B5B', robe: '#2E2B3D', sash: '#5A3252', leather: '#4A3528',
            bone: '#E6DEC8', metal: '#6A707A', hair: '#2A2E36', gem: '#39FF88', glass: '#9CEBD0'
        },
        crypt_violet: {
            skin: '#5E8868', robe: '#3A2447', sash: '#7C2E4B', leather: '#3B2A26',
            bone: '#DDD4C4', metal: '#B89652', hair: '#262432', gem: '#C060FF', glass: '#D0B4F8'
        },
        ashen_bone: {
            skin: '#7D9668', robe: '#353B40', sash: '#8C3440', leather: '#5A3F2B',
            bone: '#EFE8D8', metal: '#8E98A4', hair: '#332E2C', gem: '#FF3B6B', glass: '#F4B0C4'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.grave_moss;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.33 * S * buildWidth,
        torsoD: 0.235 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.192 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.094 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_goblin_skin', 'organic_skin', { color: pal.skin, roughness: 0.45, metalness: 0.02 });
    const matRobe = makeMat('mat_necro_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matSash = makeMat('mat_necro_sash', 'cloth_accent', { color: pal.sash, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_necro_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBone = makeMat('mat_necro_bone', 'primary_surface', { color: pal.bone, roughness: 0.56, metalness: 0.03, microKind: 'horn_bone' });
    const matMetal = makeMat('mat_necro_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30 });
    const matHair = makeMat('mat_goblin_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_necro_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGem = makeMat('mat_necro_soulcore', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_necro_rune_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E1A28';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.47, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.76, h * 0.68);
        ctx.lineTo(w * 0.24, h * 0.68);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.52, w * 0.12, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.25, metalness: 0.15,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.grave_moss;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_goblin_skin) matByName.mat_goblin_skin.color.set(p.skin);
        if (matByName.mat_necro_robe) matByName.mat_necro_robe.color.set(p.robe);
        if (matByName.mat_necro_sash) matByName.mat_necro_sash.color.set(p.sash);
        if (matByName.mat_necro_leather) matByName.mat_necro_leather.color.set(p.leather);
        if (matByName.mat_necro_bone) matByName.mat_necro_bone.color.set(p.bone);
        if (matByName.mat_necro_metal) matByName.mat_necro_metal.color.set(p.metal);
        if (matByName.mat_goblin_hair) matByName.mat_goblin_hair.color.set(p.hair);
        if (matByName.mat_necro_glass) matByName.mat_necro_glass.color.set(p.glass);
        if (matByName.mat_necro_soulcore) {
            matByName.mat_necro_soulcore.color.set(g);
            setDayEmissive(matByName.mat_necro_soulcore, g, 0.30);
            setNightEmissive(matByName.mat_necro_soulcore, g, 1.40);
        }
        if (matByName.mat_necro_rune_decal) {
            setDayEmissive(matByName.mat_necro_rune_decal, g, 0.22);
            setNightEmissive(matByName.mat_necro_rune_decal, g, 1.05);
        }
    });

    // 1. Humanoid Rig Trunk & Pelvis
    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.205 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matRobe);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    // 2. Layered Necromancer Robe, Rib-Plate Harness & Waist Belt (<= 3 stacked shells)
    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 26, lapelFlare: 0.014 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('necro_robe_tunic', tunicGeo, matRobe)));
    tunicGeo.dispose();

    const chestHarnessGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.52, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const chestHarness = markNamedPart(makeMesh('necro_chest_harness', chestHarnessGeo, matSash));
    chestHarness.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestHarness);
    chestHarnessGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.017 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('necro_waist_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    // Sculpted Skull Belt Buckle
    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.008 * S);
    const skullCraniumGeo = makeRoundedBox(0.058 * S, 0.048 * S, 0.030 * S, 0.014 * S, 2, 2.3, 1.06);
    const buckleSkull = markNamedPart(makeMesh('belt_skull_buckle', skullCraniumGeo, matBone));
    buckleSkull.position.set(bucklePos[0], bucklePos[1] + 0.006 * S, bucklePos[2]);
    trunk.torsoPivot.add(buckleSkull);
    skullCraniumGeo.dispose();

    const skullJawGeo = makeRoundedBox(0.036 * S, 0.022 * S, 0.024 * S, 0.006 * S, 2, 2.2, 0.92);
    const buckleJaw = makeMesh('belt_skull_jaw', skullJawGeo, matBone);
    buckleJaw.position.set(bucklePos[0], bucklePos[1] - 0.020 * S, bucklePos[2] - 0.002 * S);
    trunk.torsoPivot.add(buckleJaw);
    skullJawGeo.dispose();

    for (const sgn of [-1, 1]) {
        const eyeGeo = new THREE.SphereGeometry(0.008 * S, 8, 8);
        const eyeMesh = makeMesh(`belt_skull_eye_${sgn > 0 ? 'l' : 'r'}`, eyeGeo, matGem, false);
        eyeMesh.position.set(bucklePos[0] + sgn * 0.014 * S, bucklePos[1] + 0.006 * S, bucklePos[2] + 0.013 * S);
        trunk.torsoPivot.add(eyeMesh);
        eyeGeo.dispose();
    }

    // Chest Rune Medallion + Circular Canvas Decal
    const medalPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.008 * S);
    const rMedal = 0.034 * S;
    const medalGeo = makeLatheProfile([
        [0, -0.008 * S], [rMedal * 0.92, -0.008 * S], [rMedal, 0], [rMedal * 0.94, 0.010 * S], [0, 0.010 * S]
    ], 16);
    const medalMesh = makeMesh('chest_rune_medallion', medalGeo, matMetal);
    medalMesh.rotation.x = Math.PI * 0.5;
    medalMesh.position.set(medalPos[0], trunk.toUpperTorsoY(medalPos[1]), medalPos[2]);
    trunk.upperTorsoHost.add(medalMesh);
    medalGeo.dispose();
    mountSurfaceDecal('chest_rune_sigil', medalMesh, matRuneDecal, [rMedal * 1.72, rMedal * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // Macro Hero Asymmetry #1: Diagonal Bone-Charm Bandolier
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.82, 0.012 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.95, 0.012 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.014 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('necro_bone_bandolier', strapGeo, matLeather)));
    strapGeo.dispose();

    const charmAngles = [0.46, 0.14, -0.24];
    const charmYs = [L.torsoH * 0.70, L.torsoH * 0.52, L.torsoH * 0.34];
    for (let i = 0; i < 3; i++) {
        const cPos = torsoSpec.evalOuterSurfaceAt(charmYs[i], charmAngles[i], 0.018 * S);
        const fangGeo = makeTaperedTube([[0, 0.016 * S, 0], [0.004 * S, 0, 0.008 * S], [0.002 * S, -0.028 * S, 0.004 * S]], [0.009 * S, 0.006 * S, 0.002 * S], 8, 6);
        const fang = makeMesh(`bandolier_fang_${i + 1}`, fangGeo, matBone);
        fang.position.set(cPos[0], cPos[1], cPos[2]);
        fang.rotation.set(0.12, charmAngles[i], (rand() - 0.5) * 0.14);
        trunk.torsoPivot.add(fang);
        fangGeo.dispose();
    }

    // Macro Hero Asymmetry #2: Right-Hip Soul Phylactery Vial & Left-Hip Grimoire Pouch
    const vialAnchor = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.32, 0.022 * S);
    const rVial = 0.024 * S;
    const vialGlassGeo = makeLatheProfile([
        [0, -0.048 * S], [rVial * 0.85, -0.044 * S], [rVial, -0.018 * S], [rVial * 0.96, 0.022 * S], [rVial * 0.55, 0.036 * S], [0, 0.036 * S]
    ], 12);
    const vialGlass = markNamedPart(makeMesh('hip_phylactery_vial', vialGlassGeo, matGlass, false));
    vialGlass.position.set(vialAnchor[0], vialAnchor[1] - 0.03 * S, vialAnchor[2]);
    vialGlass.rotation.z = -0.14;
    trunk.torsoPivot.add(vialGlass);
    vialGlassGeo.dispose();

    const vialCoreGeo = new THREE.OctahedronGeometry(rVial * 0.62, 1);
    const vialCore = makeMesh('hip_phylactery_soul', vialCoreGeo, matGem, false);
    vialCore.position.set(0, -0.012 * S, 0);
    vialGlass.add(vialCore);
    vialCoreGeo.dispose();

    const vialCapGeo = makeLatheProfile([
        [0, 0.032 * S], [rVial * 0.68, 0.032 * S], [rVial * 0.64, 0.052 * S], [0, 0.052 * S]
    ], 10);
    const vialCap = makeMesh('hip_phylactery_cap', vialCapGeo, matMetal);
    vialGlass.add(vialCap);
    vialCapGeo.dispose();

    const pouchAnchor = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.38, 0.020 * S);
    const pouchGeo = makeRoundedBox(0.042 * S, 0.082 * S, 0.072 * S, 0.014 * S, 2, 2.3, 0.92);
    const beltPouch = markNamedPart(makeMesh('hip_grimoire_pouch', pouchGeo, matLeather));
    beltPouch.position.set(pouchAnchor[0], pouchAnchor[1] - 0.025 * S, pouchAnchor[2]);
    beltPouch.rotation.z = 0.12;
    trunk.torsoPivot.add(beltPouch);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.026 * S, 0.004 * S, 2, 2.2);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matMetal);
    pouchClasp.position.set(0.020 * S, 0.008 * S, 0);
    beltPouch.add(pouchClasp);
    pouchClaspGeo.dispose();

    // 3. Neck Column & Sculpted Ritual Collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const rCollar = 0.088 * S;
    const collarGeo = makeLatheProfile([
        [0.064 * S, -0.022 * S], [rCollar * 1.04, -0.022 * S], [rCollar * 1.12, 0.008 * S],
        [rCollar * 0.96, 0.028 * S], [0.064 * S, 0.020 * S]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('necro_ritual_collar', collarGeo, matSash));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // 4. Back-3/4 Focal Anchor: Dorsal Bone Reliquary Cage & Energy Core (`core_pivot`) + Strapped Scroll
    const backAnchorZ = -(L.torsoD * 0.5 + 0.048 * S);
    const reliquaryBaseY = trunk.toUpperTorsoY(L.torsoH * 0.64);
    const cageFrameGeo = makeRoundedBox(0.14 * S, 0.19 * S, 0.052 * S, 0.016 * S, 2, 2.3, 0.90);
    const cageFrame = markNamedPart(makeMesh('back_reliquary_frame', cageFrameGeo, matLeather));
    cageFrame.position.set(0, reliquaryBaseY, backAnchorZ + 0.024 * S);
    trunk.upperTorsoHost.add(cageFrame);
    cageFrameGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, reliquaryBaseY, backAnchorZ - 0.024 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    });
    const rCore = 0.036 * S;
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCore, 0)), 0.16);
    const coreCrystal = markNamedPart(makeMesh('reliquary_soul_crystal', coreGeo, matGem, false));
    coreCrystal.scale.set(0.85, 1.35, 0.85);
    corePivot.add(coreCrystal);
    coreGeo.dispose();

    for (const sideSgn of [-1, 1]) {
        for (const rowY of [-0.042 * S, 0.036 * S]) {
            const ribGeo = makeTaperedTube([
                [sideSgn * 0.042 * S, rowY, 0.036 * S],
                [sideSgn * 0.068 * S, rowY + 0.008 * S, -0.008 * S],
                [sideSgn * 0.026 * S, rowY + 0.016 * S, -0.046 * S]
            ], [0.011 * S, 0.009 * S, 0.006 * S], 10, 6);
            const ribMesh = makeMesh(`reliquary_rib_${sideSgn > 0 ? 'l' : 'r'}_${rowY > 0 ? 'top' : 'bot'}`, ribGeo, matBone);
            ribMesh.position.set(0, reliquaryBaseY, backAnchorZ - 0.012 * S);
            trunk.upperTorsoHost.add(ribMesh);
            ribGeo.dispose();
        }
    }

    const scrollGeo = makeLatheProfile([
        [0, -0.095 * S], [0.024 * S, -0.095 * S], [0.022 * S, 0], [0.024 * S, 0.095 * S], [0, 0.095 * S]
    ], 12);
    const backScroll = markNamedPart(makeMesh('back_ritual_scroll', scrollGeo, matBone));
    backScroll.position.set(0.015 * S, trunk.toUpperTorsoY(L.torsoH * 0.28), backAnchorZ + 0.012 * S);
    backScroll.rotation.set(0, 0.08, Math.PI * 0.5 + 0.18);
    trunk.upperTorsoHost.add(backScroll);
    scrollGeo.dispose();

    // 5. Skinned Rear Robe Coattail (`robe_hem_1..2_bone`)
    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.05 * S, -(pelvisD * 0.5 + 0.016 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 36], y: [-18, 18], z: [-18, 18] }
    });
    const robeTailGeo = makeSubdividedSheet(0.27 * S * buildWidth, 0.42 * S, 0.014 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.86, bottomWidthRatio: 1.24,
        curveZ: -0.045 * S, slopeZ: -0.03 * S, wrapCurvX: 1.15, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const robeTailRig = bindAutoSkinByAxis('necro_robe_coattail', robeTailGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot, ignoreGroundAlign: true
    });
    robeTailGeo.dispose();
    for (const b of robeTailRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-12, 34], y: [-16, 16], z: [-16, 16] } });
    }

    // 6. Goblin Head, Slit Glowing Eyes, Tusked Jaw Morphs & Articulated Pointed Ears
    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.072 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, teeth: matBone
    }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw', accentColor: gemHex
    });

    // Articulated Long Pointed Goblin Ears (`ear_l_pivot`, `ear_r_pivot`)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earOrigin = evalVinylHeadPoint(L.headH, sgn * 88, -6, -0.018 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earOrigin[0], headCenterY + earOrigin[1], earOrigin[2]], {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-24, 24], z: side === 'l' ? [-18, 28] : [-28, 18] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.085 * S, 0.012 * S, -0.018 * S],
            [sgn * 0.175 * S, 0.036 * S, -0.048 * S],
            [sgn * 0.235 * S, 0.052 * S, -0.072 * S]
        ], [0.038 * S, 0.032 * S, 0.018 * S, 0.004 * S], 12, 8, {
            profile: 'blade_lock', aspect: 0.48, normalHint: [0, 0, 1]
        });
        const earMesh = markNamedPart(makeMesh(`goblin_ear_${side}`, earGeo, matSkin));
        earPivot.add(earMesh);
        earGeo.dispose();

        if (side === 'l') {
            for (let ri = 0; ri < 2; ri++) {
                const ringGeo = new THREE.TorusGeometry((0.022 - ri * 0.004) * S, 0.0045 * S, 8, 14);
                const earRing = makeMesh(`ear_l_ring_${ri + 1}`, ringGeo, matMetal);
                earRing.position.set(0.095 * S + ri * 0.036 * S, 0.014 * S + ri * 0.008 * S, -0.020 * S - ri * 0.010 * S);
                earRing.rotation.set(0.2, Math.PI * 0.5, 0.15);
                earPivot.add(earRing);
                ringGeo.dispose();
            }
        }
    }

    // 7. Headgear Structure Knob (`mage_hood` | `skull_crown` | `bare_ears`)
    if (headgearStyle === 'mage_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', expand: 1.07, crownExpand: 1.12, sideExpand: 1.06, backExpand: 1.12,
            faceOpenHalfWDeg: 60, faceTopElevDeg: 34, browOverhang: 0.034 * S, tailLength: 0.15 * S, tailDroop: 0.05 * S
        });
        const hoodMesh = markNamedPart(makeMesh('necro_mage_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browPinPos = evalVinylHeadPoint(L.headH, 24, 38, 0.038 * S);
        const browPinGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), 0.14);
        const browPin = makeMesh('hood_brow_gem', browPinGeo, matGem, false);
        browPin.position.set(browPinPos[0], headCenterY + browPinPos[1], browPinPos[2]);
        trunk.headPivot.add(browPin);
        browPinGeo.dispose();
    } else if (headgearStyle === 'skull_crown') {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(underHair.group);

        const crownPts = [];
        const crownSegs = 16;
        for (let i = 0; i < crownSegs; i++) {
            const ang = (i / crownSegs) * 360;
            const pt = evalVinylHeadPoint(L.headH, ang, 30, 0.016 * S);
            crownPts.push([pt[0], headCenterY + pt[1], pt[2]]);
        }
        const crownGeo = makeTaperedTube(crownPts, 0.016 * S, 24, 8, { closed: true, profile: 'd_trim' });
        trunk.headPivot.add(markNamedPart(makeMesh('necro_skull_circlet', crownGeo, matBone)));
        crownGeo.dispose();

        const crestPt = evalVinylHeadPoint(L.headH, 0, 36, 0.024 * S);
        const crestGeo = makeRoundedBox(0.068 * S, 0.062 * S, 0.036 * S, 0.016 * S, 2, 2.3, 1.05);
        const crestMesh = markNamedPart(makeMesh('crown_skull_crest', crestGeo, matBone));
        crestMesh.position.set(crestPt[0], headCenterY + crestPt[1], crestPt[2]);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)), 0.14);
        const crownGem = makeMesh('crown_soul_gem', crownGemGeo, matGem, false);
        crownGem.position.set(crestPt[0], headCenterY + crestPt[1] + 0.008 * S, crestPt[2] + 0.018 * S);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const hBase = evalVinylHeadPoint(L.headH, sgn * 36, 36, 0.018 * S);
            const hornGeo = makeTaperedTube([
                [hBase[0], headCenterY + hBase[1], hBase[2]],
                [hBase[0] + sgn * 0.045 * S, headCenterY + hBase[1] + 0.055 * S, hBase[2] + 0.015 * S],
                [hBase[0] + sgn * 0.072 * S, headCenterY + hBase[1] + 0.115 * S, hBase[2] - 0.010 * S]
            ], [0.020 * S, 0.013 * S, 0.004 * S], 10, 7);
            trunk.headPivot.add(makeMesh(`crown_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBone));
            hornGeo.dispose();
        }
    } else {
        const mohawk = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBone });
        mohawk.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(mohawk.group);
    }

    // 8. Skinned Arms, Cuffs, Vinyl Mitten Hands & Tiered Bone Pauldrons
    const armLimitScale = roleProfile.limitsScale || 1.0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(makeMesh(`necro_bracer_${side}`, cuffGeo, matLeather));
        cuffGeo.dispose();

        const bangleGeo = new THREE.TorusGeometry(0.048 * S, 0.007 * S, 8, 14);
        const bangle = makeMesh(`wrist_bone_bangle_${side}`, bangleGeo, matBone);
        bangle.rotation.x = Math.PI * 0.5;
        bangle.position.set(0, -L.lowerArmLen * 0.72, 0);
        arm.lowerAttachFrame.add(bangle);
        bangleGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matBone));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeRoundedBox(pW * 0.65, 0.018 * S, 0.095 * S, 0.006 * S, 2, 2.2);
            const pTrim = makeMesh(`pauldron_trim_${side}`, pTrimGeo, matMetal);
            pTrim.position.set(sgn * (pW * 0.28), 0.038 * S, 0);
            pTrim.rotation.z = -sgn * 0.32;
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                for (const zOff of [-0.028 * S, 0.028 * S]) {
                    const spikeGeo = makeTaperedTube([
                        [sgn * (pW * 0.36), 0.034 * S, zOff],
                        [sgn * (pW * 0.58), 0.088 * S, zOff * 1.15],
                        [sgn * (pW * 0.66), 0.128 * S, zOff * 1.1]
                    ], [0.016 * S, 0.010 * S, 0.003 * S], 8, 6);
                    pPivot.add(makeMesh(`pauldron_spike_${side}_${zOff > 0 ? 'f' : 'b'}`, spikeGeo, matBone));
                    spikeGeo.dispose();
                }
            }
        }
    }

    // 9. Skinned Legs & Necromancer Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matRobe, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper };
        if (upperSpec.limitsDeg && upperSpec.limitsDeg.x) {
            upperSpec.limitsDeg = {
                ...upperSpec.limitsDeg,
                x: [Math.round(upperSpec.limitsDeg.x[0] * armLimitScale), Math.round(upperSpec.limitsDeg.x[1] * armLimitScale)]
            };
        }
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeWrapGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.04, yEndFrac: 0.32, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.004 * S });
        leg.lowerAttachFrame.add(makeMesh(`shin_wrap_${side}`, kneeWrapGeo, matSash));
        kneeWrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S });
    }

    // 10. Standard & Role-Specific Sockets + Physics Collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -(L.torsoD * 0.56)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.56, 0.05 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-(L.shoulderHalfW + 0.02 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.11 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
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