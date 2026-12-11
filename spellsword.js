// Asset: spellsword | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Pivot: bottom-center

export const meta = {
    id: 'spellsword',
    name: 'Arcane Spellsword',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'spellsword', 'battlemage', 'knight', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'azure_arcane', options: ['azure_arcane', 'crimson_hex', 'emerald_astral'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.18, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'mage_hood', options: ['bare_hair', 'mage_hood', 'arcane_circlet'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Azure Spellsword', values: { colorway: 'azure_arcane', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'mage_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Duelist', values: { colorway: 'azure_arcane', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'bare_hair', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Arch-Battlemage', values: { colorway: 'crimson_hex', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'arcane_circlet', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Astral Overcharge', values: { colorway: 'emerald_astral', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'arcane_circlet', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Hexblade', values: { colorway: 'crimson_hex', accentColor: '#FF3B6B', buildWidth: 0.97, pauldronsTier: 3, headgearStyle: 'mage_hood', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['runic_spellsword_blade', 'arcane_spell_grimoire', 'mana_potion_flask', 'mage_tower_sanctum'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeSubdividedSheet,
        makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHoodShell,
        mountPivotAtLocal, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye,
        buildHumanoidFacialFeatures, buildStylizedHairstyle, makeSkinnedLimb,
        makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidScarf,
        bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['azure_arcane', 'crimson_hex', 'emerald_astral'], 'azure_arcane');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['bare_hair', 'mage_hood', 'arcane_circlet'], 'mage_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        azure_arcane: {
            robe: '#2B4C8C', sash: '#C93B4B', leather: '#4D3524', steel: '#B0BCC8',
            brass: '#D4A24C', skin: '#F4C6A8', hair: '#2A3040', sole: '#2B2F38', gem: '#00E5FF', pages: '#F2E5C8'
        },
        crimson_hex: {
            robe: '#7C283B', sash: '#2F3B5C', leather: '#3A2622', steel: '#6E7684',
            brass: '#E0AE52', skin: '#F2C2A2', hair: '#26242E', sole: '#262830', gem: '#FF3B6B', pages: '#EFE0C2'
        },
        emerald_astral: {
            robe: '#265C4E', sash: '#C48B3B', leather: '#3F3024', steel: '#9AA8B6',
            brass: '#D9B05B', skin: '#EFC0A0', hair: '#2E2B38', sole: '#252A30', gem: '#00E5FF', pages: '#F0E6CC'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.azure_arcane;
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
        neckLocalY: 0.455 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        pelvisH: 0.14 * S,
        pelvisD: 0.205 * S
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_char_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matRobe = makeMat('mat_char_robe', 'primary_surface', { color: pal.robe, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matSash = makeMat('mat_char_sash', 'cloth_accent', { color: pal.sash, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matSteel = makeMat('mat_char_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matBrass = makeMat('mat_char_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_char_sole', 'secondary_trim', { color: pal.sole, roughness: 0.88, metalness: 0.04, microKind: 'rubber' });
    const matPages = makeMat('mat_tome_pages', 'secondary_trim', { color: pal.pages, roughness: 0.86, metalness: 0.0 });
    const matGlass = makeMat('mat_vial_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.52, depthWrite: false });
    const matGem = makeMat('mat_arcane_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalTomeSigil = makeCanvasDecal('decal_tome_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.26, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.24);
        ctx.lineTo(w * 0.72, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.76);
        ctx.lineTo(w * 0.28, h * 0.5);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ARCANA', w * 0.5, h * 0.88, w * 0.72);
    }, {
        size: 256, roughness: 0.34, metalness: 0.32,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.azure_arcane;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_char_robe) matByName.mat_char_robe.color.set(p.robe);
        if (matByName.mat_char_sash) matByName.mat_char_sash.color.set(p.sash);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_steel) matByName.mat_char_steel.color.set(p.steel);
        if (matByName.mat_char_brass) matByName.mat_char_brass.color.set(p.brass);
        if (matByName.mat_char_hair) matByName.mat_char_hair.color.set(p.hair);
        if (matByName.mat_arcane_gem) {
            matByName.mat_arcane_gem.color.set(g);
            setDayEmissive(matByName.mat_arcane_gem, g, 0.28);
            setNightEmissive(matByName.mat_arcane_gem, g, 1.35);
        }
        if (matByName.decal_tome_sigil) {
            setDayEmissive(matByName.decal_tome_sigil, g, 0.18);
            setNightEmissive(matByName.decal_tome_sigil, g, 1.05);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, L.pelvisD);
    const pelvisGeo = makeRoundedBox(pelvisW, L.pelvisH, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 22, lapelFlare: 0.012 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matRobe)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('char_chest_cuirass', cuirassGeo, matSteel));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.14 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.002 * S);
    const buckleFrameGeo = makeRoundedBox(0.068 * S, 0.054 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0));
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.scale.set(0.9, 1.15, 0.55);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const chestCenterPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        chestCenterPos[0], trunk.toUpperTorsoY(chestCenterPos[1]), chestCenterPos[2]
    ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const medallionGeo = makeRoundedBox(0.072 * S, 0.072 * S, 0.020 * S, 0.016 * S, 2, 2.6);
    const medallionFrame = makeMesh('chest_medallion_frame', medallionGeo, matBrass);
    medallionFrame.rotation.z = Math.PI * 0.25;
    corePivot.add(medallionFrame);
    medallionGeo.dispose();

    const coreGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0));
    const coreGem = markNamedPart(makeMesh('chest_arcane_gem', coreGemGeo, matGem, false));
    coreGem.scale.set(0.85, 1.25, 0.6);
    coreGem.position.set(0, 0, 0.010 * S);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0],
        [-L.torsoW * 0.44, 0.11 * S, 0],
        { mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('bandolier_strap', strapGeo, matLeather)));
    strapGeo.dispose();

    const vialAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.54, 0.42, 0.014 * S);
    const rVial = 0.016 * S;
    const vialCoreGeo = new THREE.CylinderGeometry(rVial * 0.76, rVial * 0.82, 0.052 * S, 10);
    const vialCore = makeMesh('bandolier_vial_liquid', vialCoreGeo, matGem, false);
    vialCore.position.set(vialAnchor[0], vialAnchor[1], vialAnchor[2]);
    vialCore.rotation.z = -0.35;
    trunk.torsoPivot.add(vialCore);
    vialCoreGeo.dispose();

    const vialShellGeo = new THREE.CylinderGeometry(rVial, rVial * 1.04, 0.064 * S, 12);
    const vialShell = makeMesh('bandolier_vial_glass', vialShellGeo, matGlass, false);
    vialShell.position.copy(vialCore.position);
    vialShell.rotation.copy(vialCore.rotation);
    trunk.torsoPivot.add(vialShell);
    vialShellGeo.dispose();

    const vialCapGeo = new THREE.CylinderGeometry(rVial * 0.72, rVial * 0.84, 0.018 * S, 10);
    const vialCap = makeMesh('bandolier_vial_cap', vialCapGeo, matBrass);
    vialCap.position.set(vialAnchor[0] + 0.012 * S, vialAnchor[1] + 0.034 * S, vialAnchor[2]);
    vialCap.rotation.z = -0.35;
    trunk.torsoPivot.add(vialCap);
    vialCapGeo.dispose();

    const tomeCoverGeo = makeRoundedBox(0.044 * S, 0.145 * S, 0.115 * S, 0.008 * S, 2, 2.4);
    const tomeCover = markNamedPart(makeMesh('hip_tome_cover', tomeCoverGeo, matLeather));
    tomeCover.position.set(pelvisW * 0.5 + 0.018 * S, 0.015 * S, 0.012 * S);
    tomeCover.rotation.set(0.08, 0.08, -0.10);
    trunk.hipsPivot.add(tomeCover);
    tomeCoverGeo.dispose();

    const tomePagesGeo = makeRoundedBox(0.034 * S, 0.132 * S, 0.102 * S, 0.004 * S, 2, 2.2);
    const tomePages = makeMesh('hip_tome_pages', tomePagesGeo, matPages);
    tomePages.position.set(pelvisW * 0.5 + 0.018 * S, 0.015 * S, 0.020 * S);
    tomePages.rotation.copy(tomeCover.rotation);
    trunk.hipsPivot.add(tomePages);
    tomePagesGeo.dispose();

    const tomeClaspGeo = makeRoundedBox(0.052 * S, 0.026 * S, 0.022 * S, 0.004 * S, 2, 2.4);
    const tomeClasp = makeMesh('hip_tome_clasp', tomeClaspGeo, matBrass);
    tomeClasp.position.set(pelvisW * 0.5 + 0.020 * S, 0.015 * S, 0.068 * S);
    tomeClasp.rotation.copy(tomeCover.rotation);
    trunk.hipsPivot.add(tomeClasp);
    tomeClaspGeo.dispose();

    mountSurfaceDecal('hip_tome_sigil', tomeCover, decalTomeSigil, [0.085 * S, 0.11 * S], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.hipsPivot
    });

    const pouchGeo = makeRoundedBox(0.052 * S, 0.095 * S, 0.088 * S, 0.014 * S, 2, 2.3);
    const pouchMesh = makeMesh('hip_pouch_r', pouchGeo, matLeather);
    pouchMesh.position.set(-(pelvisW * 0.5 + 0.016 * S), 0.02 * S, 0.015 * S);
    pouchMesh.rotation.z = 0.08;
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchStudGeo = new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.010 * S, 10);
    const pouchStud = makeMesh('hip_pouch_stud_r', pouchStudGeo, matBrass);
    pouchStud.rotation.z = Math.PI * 0.5;
    pouchStud.position.set(-(pelvisW * 0.5 + 0.042 * S), 0.024 * S, 0.015 * S);
    trunk.hipsPivot.add(pouchStud);
    pouchStudGeo.dispose();

    const rScroll = 0.028 * S;
    const backScrollY = trunk.toUpperTorsoY(L.torsoH * 0.34);
    const backScrollZ = -(L.torsoD * 0.5 + 0.036 * S);
    const scrollTubeGeo = new THREE.CylinderGeometry(rScroll, rScroll, 0.25 * S, 14);
    const scrollTube = markNamedPart(makeMesh('back_scroll_tube', scrollTubeGeo, matLeather));
    scrollTube.rotation.set(0, 0, Math.PI * 0.5 + 0.18);
    scrollTube.position.set(0, backScrollY, backScrollZ);
    trunk.upperTorsoHost.add(scrollTube);
    scrollTubeGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const capGeo = new THREE.CylinderGeometry(rScroll * 1.14, rScroll * 1.14, 0.032 * S, 14);
        const capMesh = makeMesh(`back_scroll_cap_${side}`, capGeo, matBrass);
        capMesh.rotation.copy(scrollTube.rotation);
        capMesh.position.set(sgn * 0.122 * S, backScrollY + sgn * 0.022 * S, backScrollZ);
        trunk.upperTorsoHost.add(capMesh);
        capGeo.dispose();

        const bandGeo = new THREE.CylinderGeometry(rScroll * 1.09, rScroll * 1.09, 0.022 * S, 14);
        const bandMesh = makeMesh(`back_scroll_ring_${side}`, bandGeo, matBrass);
        bandMesh.rotation.copy(scrollTube.rotation);
        bandMesh.position.set(sgn * 0.06 * S, backScrollY + sgn * 0.011 * S, backScrollZ);
        trunk.upperTorsoHost.add(bandMesh);
        bandGeo.dispose();
    }

    const coatPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 42], y: [-18, 18], z: [-18, 18] }
    });
    const coatGeo = makeSubdividedSheet(0.28 * S * buildWidth, 0.34 * S, 0.012 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.86, bottomWidthRatio: 1.24,
        curveZ: -0.048 * S, wrapCurvX: 1.1, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const coatRig = bindAutoSkinByAxis('coattail_back', coatGeo, matRobe, {
        boneCount: 2, bonePrefix: 'coattail', axis: 'y', invert: true, pinRoot: true, parent: coatPivot
    });
    for (const b of coatRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-15, 40], y: [-18, 18], z: [-18, 18] } });
    }
    coatGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarPts = [];
    const rCollar = 0.072 * S;
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        collarPts.push([Math.sin(a) * rCollar, 0, Math.cos(a) * rCollar]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.016 * S, 20, 10, { closed: true, profile: 'd_trim' });
    const collarMesh = makeMesh('neck_collar', collarGeo, matBrass);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.004 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${side}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
        const blushGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        const blushMesh = makeMesh(`blush_${side}`, blushGeo, matBlush, false);
        blushMesh.scale.set(1.25, 0.65, 0.35);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const isHooded = headgearStyle === 'mage_hood';
    const hairStyle = isHooded ? 'mage_waves' : 'knight_parted';
    const hair = buildStylizedHairstyle(L.headH, hairStyle, matHair, {
        hasAhoge: !isHooded, underHelmet: isHooded
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'mage_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 56, browPeak: 0.032 * S, tailLength: 0.14 * S
        });
        const hoodMesh = markNamedPart(makeMesh('spellsword_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browPinPos = evalVinylHeadPoint(L.headH, 0, 52, 0.038 * S);
        const browPinGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
        const browPin = makeMesh('hood_brow_gem', browPinGeo, matGem, false);
        browPin.position.set(browPinPos[0], browPinPos[1] + L.headH * 0.46, browPinPos[2]);
        trunk.headPivot.add(browPin);
        browPinGeo.dispose();
    } else if (headgearStyle === 'arcane_circlet') {
        const circPts = [];
        for (let i = 0; i <= 14; i++) {
            const az = -118 + (i / 14) * 236;
            const el = 30 + Math.cos((az * Math.PI) / 180) * 6;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.022 * S);
            circPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const circGeo = makeTaperedTube(circPts, 0.010 * S, 24, 8, { profile: 'd_trim' });
        trunk.headPivot.add(markNamedPart(makeMesh('arcane_circlet_band', circGeo, matBrass)));
        circGeo.dispose();

        const crestPt = evalVinylHeadPoint(L.headH, 0, 40, 0.028 * S);
        const bezelGeo = makeRoundedBox(0.044 * S, 0.056 * S, 0.018 * S, 0.008 * S, 2, 2.4);
        const bezelMesh = makeMesh('arcane_circlet_bezel', bezelGeo, matBrass);
        bezelMesh.position.set(crestPt[0], crestPt[1] + L.headH * 0.46, crestPt[2]);
        bezelMesh.rotation.x = -0.22;
        trunk.headPivot.add(bezelMesh);
        bezelGeo.dispose();

        const crestGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0));
        const crestGem = makeMesh('arcane_circlet_gem', crestGemGeo, matGem, false);
        crestGem.scale.set(0.8, 1.35, 0.55);
        crestGem.position.set(crestPt[0], crestPt[1] + L.headH * 0.46 + 0.004 * S, crestPt[2] + 0.010 * S);
        trunk.headPivot.add(crestGem);
        crestGemGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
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
            segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.88,
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`gauntlet_${side}`, bracerGeo, matSteel)));
        bracerGeo.dispose();

        const runeGeo = makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0));
        const runeMesh = makeMesh(`gauntlet_rune_${side}`, runeGeo, matGem, false);
        runeMesh.scale.set(0.55, 1.3, 0.75);
        runeMesh.position.set(sgn * 0.056 * S, -L.lowerArmLen * 0.52, 0.008 * S);
        arm.lowerAttachFrame.add(runeMesh);
        runeGeo.dispose();

        const elbowGeo = makeRoundedBox(0.044 * S, 0.052 * S, 0.044 * S, 0.016 * S, 2, 2.4);
        const elbowCop = makeMesh(`elbow_cop_${side}`, elbowGeo, matBrass);
        elbowCop.position.set(sgn * 0.022 * S, -0.012 * S, -0.036 * S);
        arm.lowerAttachFrame.add(elbowCop);
        elbowGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S),
                trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S),
                0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.138 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.138 * S), { oval: 0.74 }),
                0.12
            );
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matSteel));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeRoundedBox(pW * 0.84, 0.016 * S, 0.115 * S, 0.006 * S, 2, 2.4);
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matBrass);
            trimMesh.rotation.set(0, 0, -sgn * 0.42);
            trimMesh.position.set(sgn * (pW * 0.38), 0.036 * S, 0);
            pPivot.add(trimMesh);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                const subGeo = bakeConvexEdgeHighlight(
                    makeCurvedPatch(pW * 0.82, 0.115 * S, 0.018 * S, 2.6 / Math.max(0.05, pW), 1.3 / Math.max(0.05, 0.115 * S), { oval: 0.72 }),
                    0.10
                );
                const subMesh = makeMesh(`pauldron_lamellar_${side}`, subGeo, matBrass);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.56);
                subMesh.position.set(sgn * (pW * 0.52), -0.026 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();

                const pGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
                const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
                pGem.position.set(sgn * (pW * 0.40), 0.050 * S, 0);
                pPivot.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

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
            segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.52,
            clearance: 0.013 * S, flareTop: 0.010 * S, flareBot: 0.005 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`greave_${side}`, greaveGeo, matSteel));
        greaveGeo.dispose();

        const kneeGeo = makeRoundedBox(0.062 * S, 0.064 * S, 0.036 * S, 0.014 * S, 2, 2.4);
        const kneePad = makeMesh(`kneepad_${side}`, kneeGeo, matBrass);
        kneePad.position.set(0, -0.018 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    buildHumanoidScarf(torsoSpec, trunk, matSash, {
        scale: S, side: 'l', tasselMat: matBrass
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.025 * S, 0.01 * S, -0.04 * S], [0.25, 0, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.03 * S, 0.02 * S, 0.03 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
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