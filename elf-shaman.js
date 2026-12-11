// Asset: elf_shaman | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Fantasy Elven Spirit Shaman (Vinyl Chibi 4.2x + Hybrid Soft-Rigging)

export const meta = {
    id: 'elf_shaman',
    name: 'Elf Shaman',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'elf', 'shaman', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_grove', options: ['emerald_grove', 'autumn_spirit', 'moonlit_mystic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.16, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'antler_crown', options: ['antler_crown', 'spirit_hood', 'circlet_only'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Grove Shaman',
            values: { colorway: 'emerald_grove', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'antler_crown', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Novice Initiate',
            values: { colorway: 'emerald_grove', accentColor: '', buildWidth: 0.9, pauldronsTier: 1, headgearStyle: 'circlet_only', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Spiritcaller',
            values: { colorway: 'autumn_spirit', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'antler_crown', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Moonlit Mystic',
            values: { colorway: 'moonlit_mystic', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'spirit_hood', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Autumn Hooded Seer',
            values: { colorway: 'autumn_spirit', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 3, headgearStyle: 'spirit_hood', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['spirit_totem_staff', 'elven_leaf_lantern', 'forest_spirit_familiar', 'ancient_elven_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeHoodShell, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, bindAutoSkinByAxis,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_grove', 'autumn_spirit', 'moonlit_mystic'], 'emerald_grove');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.9, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['antler_crown', 'spirit_hood', 'circlet_only'], 'antler_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        emerald_grove: {
            robe: '#2F6B4E', sash: '#D9C39A', leather: '#6B4426', wood: '#7D5330',
            bone: '#EDE2CE', metal: '#D4A24C', skin: '#F4C8AC', hair: '#E4D5B7', gem: '#3DF5A7'
        },
        autumn_spirit: {
            robe: '#9C442B', sash: '#E3C796', leather: '#59351F', wood: '#6B3F24',
            bone: '#EFE4D0', metal: '#E2B34B', skin: '#F2C2A2', hair: '#C96838', gem: '#FF9E2C'
        },
        moonlit_mystic: {
            robe: '#2D3B5E', sash: '#BFCCE0', leather: '#3E2D45', wood: '#483D56',
            bone: '#E2E8F0', metal: '#B8C4D0', skin: '#EBC6B4', hair: '#D8E4F2', gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.emerald_grove;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        pelvisD: 0.21 * S,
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

    const matSkin = makeMat('mat_shaman_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_shaman_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matRobe = makeMat('mat_shaman_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matSash = makeMat('mat_shaman_sash', 'cloth_accent', { color: pal.sash, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket' });
    const matLeather = makeMat('mat_shaman_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_shaman_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'bark' });
    const matBone = makeMat('mat_shaman_bone', 'stone_mineral', { color: pal.bone, roughness: 0.64, metalness: 0.03, microKind: 'horn_bone' });
    const matHair = makeMat('mat_shaman_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.74 });
    const matMetal = makeMat('mat_shaman_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.3
    });
    const matGem = makeMat('mat_shaman_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matChestRuneDecal = makeCanvasDecal('decal_shaman_medallion', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: '#2B2219', primaryColor: pal.metal, accentColor: gemHex, transparentBg: false
        });
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.22, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.35,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.12,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matTabardDecal = makeCanvasDecal('decal_shaman_tabard', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.robe, primaryColor: pal.metal, accentColor: gemHex, transparentBg: true
        });
    }, { size: 256, roughness: 0.72, metalness: 0.2 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_grove;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_shaman_robe) matByName.mat_shaman_robe.color.set(p.robe);
        if (matByName.mat_shaman_sash) matByName.mat_shaman_sash.color.set(p.sash);
        if (matByName.mat_shaman_leather) matByName.mat_shaman_leather.color.set(p.leather);
        if (matByName.mat_shaman_wood) matByName.mat_shaman_wood.color.set(p.wood);
        if (matByName.mat_shaman_bone) matByName.mat_shaman_bone.color.set(p.bone);
        if (matByName.mat_shaman_hair) matByName.mat_shaman_hair.color.set(p.hair);
        if (matByName.mat_shaman_metal) matByName.mat_shaman_metal.color.set(p.metal);
        if (matByName.mat_shaman_gem) {
            matByName.mat_shaman_gem.color.set(g);
            setDayEmissive(matByName.mat_shaman_gem, g, 0.28);
            setNightEmissive(matByName.mat_shaman_gem, g, 1.35);
        }
        if (matByName.decal_shaman_medallion) {
            setDayEmissive(matByName.decal_shaman_medallion, g, 0.12);
            setNightEmissive(matByName.decal_shaman_medallion, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisDepth = Math.max(hipSlice.rz * 2, L.pelvisD);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisDepth, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 26, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_robe_tunic', tunicGeo, matRobe)));
    tunicGeo.dispose();

    const gorgetGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.58, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const gorgetMesh = markNamedPart(makeMesh('shaman_wood_gorget', gorgetGeo, matWood));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_obi_belt', beltGeo, matSash)));
    beltGeo.dispose();

    const rMedallion = 0.042 * S;
    const chestMedPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, 0, 0.008 * S);
    const medGeo = makeLatheProfile([
        [0, -0.01 * S], [rMedallion, -0.008 * S], [rMedallion * 1.05, 0.004 * S], [rMedallion * 0.92, 0.012 * S], [0, 0.012 * S]
    ], 18);
    const medMesh = markNamedPart(makeMesh('chest_spirit_medallion', medGeo, matMetal));
    medMesh.rotation.x = Math.PI * 0.5;
    medMesh.position.set(chestMedPos[0], trunk.toUpperTorsoY(chestMedPos[1]), chestMedPos[2]);
    trunk.upperTorsoHost.add(medMesh);
    medGeo.dispose();
    mountSurfaceDecal('decal_chest_rune', medMesh, matChestRuneDecal, [rMedallion * 1.72, rMedallion * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.068 * S, 0.058 * S, 0.022 * S, 0.01 * S, 2, 2.5);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeLatheProfile([
        [0, -0.014 * S], [0.018 * S, -0.004 * S], [0.016 * S, 0.012 * S], [0, 0.02 * S]
    ], 10);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.4, L.torsoH * 0.9, 0.01 * S],
        [-L.torsoW * 0.45, 0.11 * S, 0.03 * S],
        { mode: 'cross_chest', inBackMountSpace: false, clearance: 0.026 * S, strapWidth: 0.034 * S, strapThick: 0.011 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_bandolier_strap', strapGeo, matLeather)));
    strapGeo.dispose();

    const charmPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, 0.34, 0.022 * S);
    const vialGeo = makeLatheProfile([
        [0, -0.026 * S], [0.014 * S, -0.022 * S], [0.016 * S, 0.004 * S], [0.009 * S, 0.018 * S], [0.011 * S, 0.026 * S], [0, 0.026 * S]
    ], 10);
    const vialMesh = makeMesh('bandolier_spirit_vial', vialGeo, matGem, false);
    vialMesh.position.set(charmPos[0], charmPos[1], charmPos[2]);
    vialMesh.rotation.z = -0.32;
    trunk.torsoPivot.add(vialMesh);
    vialGeo.dispose();

    const boneFetishPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.34, -0.32, 0.02 * S);
    const fetishGeo = makeTaperedTube([
        [0, 0.025 * S, 0], [0.006 * S, 0, 0.008 * S], [0.002 * S, -0.03 * S, 0.004 * S]
    ], [0.008 * S, 0.01 * S, 0.003 * S], 8, 8);
    const fetishMesh = makeMesh('bandolier_bone_charm', fetishGeo, matBone);
    fetishMesh.position.set(boneFetishPos[0], boneFetishPos[1], boneFetishPos[2]);
    trunk.torsoPivot.add(fetishMesh);
    fetishGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.46, 0.02 * S);
    const pouchGeo = makeRoundedBox(0.072 * S, 0.095 * S, 0.068 * S, 0.02 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('hip_herb_pouch_l', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0] + 0.018 * S, 0.055 * S, pouchPos[2]);
    pouchMesh.rotation.z = 0.14;
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_herb_pouch_clasp', pouchClaspGeo, matMetal);
    pouchClasp.position.set(pouchPos[0] + 0.05 * S, 0.062 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const scrollPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.48, 0.018 * S);
    const scrollGeo = makeLatheProfile([
        [0, -0.065 * S], [0.022 * S, -0.062 * S], [0.024 * S, -0.05 * S], [0.02 * S, 0], [0.024 * S, 0.05 * S], [0.022 * S, 0.062 * S], [0, 0.065 * S]
    ], 12);
    const scrollCase = makeMesh('hip_scroll_case_r', scrollGeo, matWood);
    scrollCase.position.set(scrollPos[0] - 0.014 * S, 0.065 * S, scrollPos[2] - 0.02 * S);
    scrollCase.rotation.set(0.35, 0, -0.18);
    trunk.hipsPivot.add(scrollCase);
    scrollGeo.dispose();

    const tabardGeo = makeRoundedBox(0.115 * S, 0.25 * S, 0.016 * S, 0.006 * S, 2, 2.2, 0.88);
    const tabardMesh = markNamedPart(makeMesh('front_ceremonial_tabard', tabardGeo, matRobe));
    tabardMesh.position.set(0, -0.055 * S, pelvisDepth * 0.5 + 0.026 * S);
    tabardMesh.rotation.x = -0.08;
    trunk.hipsPivot.add(tabardMesh);
    tabardGeo.dispose();
    mountSurfaceDecal('decal_front_tabard', tabardMesh, matTabardDecal, [0.095 * S, 0.19 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    const robePivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.055 * S, -(pelvisDepth * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 36], z: [-16, 16] }
    });
    const robeSheetGeo = makeSubdividedSheet(0.32 * S * buildWidth, 0.38 * S, 0.016 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.84, bottomWidthRatio: 1.24,
        wrapCurvX: 1.3, curveZ: -0.045 * S, pleatAmp: 0.01 * S, pleatCount: 4, centered: false
    });
    const robeRig = bindAutoSkinByAxis('shaman_robe_hem', robeSheetGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, parent: robePivot
    });
    robeRig.mesh.receiveShadow = false;
    robeSheetGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.055 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.064 * S, -0.022 * S], [0.096 * S, -0.018 * S], [0.102 * S, 0.004 * S],
        [0.082 * S, 0.022 * S], [0.064 * S, 0.018 * S], [0.064 * S, -0.022 * S]
    ], 18);
    const collarMesh = markNamedPart(makeMesh('shaman_neck_collar', collarGeo, matSash));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.004 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const rBead = 0.014 * S;
    const beadGeo = makeRoundedBox(rBead * 1.9, rBead * 1.7, rBead * 1.9, rBead * 0.72, 2, 2.6);
    for (let i = 0; i < 7; i++) {
        const ang = (-0.75 + (i / 6) * 1.5) * Math.PI * 0.5;
        const bead = makeMesh(`spirit_bead_${i}`, beadGeo, i % 2 === 0 ? matMetal : matBone);
        bead.position.set(
            Math.sin(ang) * 0.098 * S,
            trunk.toUpperTorsoY(L.torsoH - 0.012 * S - Math.cos(ang) * 0.018 * S),
            Math.cos(ang) * 0.098 * S
        );
        trunk.upperTorsoHost.add(bead);
    }
    beadGeo.dispose();

    const haloPivot = mountPivotAtLocal('halo_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.74), -(L.torsoD * 0.5 + 0.055 * S)], {
        role: 'back_totem', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-18, 18] }
    });
    const rHalo = 0.165 * S;
    const haloPts = [];
    for (let i = 0; i <= 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        haloPts.push([Math.sin(a) * rHalo, Math.cos(a) * rHalo + 0.04 * S, 0]);
    }
    const haloRingGeo = makeTaperedTube(haloPts, 0.014 * S, 24, 10, { closed: true });
    haloPivot.add(markNamedPart(makeMesh('back_totem_halo_ring', haloRingGeo, matWood)));
    haloRingGeo.dispose();

    for (const sgn of [-1, 1]) {
        const brkGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.08 * S, 0.006 * S, 2, 2.4);
        const brk = makeMesh(`back_totem_bracket_${sgn > 0 ? 'l' : 'r'}`, brkGeo, matMetal);
        brk.position.set(sgn * 0.068 * S, -0.02 * S, 0.036 * S);
        haloPivot.add(brk);
        brkGeo.dispose();

        const spokeGeo = makeTaperedTube([
            [sgn * rHalo * 0.92, 0.04 * S, 0], [0, 0.04 * S, 0]
        ], [0.007 * S, 0.009 * S], 6, 6);
        haloPivot.add(makeMesh(`back_totem_spoke_${sgn > 0 ? 'l' : 'r'}`, spokeGeo, matMetal));
        spokeGeo.dispose();

        const hornTipGeo = makeTaperedTube([
            [sgn * rHalo * 0.74, rHalo * 0.68 + 0.04 * S, 0],
            [sgn * rHalo * 1.12, rHalo * 1.02 + 0.04 * S, -0.015 * S],
            [sgn * rHalo * 1.24, rHalo * 1.32 + 0.04 * S, 0.005 * S]
        ], [0.013 * S, 0.01 * S, 0.003 * S], 8, 8);
        haloPivot.add(makeMesh(`back_totem_antler_${sgn > 0 ? 'l' : 'r'}`, hornTipGeo, matBone));
        hornTipGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', haloPivot, [0, 0.04 * S, -0.004 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.8 }
    });
    const coreCrystalGeo = makeLatheProfile([
        [0, -0.048 * S], [0.026 * S, -0.01 * S], [0.028 * S, 0.012 * S], [0, 0.052 * S]
    ], 6);
    corePivot.add(markNamedPart(makeMesh('totem_spirit_core', coreCrystalGeo, matGem, false)));
    coreCrystalGeo.dispose();

    const featherGeo = makeTaperedTube([
        [0, 0, 0], [0, -0.045 * S, -0.004 * S], [0, -0.095 * S, -0.002 * S]
    ], [0.006 * S, 0.014 * S, 0.003 * S], 6, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1] });
    for (const [idx, xOff] of [-0.08 * S, 0, 0.08 * S].entries()) {
        const fMesh = makeMesh(`back_totem_feather_${idx}`, featherGeo, idx === 1 ? matSash : matBone);
        fMesh.position.set(xOff, -rHalo + 0.048 * S + Math.abs(xOff) * 0.2, -0.006 * S);
        fMesh.rotation.z = -xOff * 1.4;
        haloPivot.add(fMesh);
    }
    featherGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.008 * S, 0.007 * S, 2, 2.4);
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -15, normalOffset: 0.001 * S
        });
        blushGeo.dispose();

        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.014 * S);
        const earPivot = mountPivotAtLocal(`ear_${sgn > 0 ? 'l' : 'r'}_pivot`, trunk.headPivot, [
            earAnchor[0], earAnchor[1] + L.headH * 0.46, earAnchor[2]
        ], {
            role: 'ear_emote', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-12, 12], z: [-10, 10] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.065 * S, 0.014 * S, -0.016 * S],
            [sgn * 0.135 * S, 0.042 * S, -0.036 * S],
            [sgn * 0.185 * S, 0.064 * S, -0.048 * S]
        ], [0.022 * S, 0.024 * S, 0.014 * S, 0.003 * S], 10, 8, {
            profile: 'blade_lock', aspect: 0.55, widthHint: [0, 1, 0]
        });
        earPivot.add(markNamedPart(makeMesh(`elf_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matSkin)));
        earGeo.dispose();

        const earCuffGeo = makeRoundedBox(0.016 * S, 0.036 * S, 0.024 * S, 0.006 * S, 2, 2.4);
        const earCuff = makeMesh(`elf_ear_cuff_${sgn > 0 ? 'l' : 'r'}`, earCuffGeo, matMetal);
        earCuff.position.set(sgn * 0.09 * S, 0.024 * S, -0.024 * S);
        earCuff.rotation.z = sgn * 0.28;
        earPivot.add(earCuff);
        earCuffGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'sculpted_cavity', accentColor: gemHex
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle !== 'spirit_hood',
        underHelmet: headgearStyle === 'spirit_hood'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'spirit_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', expand: 1.16, crownExpand: 1.22, backExpand: 1.24,
            wallThick: 0.018 * S, faceOpenHalfWDeg: 56, browPeak: 0.024 * S, tailLength: 0.14 * S
        });
        const hoodMesh = markNamedPart(makeMesh('shaman_spirit_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const hoodGemPos = evalVinylHeadPoint(L.headH, 0, 38, 0.044 * S);
        const hoodBroochGeo = makeLatheProfile([
            [0, -0.016 * S], [0.018 * S, 0], [0, 0.022 * S]
        ], 8);
        const hoodBrooch = makeMesh('hood_brow_gem', hoodBroochGeo, matGem, false);
        hoodBrooch.position.set(hoodGemPos[0], hoodGemPos[1] + L.headH * 0.46, hoodGemPos[2]);
        trunk.headPivot.add(hoodBrooch);
        hoodBroochGeo.dispose();
    } else {
        const circletPts = [];
        for (let i = 0; i <= 20; i++) {
            const az = -180 + (i / 20) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.012 * S);
            circletPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const circletGeo = makeTaperedTube(circletPts, 0.011 * S, 24, 8, { closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('elven_brow_circlet', circletGeo, headgearStyle === 'antler_crown' ? matWood : matMetal)));
        circletGeo.dispose();

        const browGemPt = evalVinylHeadPoint(L.headH, 0, 24, 0.018 * S);
        const browBezelGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.016 * S, 0.008 * S, 2, 2.4);
        const browBezel = makeMesh('circlet_brow_bezel', browBezelGeo, matMetal);
        browBezel.position.set(browGemPt[0], browGemPt[1] + L.headH * 0.46, browGemPt[2]);
        trunk.headPivot.add(browBezel);
        browBezelGeo.dispose();

        const browGemGeo = makeLatheProfile([
            [0, -0.018 * S], [0.014 * S, -0.004 * S], [0.01 * S, 0.014 * S], [0, 0.022 * S]
        ], 8);
        const browGem = makeMesh('circlet_brow_gem', browGemGeo, matGem, false);
        browGem.position.set(browGemPt[0], browGemPt[1] + L.headH * 0.46, browGemPt[2] + 0.009 * S);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        if (headgearStyle === 'antler_crown') {
            for (const sgn of [-1, 1]) {
                const basePt = evalVinylHeadPoint(L.headH, sgn * 38, 34, 0.004 * S);
                const bx = basePt[0];
                const by = basePt[1] + L.headH * 0.46;
                const bz = basePt[2];
                const tallBoost = sgn > 0 ? 1.12 : 0.94;
                const mainAntlerGeo = makeTaperedTube([
                    [bx, by, bz],
                    [bx + sgn * 0.065 * S, by + 0.08 * S * tallBoost, bz - 0.01 * S],
                    [bx + sgn * 0.13 * S, by + 0.175 * S * tallBoost, bz - 0.03 * S],
                    [bx + sgn * 0.165 * S, by + 0.255 * S * tallBoost, bz - 0.015 * S]
                ], [0.019 * S, 0.015 * S, 0.01 * S, 0.003 * S], 12, 8);
                trunk.headPivot.add(markNamedPart(makeMesh(`shaman_antler_${sgn > 0 ? 'l' : 'r'}`, mainAntlerGeo, matBone)));
                mainAntlerGeo.dispose();

                const tineGeo = makeTaperedTube([
                    [bx + sgn * 0.085 * S, by + 0.11 * S * tallBoost, bz - 0.018 * S],
                    [bx + sgn * 0.055 * S, by + 0.18 * S * tallBoost, bz + 0.02 * S],
                    [bx + sgn * 0.042 * S, by + 0.23 * S * tallBoost, bz + 0.032 * S]
                ], [0.012 * S, 0.008 * S, 0.0025 * S], 8, 6);
                trunk.headPivot.add(makeMesh(`shaman_antler_tine_${sgn > 0 ? 'l' : 'r'}`, tineGeo, matBone));
                tineGeo.dispose();
            }

            const charmPt = evalVinylHeadPoint(L.headH, 38, 34, 0.004 * S);
            const hangGemGeo = makeLatheProfile([
                [0, -0.024 * S], [0.012 * S, -0.006 * S], [0.009 * S, 0.012 * S], [0, 0.018 * S]
            ], 8);
            const hangGem = makeMesh('antler_hanging_charm', hangGemGeo, matGem, false);
            hangGem.position.set(charmPt[0] + 0.12 * S, charmPt[1] + L.headH * 0.46 + 0.125 * S, charmPt[2] - 0.022 * S);
            trunk.headPivot.add(hangGem);
            hangGemGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const armbandGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.52, yEndFrac: 0.72, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`armband_${side}`, armbandGeo, matMetal));
        armbandGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.25, yEndFrac: 0.9, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`shaman_bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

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
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.1);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matWood));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const studGeo = makeRoundedBox(0.028 * S, 0.022 * S, 0.028 * S, 0.008 * S, 2, 2.5);
            const stud = makeMesh(`pauldron_stud_${side}`, studGeo, matMetal);
            stud.position.set(sgn * (pW * 0.46), 0.034 * S, 0);
            pPivot.add(stud);
            studGeo.dispose();

            if (pauldronsTier >= 3) {
                const crestGeo = makeTaperedTube([
                    [sgn * (pW * 0.36), 0.03 * S, 0],
                    [sgn * (pW * 0.62), 0.085 * S, -0.014 * S],
                    [sgn * (pW * 0.78), 0.14 * S, -0.026 * S]
                ], [0.015 * S, 0.011 * S, 0.003 * S], 8, 6);
                pPivot.add(makeMesh(`pauldron_horn_crest_${side}`, crestGeo, matBone));
                crestGeo.dispose();

                const orbGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.024 * S, 0.01 * S, 2, 2.6);
                const orb = makeMesh(`pauldron_spirit_orb_${side}`, orbGeo, matGem, false);
                orb.position.set(sgn * (pW * 0.48), 0.044 * S, 0.026 * S);
                pPivot.add(orb);
                orbGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shinWrapGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.42, clearance: 0.012 * S, flareTop: 0.01 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`shin_wrap_${side}`, shinWrapGeo, matSash));
        shinWrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matWood, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.58, 0.055 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.95, trunk.toUpperTorsoY(L.shoulderLocalY + 0.09 * S), 0], [0, 0, 0], {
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