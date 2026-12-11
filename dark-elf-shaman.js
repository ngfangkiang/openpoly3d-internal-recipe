// Asset: dark_elf_shaman | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Dark Elf Shaman: pointed ears, layered shaman robes, antler/hood headgear,
// bone-totem back focal anchor, skinned robe coattails, diagonal bandolier & glowing spirit core.

export const meta = {
    id: 'dark_elf_shaman',
    name: 'Dark Elf Shaman',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'dark_elf', 'shaman', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shadow_grove', options: ['shadow_grove', 'blood_moon', 'ashen_oracle'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'antler_crown', options: ['antler_crown', 'shaman_hood', 'bare_circlet'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shadow Grove', values: { colorway: 'shadow_grove', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'antler_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Acolyte Initiate', values: { colorway: 'shadow_grove', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'bare_circlet', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Blood Shaman', values: { colorway: 'blood_moon', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'antler_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Ashen Spirit', values: { colorway: 'ashen_oracle', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'shaman_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hooded Ritualist', values: { colorway: 'blood_moon', accentColor: '#FF3B6B', buildWidth: 0.94, pauldronsTier: 3, headgearStyle: 'shaman_hood', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['shaman_spirit_staff', 'bone_totem_talisman', 'moonlit_shrine_altar', 'shadow_wolf_familiar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHoodShell, makeBonePivot, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye,
        buildHumanoidFacialFeatures, buildStylizedHairstyle, makeSkinnedLimb,
        makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidScarf,
        bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shadow_grove', 'blood_moon', 'ashen_oracle'], 'shadow_grove');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['antler_crown', 'shaman_hood', 'bare_circlet'], 'antler_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        shadow_grove: {
            robe: '#2C3D42', leather: '#462F24', darkTrim: '#232730', bone: '#DDD2BE',
            metal: '#C99A48', skin: '#7A728A', hair: '#DCE2EC', scarf: '#385C54', gem: '#3CE6A8'
        },
        blood_moon: {
            robe: '#4A2334', leather: '#3B231E', darkTrim: '#241B22', bone: '#D8C8B4',
            metal: '#D48A4C', skin: '#6F6780', hair: '#E6E0D6', scarf: '#6E2B3E', gem: '#FF3B6B'
        },
        ashen_oracle: {
            robe: '#2E3446', leather: '#363238', darkTrim: '#1F222C', bone: '#D2CCC4',
            metal: '#9FA8B6', skin: '#868096', hair: '#C8D2E0', scarf: '#3E4C66', gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.shadow_grove;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_shaman_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matRobe = makeMat('mat_shaman_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarf = makeMat('mat_shaman_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_shaman_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matDarkTrim = makeMat('mat_shaman_dark_trim', 'secondary_trim', { color: pal.darkTrim, roughness: 0.78, metalness: 0.04 });
    const matBone = makeMat('mat_shaman_bone', 'stone_mineral', { color: pal.bone, roughness: 0.64, metalness: 0.02, microKind: 'horn_bone' });
    const matMetal = makeMat('mat_shaman_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_shaman_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_shaman_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const matTotemSigil = makeCanvasDecal('mat_shaman_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#25212C';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.03, rOuter * 0.46, Math.PI * 0.2, Math.PI * 1.8);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.62);
        ctx.lineTo(cx, cy + rOuter * 0.62);
        ctx.moveTo(cx - rOuter * 0.38, cy - rOuter * 0.12);
        ctx.lineTo(cx + rOuter * 0.38, cy - rOuter * 0.12);
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy + rOuter * 0.18, rOuter * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.2,
        emissive: gemHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shadow_grove;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_shaman_skin) matByName.mat_shaman_skin.color.set(p.skin);
        if (matByName.mat_shaman_robe) matByName.mat_shaman_robe.color.set(p.robe);
        if (matByName.mat_shaman_scarf) matByName.mat_shaman_scarf.color.set(p.scarf);
        if (matByName.mat_shaman_leather) matByName.mat_shaman_leather.color.set(p.leather);
        if (matByName.mat_shaman_dark_trim) matByName.mat_shaman_dark_trim.color.set(p.darkTrim);
        if (matByName.mat_shaman_bone) matByName.mat_shaman_bone.color.set(p.bone);
        if (matByName.mat_shaman_metal) matByName.mat_shaman_metal.color.set(p.metal);
        if (matByName.mat_shaman_hair) matByName.mat_shaman_hair.color.set(p.hair);
        if (matByName.mat_shaman_gem) {
            matByName.mat_shaman_gem.color.set(g);
            setDayEmissive(matByName.mat_shaman_gem, g, 0.28);
            setNightEmissive(matByName.mat_shaman_gem, g, 1.4);
        }
        if (matByName.mat_shaman_sigil) {
            setDayEmissive(matByName.mat_shaman_sigil, g, 0.22);
            setNightEmissive(matByName.mat_shaman_sigil, g, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matDarkTrim);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('shaman_torso', torsoSpec.makeTorsoGeo(), matDarkTrim));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 18, lapelFlare: 0.012 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_tunic', tunicGeo, matRobe)));
    tunicGeo.dispose();

    const mantleGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.62, L.torsoH * 0.93, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const mantleMesh = markNamedPart(makeMesh('shaman_mantle', mantleGeo, matLeather));
    mantleMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(mantleMesh);
    mantleGeo.dispose();

    const obiGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_obi_belt', obiGeo, matLeather)));
    obiGeo.dispose();

    const beltBucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.064 * S, 0.056 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleMesh = makeMesh('shaman_belt_buckle', buckleGeo, matBone);
    buckleMesh.position.set(beltBucklePos[0], beltBucklePos[1], beltBucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.024 * S, 0.028 * S, 0.016 * S, 0.006 * S, 2, 2.2);
    const buckleGem = makeMesh('shaman_belt_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(beltBucklePos[0], beltBucklePos[1], beltBucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Hero Asymmetry 1: Diagonal shamanic bone-charm bandolier + glowing chest spirit core (core_pivot)
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.72, 0.014 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.15, 0.014 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.026 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const coreAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, 0.14, 0.018 * S);
    const corePivot = makeBonePivot('core_pivot', trunk.upperTorsoHost, [coreAnchor[0], trunk.toUpperTorsoY(coreAnchor[1]), coreAnchor[2]], {
        role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-35, 35] }, idleMotion: { bobAmpMeters: 0.005 * S, bobHz: 0.9 }
    });
    const coreFrameGeo = makeLatheProfile([[0, -0.012 * S], [0.036 * S, -0.010 * S], [0.040 * S, 0], [0.034 * S, 0.012 * S], [0, 0.014 * S]], 16);
    const coreFrame = makeMesh('spirit_core_bezel', coreFrameGeo, matMetal);
    coreFrame.rotation.x = Math.PI * 0.5;
    corePivot.add(coreFrame);
    coreFrameGeo.dispose();

    const coreCrystalGeo = makeLatheProfile([[0, -0.022 * S], [0.022 * S, -0.004 * S], [0.024 * S, 0.008 * S], [0, 0.028 * S]], 8);
    const coreCrystal = markNamedPart(makeMesh('spirit_core_crystal', coreCrystalGeo, matGem, false));
    coreCrystal.rotation.x = Math.PI * 0.5;
    coreCrystal.position.set(0, 0, 0.008 * S);
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const u = 0.25 + i * 0.25;
        const cPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * (0.28 + u * 0.44), -0.7 + u * 1.15, 0.026 * S);
        const fangGeo = makeTaperedTube([[0, 0, 0], [0.005 * S, -0.032 * S, 0.006 * S]], [0.008 * S, 0.002 * S], 6, 6);
        const fang = makeMesh(`bandolier_fang_${i}`, fangGeo, matBone);
        fang.position.set(cPos[0], cPos[1], cPos[2]);
        trunk.torsoPivot.add(fang);
        fangGeo.dispose();
    }

    // Hero Asymmetry 2: Left-hip reagent pouch + right-hip hanging bone talisman
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, 1.32, 0.010 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.095 * S, 0.088 * S, 0.018 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('shaman_hip_pouch_l', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0] + 0.018 * S, pouchPos[1] - 0.025 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.024 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('shaman_pouch_clasp', pouchClaspGeo, matMetal);
    pouchClasp.position.set(pouchPos[0] + 0.048 * S, pouchPos[1] - 0.018 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const rightFetishPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.38, 0.012 * S);
    const fetishGeo = makeLatheProfile([[0, -0.048 * S], [0.018 * S, -0.016 * S], [0.022 * S, 0.018 * S], [0, 0.038 * S]], 10);
    const fetishMesh = makeMesh('shaman_hip_fetish_r', fetishGeo, matBone);
    fetishMesh.position.set(rightFetishPos[0] - 0.012 * S, rightFetishPos[1] - 0.045 * S, rightFetishPos[2]);
    trunk.torsoPivot.add(fetishMesh);
    fetishGeo.dispose();

    // Soft-skinned rear shaman robe coattail anchored on hipsPivot
    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.016 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 42], z: [-18, 18] }
    });
    const coattailGeo = makeSubdividedSheet(pelvisW * 0.96, 0.44 * S, 0.014 * S, {
        segX: 8, segY: 10, topWidthRatio: 0.88, bottomWidthRatio: 1.24,
        curveZ: -0.055 * S, wrapCurvX: 1.15, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('shaman_robe_hem', coattailGeo, matRobe, {
        boneCount: 3, bonePrefix: 'robe_hem', axis: 'y', invert: true, parent: robeHemPivot, ignoreGroundAlign: true
    });
    coattailRig.mesh.receiveShadow = false;
    coattailRig.bones.forEach((b) => registerJoint(b, {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-14, 38], z: [-18, 18] }
    }));
    coattailGeo.dispose();

    // Front waist shamanic loincloth tabard
    const tabardGeo = makeSubdividedSheet(0.15 * S * buildWidth, 0.34 * S, 0.012 * S, {
        segX: 5, segY: 6, topWidthRatio: 0.86, bottomWidthRatio: 1.08,
        curveZ: 0.025 * S, wrapCurvX: -0.6, centered: false
    });
    const tabardMesh = markNamedPart(makeMesh('shaman_front_tabard', tabardGeo, matScarf));
    tabardMesh.position.set(0, 0.05 * S, pelvisD * 0.5 + 0.016 * S);
    trunk.hipsPivot.add(tabardMesh);
    tabardGeo.dispose();

    // Dedicated Back-View Focal Anchor: Carved Wood/Bone Shamanic Spirit Ring + Circular Rune Medallion
    const backDiscZ = -(L.torsoD * 0.5 + 0.044 * S);
    const backDiscY = trunk.toUpperTorsoY(L.torsoH * 0.64);
    const totemRingGeo = makeLatheProfile([
        [0, -0.014 * S], [0.105 * S, -0.014 * S], [0.115 * S, 0],
        [0.105 * S, 0.014 * S], [0, 0.014 * S]
    ], 20);
    const totemDisc = markNamedPart(makeMesh('back_spirit_drum', totemRingGeo, matBone));
    totemDisc.rotation.x = Math.PI * 0.5;
    totemDisc.position.set(0, backDiscY, backDiscZ);
    trunk.upperTorsoHost.add(totemDisc);
    totemRingGeo.dispose();

    const totemRimGeo = new THREE.TorusGeometry(0.118 * S, 0.014 * S, 8, 22);
    const totemRim = makeMesh('back_totem_rim', totemRimGeo, matMetal);
    totemRim.position.set(0, backDiscY, backDiscZ);
    trunk.upperTorsoHost.add(totemRim);
    totemRimGeo.dispose();

    mountSurfaceDecal('back_totem_sigil', totemDisc, matTotemSigil, [0.175 * S, 0.175 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    for (const sgn of [-1, 1]) {
        const hornBackGeo = makeTaperedTube([
            [sgn * 0.088 * S, backDiscY + 0.055 * S, backDiscZ],
            [sgn * 0.155 * S, backDiscY + 0.145 * S, backDiscZ - 0.025 * S],
            [sgn * 0.135 * S, backDiscY + 0.235 * S, backDiscZ - 0.012 * S]
        ], [0.016 * S, 0.011 * S, 0.004 * S], 10, 8);
        trunk.upperTorsoHost.add(makeMesh(`back_totem_horn_${sgn > 0 ? 'l' : 'r'}`, hornBackGeo, matBone));
        hornBackGeo.dispose();
    }

    // Neck column + sculpted ritual bone-bead necklace
    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const rCollar = 0.082 * S;
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const rBead = (i === 0 || i === 4) ? 0.018 * S : 0.014 * S;
        const beadGeo = new THREE.SphereGeometry(rBead, 8, 6);
        const bead = makeMesh(`neck_bead_${i}`, beadGeo, i % 2 === 0 ? matBone : matMetal);
        bead.position.set(Math.sin(ang) * rCollar, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), Math.cos(ang) * rCollar);
        trunk.upperTorsoHost.add(bead);
        beadGeo.dispose();
    }

    // Head, Eyes, 6-Channel Morphs & Long Pointed Dark Elf Ears
    const headMesh = markNamedPart(makeMesh('shaman_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'sculpted_cavity'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.012 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]], {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-18, 18], z: [-15, 15] }
        });
        const earOffset = makeOffsetGroup(earPivot, `ear_${side}_offset`, { rot: [0.06, -sgn * 0.24, sgn * 0.14] });
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.068 * S, 0.018 * S, -0.022 * S],
            [sgn * 0.142 * S, 0.044 * S, -0.056 * S]
        ], [0.024 * S, 0.016 * S, 0.004 * S], 10, 8, { profile: 'blade_lock', aspect: 1.35, normalHint: [0, 1, 0] });
        earOffset.add(markNamedPart(makeMesh(`elf_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        const earRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
        const earRing = makeMesh(`elf_ear_cuff_${side}`, earRingGeo, matMetal);
        earRing.position.set(sgn * 0.088 * S, 0.026 * S, -0.032 * S);
        earRing.rotation.set(0, sgn * 0.35, Math.PI * 0.45);
        earOffset.add(earRing);
        earRingGeo.dispose();
    }

    // Hair & Headgear Variants
    const hairOpts = headgearStyle === 'shaman_hood'
        ? { underHelmet: true, hasAhoge: false }
        : { hasAhoge: headgearStyle === 'bare_circlet' };
    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, hairOpts);
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'shaman_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', expand: 1.07, crownExpand: 1.09, wallThick: 0.016 * S,
            faceOpenHalfWDeg: 56, browPeak: 0.026 * S, tailLength: 0.14 * S
        });
        const hoodMesh = markNamedPart(makeMesh('shaman_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browGemPt = evalVinylHeadPoint(L.headH, 0, 44, 0.038 * S);
        const hoodClaspGeo = makeRoundedBox(0.032 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.2);
        const hoodClasp = makeMesh('shaman_hood_gem', hoodClaspGeo, matGem, false);
        hoodClasp.position.set(browGemPt[0], browGemPt[1] + L.headH * 0.46, browGemPt[2]);
        trunk.headPivot.add(hoodClasp);
        hoodClaspGeo.dispose();
    } else {
        const crownPtL = evalVinylHeadPoint(L.headH, 42, 34, 0.014 * S);
        const crownPtC = evalVinylHeadPoint(L.headH, 0, 36, 0.016 * S);
        const crownPtR = evalVinylHeadPoint(L.headH, -42, 34, 0.014 * S);
        const circletGeo = makeTaperedTube([
            evalVinylHeadPoint(L.headH, 86, 32, 0.014 * S),
            crownPtL, crownPtC, crownPtR,
            evalVinylHeadPoint(L.headH, -86, 32, 0.014 * S)
        ], [0.008 * S, 0.012 * S, 0.016 * S, 0.012 * S, 0.008 * S], 14, 8, { profile: 'strap', aspect: 0.55 });
        const circletMesh = markNamedPart(makeMesh('shaman_circlet', circletGeo, headgearStyle === 'antler_crown' ? matBone : matMetal));
        circletMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(circletMesh);
        circletGeo.dispose();

        const browGemGeo = makeLatheProfile([[0, -0.020 * S], [0.015 * S, 0], [0, 0.024 * S]], 8);
        const browGem = makeMesh('shaman_circlet_gem', browGemGeo, matGem, false);
        browGem.position.set(crownPtC[0], crownPtC[1] + L.headH * 0.46, crownPtC[2] + 0.010 * S);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        if (headgearStyle === 'antler_crown') {
            for (const sgn of [-1, 1]) {
                const aBase = evalVinylHeadPoint(L.headH, sgn * 38, 52, -0.010 * S);
                const mainAntlerGeo = makeTaperedTube([
                    [aBase[0], aBase[1] + L.headH * 0.46, aBase[2]],
                    [aBase[0] + sgn * 0.068 * S, aBase[1] + L.headH * 0.46 + 0.095 * S, aBase[2] - 0.012 * S],
                    [aBase[0] + sgn * 0.135 * S, aBase[1] + L.headH * 0.46 + 0.215 * S, aBase[2] - 0.032 * S],
                    [aBase[0] + sgn * 0.115 * S, aBase[1] + L.headH * 0.46 + 0.305 * S, aBase[2] - 0.014 * S]
                ], [0.022 * S, 0.016 * S, 0.010 * S, 0.004 * S], 12, 8);
                trunk.headPivot.add(markNamedPart(makeMesh(`shaman_antler_${sgn > 0 ? 'l' : 'r'}`, mainAntlerGeo, matBone)));
                mainAntlerGeo.dispose();

                const tineGeo = makeTaperedTube([
                    [aBase[0] + sgn * 0.088 * S, aBase[1] + L.headH * 0.46 + 0.135 * S, aBase[2] - 0.018 * S],
                    [aBase[0] + sgn * 0.165 * S, aBase[1] + L.headH * 0.46 + 0.185 * S, aBase[2] + 0.025 * S]
                ], [0.011 * S, 0.0035 * S], 8, 6);
                trunk.headPivot.add(makeMesh(`shaman_antler_tine_${sgn > 0 ? 'l' : 'r'}`, tineGeo, matBone));
                tineGeo.dispose();

                const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 6, 12);
                const aRing = makeMesh(`shaman_antler_ring_${sgn > 0 ? 'l' : 'r'}`, ringGeo, matMetal);
                aRing.position.set(aBase[0] + sgn * 0.052 * S, aBase[1] + L.headH * 0.46 + 0.072 * S, aBase[2] - 0.008 * S);
                aRing.rotation.set(Math.PI * 0.38, 0, -sgn * 0.45);
                trunk.headPivot.add(aRing);
                ringGeo.dispose();
            }
        }
    }

    // Skinned Arms, Sleeves, Bracers, Pauldrons & Mitten Hands
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.10, yEndFrac: 0.72, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.014 * S
        });
        arm.upperAttachFrame.add(makeMesh(`shaman_sleeve_${side}`, sleeveGeo, matRobe));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`shaman_bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const wristRingGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.76, yEndFrac: 0.90, clearance: 0.020 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`shaman_wrist_ring_${side}`, wristRingGeo, matMetal));
        wristRingGeo.dispose();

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
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pOffset = makeOffsetGroup(pPivot, `pauldron_${side}_offset`, { rot: [0, 0, -sgn * 0.36] });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.76 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matBone));
            pMesh.rotation.set(-Math.PI * 0.5, 0, 0);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pOffset.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const spikeGeo = makeTaperedTube([
                    [sgn * (pW * 0.42), 0.030 * S, 0],
                    [sgn * (pW * 0.85), 0.105 * S, -0.012 * S]
                ], [0.016 * S, 0.004 * S], 8, 7);
                pOffset.add(makeMesh(`pauldron_horn_${side}`, spikeGeo, matMetal));
                spikeGeo.dispose();

                const orbGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
                const orb = makeMesh(`pauldron_gem_${side}`, orbGeo, matGem, false);
                orb.position.set(sgn * (pW * 0.32), 0.036 * S, 0.032 * S);
                pOffset.add(orb);
                orbGeo.dispose();
            }
        }
    }

    // Skinned Legs, Knee Wraps & Stylized Shaman Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matRobe, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeWrapGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.04, yEndFrac: 0.34, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.005 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`shaman_knee_wrap_${side}`, kneeWrapGeo, matLeather));
        kneeWrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matDarkTrim, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S });
    }

    // Flowing shamanic shoulder scarf cowl + skinned tail
    buildHumanoidScarf(torsoSpec, trunk, matScarf, {
        scale: S, side: 'l', hasFrontDrape: true, hasTail: true, tasselMat: matMetal
    });

    // Mandatory & Role-Specific Hardware Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.09 * S, 0.06 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [L.shoulderHalfW * 0.92, trunk.toUpperTorsoY(L.torsoH + 0.02 * S), -0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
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