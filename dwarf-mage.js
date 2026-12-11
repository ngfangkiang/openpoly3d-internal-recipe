// Asset: dwarf_mage | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Dwarf Runic Mage | Archetype: humanoid_character | Rig: biped_humanoid (hybrid_skinned)
// Features: Broad vinyl_chibi dwarf build, braided beard, 3 headgear variants, runic reliquary, skinned coattails

export const meta = {
    id: 'dwarf_mage',
    name: 'Dwarf Runic Mage',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'dwarf', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_arcane', options: ['royal_arcane', 'forge_ember', 'frost_rune'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.08, max: 1.34, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'mage_hat', options: ['mage_hat', 'rune_hood', 'circlet'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arcane Runesmith', values: { colorway: 'royal_arcane', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'mage_hat', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Sage', values: { colorway: 'royal_arcane', accentColor: '', buildWidth: 1.08, pauldronsTier: 1, headgearStyle: 'circlet', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Archmage Thane', values: { colorway: 'forge_ember', accentColor: '', buildWidth: 1.34, pauldronsTier: 3, headgearStyle: 'mage_hat', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runelight Vigil', values: { colorway: 'frost_rune', accentColor: '#00E5FF', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'rune_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ember Hooded Mage', values: { colorway: 'forge_ember', accentColor: '#FF9E2C', buildWidth: 1.14, pauldronsTier: 3, headgearStyle: 'rune_hood', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['runic_dwarven_staff', 'arcane_spell_tome', 'dwarven_rune_lantern', 'mountain_forge_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead,
        mountPivotAtLocal, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, makeHoodShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, bindAutoSkinByAxis, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, snapToSurface, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_arcane', 'forge_ember', 'frost_rune'], 'royal_arcane');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.08, 1.34, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['mage_hat', 'rune_hood', 'circlet'], 'mage_hat');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        royal_arcane: { robe: '#2B4C8C', trim: '#5A3A22', metal: '#D4A24C', skin: '#F2C0A2', hair: '#9A542E', sole: '#2C313B', gem: '#00E5FF' },
        forge_ember: { robe: '#7E2B36', trim: '#4B3222', metal: '#E0A84B', skin: '#EEBA9A', hair: '#4A3429', sole: '#2B2D35', gem: '#FF9E2C' },
        frost_rune: { robe: '#2D4F63', trim: '#3B4252', metal: '#B8C4D0', skin: '#F4C8AE', hair: '#BFC7D4', sole: '#272C36', gem: '#38D9FF' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.royal_arcane;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.222 * S,
        headRz: 0.206 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.26 * S,
        hipY: 0.64 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.21 * S,
        lowerArmLen: 0.20 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.30 * S,
        lowerLegLen: 0.30 * S,
        soleH: 0.044 * S,
        pelvisD: 0.24 * S
    });

    const matSkin = makeMat('mat_dwarf_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_dwarf_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.46, metalness: 0.0 });
    const matRobe = makeMat('mat_dwarf_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matRobeDouble = makeMat('mat_dwarf_robe_hem', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matLeather = makeMat('mat_dwarf_leather', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_dwarf_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32 });
    const matHair = makeMat('mat_dwarf_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.03, aoBottom: 0.72 });
    const matSole = makeMat('mat_dwarf_sole', 'stone_mineral', { color: pal.sole, roughness: 0.88, metalness: 0.04 });
    const matParchment = makeMat('mat_dwarf_parchment', 'secondary_trim', { color: '#EADCC2', roughness: 0.82, metalness: 0.0 });
    const matRuneCore = makeMat('mat_rune_core', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const runeDecalMat = makeCanvasDecal('mat_rune_medallion', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#252B36';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.62);
        ctx.lineTo(cx, cy + rad * 0.62);
        ctx.moveTo(cx - rad * 0.34, cy - rad * 0.22);
        ctx.lineTo(cx, cy - rad * 0.56);
        ctx.lineTo(cx + rad * 0.34, cy - rad * 0.22);
        ctx.moveTo(cx - rad * 0.30, cy + rad * 0.18);
        ctx.lineTo(cx + rad * 0.30, cy - rad * 0.14);
        ctx.moveTo(cx - rad * 0.26, cy + rad * 0.44);
        ctx.lineTo(cx, cy + rad * 0.16);
        ctx.lineTo(cx + rad * 0.26, cy + rad * 0.44);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.18,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_arcane;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_dwarf_robe) matByName.mat_dwarf_robe.color.set(p.robe);
        if (matByName.mat_dwarf_robe_hem) matByName.mat_dwarf_robe_hem.color.set(p.robe);
        if (matByName.mat_dwarf_leather) matByName.mat_dwarf_leather.color.set(p.trim);
        if (matByName.mat_dwarf_metal) matByName.mat_dwarf_metal.color.set(p.metal);
        if (matByName.mat_dwarf_hair) matByName.mat_dwarf_hair.color.set(p.hair);
        if (matByName.mat_dwarf_sole) matByName.mat_dwarf_sole.color.set(p.sole);
        if (matByName.mat_rune_core) {
            matByName.mat_rune_core.color.set(g);
            setDayEmissive(matByName.mat_rune_core, g, 0.28);
            setNightEmissive(matByName.mat_rune_core, g, 1.45);
        }
        if (matByName.mat_rune_medallion) {
            setDayEmissive(matByName.mat_rune_medallion, g, 0.18);
            setNightEmissive(matByName.mat_rune_medallion, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // Pelvis & Torso Base
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, L.pelvisD);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    // Garment Layer 1: Outer Mage Tunic
    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matRobe)));
    tunicGeo.dispose();

    // Garment Layer 2: Dwarven Runic Mantle / Gorget Plate
    const chestPlateGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.54, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const chestPlate = markNamedPart(makeMesh('char_chest_plate', chestPlateGeo, matMetal));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    chestPlateGeo.dispose();

    // Garment Layer 3: Heavy Dwarven Rune Belt
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.072 * S, 0.024 * S, 0.010 * S, 2, 2.5), 0.12);
    const buckleFrame = makeMesh('char_belt_buckle', buckleFrameGeo, matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.018 * S, 0.008 * S, 2, 2.2);
    const buckleGem = makeMesh('char_belt_gem', buckleGemGeo, matRuneCore, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    buckleGem.rotation.z = Math.PI * 0.25;
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Asymmetric Diagonal Rune Bandolier & Mana Vials
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, Math.PI * 0.24, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -Math.PI * 0.34, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (let i = 0; i < 2; i++) {
        const vY = (0.31 - i * 0.085) * S;
        const vAng = (0.14 - i * 0.28) * Math.PI;
        const vPos = torsoSpec.evalOuterSurfaceAt(vY, vAng, 0.020 * S);
        const vialGeo = makeLatheProfile([
            [0, -0.024 * S], [0.013 * S, -0.022 * S], [0.015 * S, 0], [0.011 * S, 0.018 * S], [0.008 * S, 0.024 * S], [0, 0.024 * S]
        ], 10);
        const vial = makeMesh(`bandolier_vial_${i + 1}`, vialGeo, matRuneCore, false);
        vial.position.set(vPos[0], vPos[1], vPos[2]);
        vial.rotation.z = -0.35;
        trunk.torsoPivot.add(vial);
        vialGeo.dispose();

        const capGeo = makeRoundedBox(0.020 * S, 0.012 * S, 0.020 * S, 0.004 * S, 1, 2.2);
        const cap = makeMesh(`bandolier_vial_cap_${i + 1}`, capGeo, matMetal);
        cap.position.set(vPos[0] + 0.008 * S, vPos[1] + 0.022 * S, vPos[2]);
        cap.rotation.z = -0.35;
        trunk.torsoPivot.add(cap);
        capGeo.dispose();
    }

    // Hip Accessories: Left Reagent Pouch & Right Scroll Case
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.05 * S, Math.PI * 0.42, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.072 * S, 0.088 * S, 0.056 * S, 0.018 * S, 2, 2.3);
    const pouchMesh = makeMesh('hip_reagent_pouch', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.y = Math.PI * 0.42;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.026 * S, 0.024 * S, 0.014 * S, 0.005 * S, 1, 2.2);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matMetal);
    pouchClasp.position.set(pouchPos[0] + 0.026 * S, pouchPos[1] + 0.014 * S, pouchPos[2] + 0.008 * S);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const scrollPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, -Math.PI * 0.46, 0.022 * S);
    const scrollTubeGeo = makeLatheProfile([
        [0, -0.075 * S], [0.024 * S, -0.075 * S], [0.024 * S, 0.075 * S], [0, 0.075 * S]
    ], 12);
    const scrollTube = makeMesh('hip_scroll_case', scrollTubeGeo, matParchment);
    scrollTube.position.set(scrollPos[0], scrollPos[1], scrollPos[2]);
    scrollTube.rotation.set(0.32, 0, Math.PI * 0.42);
    trunk.torsoPivot.add(scrollTube);
    scrollTubeGeo.dispose();

    for (const endSgn of [-1, 1]) {
        const endCapGeo = makeLatheProfile([
            [0, -0.014 * S], [0.028 * S, -0.014 * S], [0.028 * S, 0.014 * S], [0, 0.014 * S]
        ], 10);
        const endCap = makeMesh(`hip_scroll_cap_${endSgn > 0 ? 'top' : 'bot'}`, endCapGeo, matMetal);
        endCap.position.set(scrollPos[0] - endSgn * 0.062 * S, scrollPos[1] + endSgn * 0.018 * S, scrollPos[2] + endSgn * 0.020 * S);
        endCap.rotation.set(0.32, 0, Math.PI * 0.42);
        trunk.torsoPivot.add(endCap);
        endCapGeo.dispose();
    }

    // Front Lower Runic Tabard (below belt, clear of beard) + Unobstructed Rune Medallion Decal
    const frontTabardGeo = makeRoundedBox(0.14 * S, 0.25 * S, 0.024 * S, 0.008 * S, 2, 2.4, 1.15);
    const frontTabard = markNamedPart(makeMesh('front_rune_tabard', frontTabardGeo, matRobe));
    frontTabard.position.set(0, -0.095 * S, pelvisD * 0.5 + 0.016 * S);
    trunk.hipsPivot.add(frontTabard);
    frontTabardGeo.dispose();

    const tabardTrimGeo = makeRoundedBox(0.152 * S, 0.026 * S, 0.028 * S, 0.006 * S, 2, 2.3);
    const tabardTrim = makeMesh('front_tabard_trim', tabardTrimGeo, matMetal);
    tabardTrim.position.set(0, -0.21 * S, pelvisD * 0.5 + 0.018 * S);
    trunk.hipsPivot.add(tabardTrim);
    tabardTrimGeo.dispose();

    mountSurfaceDecal('tabard_rune_sigil', frontTabard, runeDecalMat, [0.105 * S, 0.105 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, -0.01 * S], conformToSurface: 'auto'
    });

    // Skinned Rear Mage Coattail (robe_hem_1..2_bone under hipsPivot)
    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 35], z: [-15, 15] }
    });
    const robeHemGeo = makeSubdividedSheet(0.30 * S * buildWidth, 0.34 * S, 0.016 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.85, bottomWidthRatio: 1.24,
        curveZ: -0.055 * S, wrapCurvX: 1.15, pleatAmp: 0.012 * S, pleatCount: 3, centered: false
    });
    const robeHemRig = bindAutoSkinByAxis('robe_hem_sheet', robeHemGeo, matRobeDouble, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, parent: robeHemPivot, ignoreGroundAlign: true
    });
    robeHemRig.mesh.receiveShadow = false;
    robeHemGeo.dispose();
    for (let i = 0; i < robeHemRig.bones.length; i++) {
        registerJoint(robeHemRig.bones[i], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-15, 38], z: [-18, 18] }
        });
    }

    // Dedicated Back-View Focal Anchor: Dwarven Runic Reliquary Disc & Crystal Core
    const backAnchorZ = -(L.torsoD * 0.5 + 0.022 * S);
    const backDiscGeo = makeLatheProfile([
        [0, -0.020 * S], [0.105 * S, -0.020 * S], [0.112 * S, 0], [0.098 * S, 0.020 * S], [0, 0.020 * S]
    ], 16);
    const backDisc = markNamedPart(makeMesh('back_rune_reliquary', backDiscGeo, matMetal));
    backDisc.rotation.x = Math.PI * 0.5;
    backDisc.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.64), backAnchorZ);
    trunk.upperTorsoHost.add(backDisc);
    backDiscGeo.dispose();

    const backCoreGeo = makeRoundedBox(0.064 * S, 0.088 * S, 0.032 * S, 0.014 * S, 2, 2.2);
    const backCore = makeMesh('back_rune_crystal', backCoreGeo, matRuneCore, false);
    backCore.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.64), backAnchorZ - 0.022 * S);
    trunk.upperTorsoHost.add(backCore);
    backCoreGeo.dispose();

    for (const sgn of [-1, 1]) {
        const backRivetGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.024 * S, 0.008 * S, 1, 2.2);
        const backRivet = makeMesh(`back_reliquary_lug_${sgn > 0 ? 'l' : 'r'}`, backRivetGeo, matLeather);
        backRivet.position.set(sgn * 0.088 * S, trunk.toUpperTorsoY(L.torsoH * 0.64), backAnchorZ + 0.004 * S);
        trunk.upperTorsoHost.add(backRivet);
        backRivetGeo.dispose();
    }

    // Neck Bridge & Sculpted Collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.066 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.064 * S, -0.022 * S], [0.098 * S, -0.020 * S], [0.104 * S, 0.014 * S], [0.072 * S, 0.024 * S], [0.064 * S, 0.016 * S]
    ], 16);
    const collarMesh = makeMesh('char_neck_collar', collarGeo, matRobe);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.006 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Vinyl Head, Eyes, Blush, Eyebrows & Dwarf Beard
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${sideTag}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
        const blushMesh = makeMesh(`blush_${sideTag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S
        });
        blushGeo.dispose();

        const browGeo = makeRoundedBox(0.076 * S, 0.026 * S, 0.026 * S, 0.010 * S, 2, 2.3);
        const browMesh = makeMesh(`eyebrow_${sideTag}`, browGeo, matHair);
        snapToSurface(browMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 21, elevationDeg: 11, normalOffset: 0.004 * S, rollDeg: -sgn * 10
        });
        browGeo.dispose();
    }

    // Sculpted Dwarven Beard (synced with facial morphs) + Mustache + Skinned Central Braid
    const beardGeo = makeSmoothBlob(0.145 * S, { wSeg: 14, hSeg: 12, amp: 0.06, freq: 2.2, scaleX: 1.16, scaleY: 1.18, scaleZ: 0.76, seed: 17 });
    const beardMain = markNamedPart(makeMesh('dwarf_beard_main', beardGeo, matHair));
    beardMain.position.set(0, L.headH * 0.14, L.headRz * 0.64);
    trunk.headPivot.add(beardMain);
    beardGeo.dispose();

    for (const sgn of [-1, 1]) {
        const mustGeo = makeTaperedTube([
            [sgn * 0.012 * S, L.headH * 0.26, L.headRz * 0.94],
            [sgn * 0.088 * S, L.headH * 0.23, L.headRz * 0.88],
            [sgn * 0.148 * S, L.headH * 0.18, L.headRz * 0.66]
        ], [0.032 * S, 0.028 * S, 0.014 * S], 10, 8);
        trunk.headPivot.add(makeMesh(`dwarf_mustache_${sgn > 0 ? 'l' : 'r'}`, mustGeo, matHair));
        mustGeo.dispose();
    }

    const braidPivot = makeBonePivot('braid_pivot', trunk.headPivot, [0, L.headH * 0.04, L.headRz * 0.76], {
        role: 'beard_braid', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 28], z: [-22, 22] }
    });
    const braidRig = makeSkinnedTube('dwarf_beard_braid', [
        [0, 0.02 * S, 0],
        [0, -0.09 * S, 0.014 * S],
        [0, -0.21 * S, 0.008 * S]
    ], [0.056 * S, 0.044 * S, 0.024 * S], matHair, {
        boneCount: 2, bonePrefix: 'braid', parent: braidPivot, tubularSeg: 10, radialSeg: 8, ignoreGroundAlign: true
    });
    for (let i = 0; i < braidRig.bones.length; i++) {
        registerJoint(braidRig.bones[i], {
            role: 'beard_braid', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-18, 24], z: [-20, 20] }
        });
    }
    const clasp1Geo = makeLatheProfile([[0.040 * S, -0.014 * S], [0.052 * S, -0.014 * S], [0.052 * S, 0.014 * S], [0.040 * S, 0.014 * S]], 12);
    const clasp1 = makeMesh('beard_clasp_upper', clasp1Geo, matMetal);
    clasp1.position.set(0, -0.04 * S, 0.008 * S);
    braidRig.bones[0].add(clasp1);
    clasp1Geo.dispose();

    const clasp2Geo = makeLatheProfile([[0.026 * S, -0.014 * S], [0.038 * S, -0.014 * S], [0.038 * S, 0.014 * S], [0.026 * S, 0.014 * S]], 12);
    const clasp2 = makeMesh('beard_clasp_lower', clasp2Geo, matMetal);
    clasp2.position.set(0, -0.07 * S, 0);
    braidRig.bones[1].add(clasp2);
    clasp2Geo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: 'broad_veteran',
        mouthStyle: 'stoic_line',
        extraFeatureMeshes: [{ mesh: beardMain, partRole: 'beard' }]
    });

    // Hair & 3 Structural Headgear Variants
    if (headgearStyle === 'circlet') {
        const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const circletRingGeo = makeLatheProfile([
            [L.headRx * 0.96, -0.018 * S], [L.headRx * 1.08, -0.016 * S], [L.headRx * 1.08, 0.018 * S], [L.headRx * 0.96, 0.020 * S]
        ], 20);
        const circletRing = markNamedPart(makeMesh('rune_circlet_band', circletRingGeo, matMetal));
        circletRing.position.set(0, L.headH * 0.68, 0);
        trunk.headPivot.add(circletRing);
        circletRingGeo.dispose();

        const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.078 * S, 0.026 * S, 0.008 * S, 2, 2.3), 0.12);
        const crestMesh = makeMesh('rune_circlet_crest', crestGeo, matMetal);
        crestMesh.position.set(0, L.headH * 0.72, L.headRz * 1.05);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        const circletGemGeo = makeRoundedBox(0.032 * S, 0.044 * S, 0.022 * S, 0.008 * S, 2, 2.2);
        const circletGem = makeMesh('rune_circlet_gem', circletGemGeo, matRuneCore, false);
        circletGem.position.set(0, L.headH * 0.72, L.headRz * 1.11);
        trunk.headPivot.add(circletGem);
        circletGemGeo.dispose();
    } else if (headgearStyle === 'rune_hood') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true, hasAhoge: false });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 56, browPeak: 0.042 * S, tailLength: 0.16 * S, tailDroop: 0.06 * S
        });
        const hoodMesh = markNamedPart(makeMesh('mage_rune_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const hoodBroochGeo = makeRoundedBox(0.056 * S, 0.044 * S, 0.024 * S, 0.008 * S, 2, 2.3);
        const hoodBrooch = makeMesh('hood_brow_brooch', hoodBroochGeo, matMetal);
        hoodBrooch.position.set(0, L.headH * 0.88, L.headRz * 1.04);
        trunk.headPivot.add(hoodBrooch);
        hoodBroochGeo.dispose();

        const hoodGemGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.018 * S, 0.006 * S, 2, 2.2);
        const hoodGem = makeMesh('hood_brow_gem', hoodGemGeo, matRuneCore, false);
        hoodGem.position.set(0, L.headH * 0.88, L.headRz * 1.10);
        hoodGem.rotation.z = Math.PI * 0.25;
        trunk.headPivot.add(hoodGem);
        hoodGemGeo.dispose();
    } else {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true, hasAhoge: false });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const brimGeo = makeLatheProfile([
            [0, -0.014 * S], [L.headRx * 1.72, -0.022 * S], [L.headRx * 1.78, 0.004 * S],
            [L.headRx * 1.12, 0.024 * S], [0, 0.024 * S]
        ], 20);
        const hatBrim = markNamedPart(makeMesh('mage_hat_brim', brimGeo, matRobe));
        hatBrim.position.set(0, L.headH * 0.78, -0.010 * S);
        hatBrim.rotation.set(-0.08, 0, 0.06);
        trunk.headPivot.add(hatBrim);
        brimGeo.dispose();

        const hatBandGeo = makeLatheProfile([
            [L.headRx * 0.94, 0], [L.headRx * 1.05, 0], [L.headRx * 1.00, 0.056 * S], [L.headRx * 0.90, 0.056 * S]
        ], 18);
        const hatBand = makeMesh('mage_hat_band', hatBandGeo, matLeather);
        hatBand.position.set(0, L.headH * 0.79, -0.010 * S);
        hatBand.rotation.set(-0.08, 0, 0.06);
        trunk.headPivot.add(hatBand);
        hatBandGeo.dispose();

        const hatConeGeo = makeTaperedTube([
            [0, L.headH * 0.82, -0.010 * S],
            [0.018 * S, L.headH * 1.12, -0.036 * S],
            [0.068 * S, L.headH * 1.38, -0.105 * S],
            [0.125 * S, L.headH * 1.46, -0.175 * S]
        ], [L.headRx * 0.98, L.headRx * 0.62, L.headRx * 0.28, 0.022 * S], 14, 14);
        trunk.headPivot.add(markNamedPart(makeMesh('mage_hat_crown', hatConeGeo, matRobe)));
        hatConeGeo.dispose();

        const hatBuckleGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.024 * S, 0.008 * S, 2, 2.3);
        const hatBuckle = makeMesh('mage_hat_buckle', hatBuckleGeo, matMetal);
        hatBuckle.position.set(0, L.headH * 0.85, L.headRz * 1.02);
        hatBuckle.rotation.set(-0.08, 0, 0.06);
        trunk.headPivot.add(hatBuckle);
        hatBuckleGeo.dispose();

        const hatGemGeo = makeRoundedBox(0.030 * S, 0.034 * S, 0.020 * S, 0.007 * S, 2, 2.2);
        const hatGem = makeMesh('mage_hat_gem', hatGemGeo, matRuneCore, false);
        hatGem.position.set(0, L.headH * 0.85, L.headRz * 1.08);
        hatGem.rotation.set(-0.08, 0, 0.06);
        trunk.headPivot.add(hatGem);
        hatGemGeo.dispose();
    }

    // Skinned Arms, Runic Bracers, Mitten Hands & Tiered Dwarven Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.064 * S, rJoint: 0.054 * S, rEnd: 0.048 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matMetal)));
        bracerGeo.dispose();

        const bracerStudGeo = makeRoundedBox(0.022 * S, 0.032 * S, 0.022 * S, 0.006 * S, 1, 2.2);
        const bracerStud = makeMesh(`bracer_rune_${side}`, bracerStudGeo, matRuneCore, false);
        bracerStud.position.set(sgn * 0.056 * S, -L.lowerArmLen * 0.52, 0.012 * S);
        arm.lowerAttachFrame.add(bracerStud);
        bracerStudGeo.dispose();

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
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.132 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.145 * S, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.145 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const pGemGeo = makeRoundedBox(0.028 * S, 0.032 * S, 0.028 * S, 0.008 * S, 2, 2.2);
                const pGem = makeMesh(`pauldron_rune_${side}`, pGemGeo, matRuneCore, false);
                pGem.position.set(sgn * (pW * 0.42), 0.048 * S, 0.012 * S);
                pPivot.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    // Skinned Legs & Heavy Dwarven Boots
    const legLimitScale = Math.min(1.0, roleProfile.limitsScale || 0.85);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.074 * S, rJoint: 0.062 * S, rEnd: 0.054 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [Math.round(-36 * legLimitScale), Math.round(32 * legLimitScale)], z: [-18, 18] }
        };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Mandatory & Role-Specific Hardware Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.5 + 0.044 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.85, trunk.toUpperTorsoY(L.torsoH * 0.96), 0], [0, 0, 0], {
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