// Asset: catfolk_necromancer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Catfolk Necromancer with articulated ears, skinned tail & robe coattail, bone-rib bodice, and soul phylactery.

export const meta = {
    id: 'catfolk_necromancer',
    name: 'Catfolk Necromancer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'catfolk', 'necromancer', 'mage', 'beastkin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'soul_obsidian', options: ['soul_obsidian', 'bone_crimson', 'astral_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'mage_hood', options: ['mage_hood', 'bone_circlet', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Soul Obsidian', values: { colorway: 'soul_obsidian', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'mage_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Acolyte', values: { colorway: 'soul_obsidian', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Archlich Sovereign', values: { colorway: 'bone_crimson', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'mage_hood', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Spectral Ritual', values: { colorway: 'astral_amethyst', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'bone_circlet', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crowned Medium', values: { colorway: 'bone_crimson', accentColor: '#FF3B6B', buildWidth: 0.96, pauldronsTier: 3, headgearStyle: 'bone_circlet', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['necromancer_bone_staff', 'spectral_grimoire_tome', 'skeletal_cat_familiar', 'crypt_summoning_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSubdividedSheet,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle, makeHoodShell,
        makeSkinnedLimb, makeSkinnedTube, bindAutoSkinByAxis, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['soul_obsidian', 'bone_crimson', 'astral_amethyst'], 'soul_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['mage_hood', 'bone_circlet', 'none'], 'mage_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        soul_obsidian: { fur: '#484D5C', muzzle: '#D9D4CE', innerEar: '#C998A0', robe: '#282336', trim: '#4D2A42', bone: '#E6DEC8', metal: '#C9A24B', hair: '#2A2636', gem: '#2CE8A2' },
        bone_crimson: { fur: '#D4C4B2', muzzle: '#F2E8DC', innerEar: '#D99E9A', robe: '#4A1F2B', trim: '#2A1E24', bone: '#EDE5D2', metal: '#D4A24C', hair: '#3B2820', gem: '#FF3B6B' },
        astral_amethyst: { fur: '#3A3F52', muzzle: '#C8CEDB', innerEar: '#B596B8', robe: '#26294A', trim: '#3D2E54', bone: '#DCDCE8', metal: '#B8C4D0', hair: '#262A34', gem: '#00E5FF' }
    };

    inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.soul_obsidian;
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
        earH: 0.155 * S,
        tailLen: 0.56 * S,
        pauldronsTier
    });

    const matFur = makeMat('mat_cat_fur', 'organic_skin', { color: pal.fur, roughness: 0.46, metalness: 0.02 });
    const matMuzzle = makeMat('mat_cat_muzzle', 'organic_skin', { color: pal.muzzle, roughness: 0.48, metalness: 0.02 });
    const matInnerEar = makeMat('mat_cat_inner_ear', 'organic_skin', { color: pal.innerEar, roughness: 0.46, metalness: 0.02 });
    const matRobe = makeMat('mat_necro_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matRobeDouble = makeMat('mat_necro_robe_skirt', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matLeather = makeMat('mat_necro_leather', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBone = makeMat('mat_necro_bone', 'stone_mineral', { color: pal.bone, roughness: 0.62, metalness: 0.03, microKind: 'horn_bone' });
    const matMetal = makeMat('mat_necro_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_cat_hair', 'primary_surface', { color: pal.hair, roughness: 0.44, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_vial_glass', 'glass_clear', { color: '#C8F4FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide });
    const matGem = makeMat('mat_soul_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.35, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matGem, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.18] });

    const decalBackSigil = makeCanvasDecal('decal_back_sigil', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#1D1829';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * r * 0.68;
            const py = cy + Math.sin(a) * r * 0.68;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = pal.bone;
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.08, r * 0.28, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(cx - r * 0.14, cy + r * 0.08, r * 0.28, r * 0.20);
        ctx.fillStyle = '#1D1829';
        ctx.beginPath();
        ctx.arc(cx - r * 0.10, cy - r * 0.08, r * 0.07, 0, Math.PI * 2);
        ctx.arc(cx + r * 0.10, cy - r * 0.08, r * 0.07, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.25, nightEmissive: gemHex, nightEmissiveIntensity: 0.55, nightUseAccent: true });

    const decalStoleRune = makeCanvasDecal('decal_stole_rune', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.06;
        ctx.strokeRect(w * 0.12, h * 0.06, w * 0.76, h * 0.88);
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.16);
        ctx.lineTo(w * 0.5, h * 0.82);
        ctx.moveTo(w * 0.28, h * 0.34);
        ctx.lineTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.72, h * 0.34);
        ctx.moveTo(w * 0.30, h * 0.56);
        ctx.lineTo(w * 0.70, h * 0.56);
        ctx.stroke();
        ctx.fillStyle = pal.bone;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.70, w * 0.11, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 128, height: 256, roughness: 0.55, metalness: 0.15, nightEmissive: gemHex, nightEmissiveIntensity: 0.5, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.soul_obsidian;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_cat_fur) matByName.mat_cat_fur.color.set(p.fur);
        if (matByName.mat_cat_muzzle) matByName.mat_cat_muzzle.color.set(p.muzzle);
        if (matByName.mat_cat_inner_ear) matByName.mat_cat_inner_ear.color.set(p.innerEar);
        if (matByName.mat_necro_robe) matByName.mat_necro_robe.color.set(p.robe);
        if (matByName.mat_necro_robe_skirt) matByName.mat_necro_robe_skirt.color.set(p.robe);
        if (matByName.mat_necro_leather) matByName.mat_necro_leather.color.set(p.trim);
        if (matByName.mat_necro_bone) matByName.mat_necro_bone.color.set(p.bone);
        if (matByName.mat_necro_metal) matByName.mat_necro_metal.color.set(p.metal);
        if (matByName.mat_cat_hair) matByName.mat_cat_hair.color.set(p.hair);
        if (matByName.mat_soul_gem) {
            matByName.mat_soul_gem.color.set(g);
            setDayEmissive(matByName.mat_soul_gem, g, 0.35);
            setNightEmissive(matByName.mat_soul_gem, g, 1.45);
        }
        if (matByName.decal_back_sigil) setNightEmissive(matByName.decal_back_sigil, g, 0.55);
        if (matByName.decal_stole_rune) setNightEmissive(matByName.decal_stole_rune, g, 0.50);
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matRobe);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 22, lapelFlare: 0.014 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('necro_robe_tunic', tunicGeo, matRobe)));
    tunicGeo.dispose();

    const ribHeights = [0.22 * S, 0.29 * S, 0.36 * S];
    for (let i = 0; i < ribHeights.length; i++) {
        const ribY = ribHeights[i];
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - 0.012 * S, ribY + 0.012 * S, {
            isTrimBand: true, thickness: 0.011 * S
        });
        const ribMesh = markNamedPart(makeMesh(`bone_rib_band_${i + 1}`, ribGeo, matBone));
        trunk.torsoPivot.add(ribMesh);
        ribGeo.dispose();
    }

    const sternumPos = torsoSpec.evalOuterSurfaceAt(0.29 * S, 0, 0.004 * S);
    const sternumGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.155 * S, 0.020 * S, 0.008 * S, 2, 2.4), 0.10);
    const sternum = makeMesh('bone_sternum_clasp', sternumGeo, matBone);
    sternum.position.set(sternumPos[0], sternumPos[1], sternumPos[2]);
    trunk.torsoPivot.add(sternum);
    sternumGeo.dispose();

    const chestGemGeo = makeLatheProfile([[0, -0.022 * S], [0.016 * S, -0.006 * S], [0.018 * S, 0.008 * S], [0, 0.024 * S]], 8);
    const chestGem = makeMesh('sternum_soul_gem', chestGemGeo, matGem, false);
    chestGem.position.set(sternumPos[0], sternumPos[1] + 0.018 * S, sternumPos[2] + 0.012 * S);
    trunk.torsoPivot.add(chestGem);
    chestGemGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('necro_waist_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.060 * S, 0.024 * S, 0.010 * S, 2, 2.5), 0.12);
    const buckle = makeMesh('skull_belt_buckle', buckleGeo, matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const buckleGemGeo = new THREE.OctahedronGeometry(0.017 * S, 0);
    const buckleGem = makeMesh('belt_soul_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.014 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.62, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.15, 0.004 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.008 * S, strapWidth: 0.032 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('ritual_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const charmAngs = [0.28, -0.34];
    const charmYs = [0.34 * S, 0.21 * S];
    for (let i = 0; i < charmAngs.length; i++) {
        const cPos = torsoSpec.evalOuterSurfaceAt(charmYs[i], charmAngs[i], 0.014 * S);
        const charmGeo = makeLatheProfile([[0, -0.020 * S], [0.011 * S, -0.012 * S], [0.009 * S, 0.014 * S], [0, 0.022 * S]], 8);
        const charm = makeMesh(`bandolier_bone_charm_${i + 1}`, charmGeo, matBone);
        charm.position.set(cPos[0], cPos[1], cPos[2]);
        charm.rotation.z = -0.35;
        trunk.torsoPivot.add(charm);
        charmGeo.dispose();
    }

    const stoleGeo = makeRoundedBox(0.11 * S, 0.26 * S, 0.018 * S, 0.005 * S, 2, 2.2, 0.88);
    const stoleMesh = markNamedPart(makeMesh('front_rune_stole', stoleGeo, matRobe));
    stoleMesh.position.set(0, -0.06 * S, pelvisD * 0.5 + 0.014 * S);
    stoleMesh.rotation.x = -0.08;
    trunk.hipsPivot.add(stoleMesh);
    stoleGeo.dispose();
    mountSurfaceDecal('stole_rune_decal', stoleMesh, decalStoleRune, [0.088 * S, 0.21 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.hipsPivot
    });

    const vialGroup = new THREE.Group();
    vialGroup.name = 'hip_soul_phylactery';
    vialGroup.position.set(-(pelvisW * 0.50 + 0.028 * S), 0.01 * S, 0.032 * S);
    vialGroup.rotation.z = 0.14;
    const vialCoreGeo = makeLatheProfile([[0, -0.044 * S], [0.024 * S, -0.026 * S], [0.026 * S, 0.018 * S], [0.012 * S, 0.036 * S], [0, 0.040 * S]], 10);
    vialGroup.add(makeMesh('phylactery_core', vialCoreGeo, matGem, false));
    vialCoreGeo.dispose();
    const vialGlassGeo = makeLatheProfile([[0, -0.052 * S], [0.031 * S, -0.030 * S], [0.033 * S, 0.022 * S], [0.016 * S, 0.044 * S], [0, 0.048 * S]], 12);
    vialGroup.add(makeMesh('phylactery_glass', vialGlassGeo, matGlass, false));
    vialGlassGeo.dispose();
    const vialCapGeo = makeLatheProfile([[0, 0.038 * S], [0.022 * S, 0.042 * S], [0.024 * S, 0.064 * S], [0, 0.072 * S]], 10);
    vialGroup.add(makeMesh('phylactery_cap', vialCapGeo, matMetal));
    vialCapGeo.dispose();
    const vialRingGeo = new THREE.TorusGeometry(0.015 * S, 0.004 * S, 6, 12);
    const vialRing = makeMesh('phylactery_ring', vialRingGeo, matMetal);
    vialRing.position.set(0, 0.078 * S, 0);
    vialGroup.add(vialRing);
    vialRingGeo.dispose();
    trunk.hipsPivot.add(vialGroup);

    const pouchGeo = makeRoundedBox(0.064 * S, 0.095 * S, 0.088 * S, 0.016 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('hip_bone_grimoire', pouchGeo, matLeather));
    pouchMesh.position.set(pelvisW * 0.50 + 0.022 * S, 0.005 * S, 0.020 * S);
    pouchMesh.rotation.z = -0.12;
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();
    const pouchClaspGeo = makeRoundedBox(0.024 * S, 0.038 * S, 0.026 * S, 0.005 * S, 2, 2.5);
    const pouchClasp = makeMesh('grimoire_bone_clasp', pouchClaspGeo, matBone);
    pouchClasp.position.set(pelvisW * 0.50 + 0.050 * S, 0.005 * S, 0.020 * S);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.64, 0.006 * S);
    const rBackPlate = 0.082 * S;
    const backPlateGeo = makeLatheProfile([[0, -0.012 * S], [rBackPlate, -0.012 * S], [rBackPlate * 0.94, 0.012 * S], [0, 0.012 * S]], 16);
    const backPlate = markNamedPart(makeMesh('back_sigil_medallion', backPlateGeo, matMetal));
    backPlate.rotation.x = -Math.PI * 0.5;
    backPlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.64), -(backSlice.rz + 0.006 * S));
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();
    mountSurfaceDecal('back_sigil_decal', backPlate, decalBackSigil, [rBackPlate * 1.65, rBackPlate * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: trunk.upperTorsoHost
    });

    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.016 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 38], y: [-18, 18], z: [-16, 16] }
    });
    const robeSheetGeo = makeSubdividedSheet(0.32 * S * buildWidth, 0.56 * S, 0.014 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.72, bottomWidthRatio: 1.24, curveZ: -0.065 * S, wrapCurvX: 1.35, pleatAmp: 0.010 * S, pleatCount: 4, centered: false
    });
    const robeRig = bindAutoSkinByAxis('necro_robe_coattail', robeSheetGeo, matRobeDouble, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot, ignoreGroundAlign: true
    });
    robeRig.mesh.receiveShadow = false;
    robeSheetGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.015 * S, -(pelvisD * 0.46)], {
        role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 36], y: [-45, 45], z: [-25, 25] }
    });
    const tailPts = [
        [0, 0, 0.025 * S],
        [0, -0.035 * S, -0.14 * S],
        [0.055 * S, -0.015 * S, -0.29 * S],
        [0.085 * S, 0.095 * S, -0.40 * S],
        [0.045 * S, 0.215 * S, -0.45 * S]
    ];
    const tailRadii = [0.032 * S, 0.028 * S, 0.025 * S, 0.022 * S, 0.016 * S];
    const tailRig = makeSkinnedTube('catfolk_tail', tailPts, tailRadii, matFur, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, ignoreGroundAlign: true, tubularSeg: 18, radialSeg: 10
    });
    const tailRingGeo = new THREE.TorusGeometry(0.024 * S, 0.005 * S, 6, 12);
    const tailRing = makeMesh('tail_brass_ring', tailRingGeo, matMetal);
    tailRing.position.set(0, 0, -0.02 * S);
    tailRig.bones[1].add(tailRing);
    tailRingGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, -0.015 * S], [0.096 * S, -0.015 * S], [0.112 * S, 0.022 * S], [0.104 * S, 0.058 * S], [0.082 * S, 0.058 * S], [0.072 * S, 0.018 * S], [0, 0.010 * S]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('ritual_high_collar', collarGeo, matLeather));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), -0.006 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.fur, skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const tuftPt = evalVinylHeadPoint(L.headH, sgn * 68, -18, -0.008 * S);
        const tuftGeo = makeTaperedTube([[0, 0, 0], [sgn * 0.042 * S, -0.010 * S, -0.008 * S]], [0.022 * S, 0.004 * S], 6, 8);
        const tuft = makeMesh(`cheek_fur_tuft_${sgn > 0 ? 'l' : 'r'}`, tuftGeo, matMuzzle);
        tuft.position.set(tuftPt[0], L.headH * 0.46 + tuftPt[1], tuftPt[2]);
        trunk.headPivot.add(tuft);
        tuftGeo.dispose();
    }

    const muzzlePt = evalVinylHeadPoint(L.headH, 0, -16, -0.012 * S);
    for (const sgn of [-1, 1]) {
        const padGeo = makeRoundedBox(0.056 * S, 0.040 * S, 0.036 * S, 0.016 * S, 2, 2.5);
        const pad = makeMesh(`cat_muzzle_pad_${sgn > 0 ? 'l' : 'r'}`, padGeo, matMuzzle);
        pad.position.set(sgn * 0.022 * S, L.headH * 0.46 + muzzlePt[1], muzzlePt[2] + 0.006 * S);
        trunk.headPivot.add(pad);
        padGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matFur, nose: matInnerEar }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'cat_omega'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalVinylHeadPoint(L.headH, sgn * 48, 56, -0.016 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earPt[0], L.headH * 0.46 + earPt[1], earPt[2]], {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 25], z: side === 'l' ? [-22, 18] : [-18, 22] }
        });
        const earOuterGeo = makeLatheProfile([
            [0, -0.012 * S], [0.052 * S, 0.0], [0.044 * S, 0.055 * S], [0.022 * S, 0.115 * S], [0, L.earH]
        ], 10, [1.0, 1.0, 0.56]);
        const earOuter = markNamedPart(makeMesh(`cat_ear_outer_${side}`, earOuterGeo, matFur));
        earOuter.rotation.set(0.08, sgn * 0.24, -sgn * 0.30);
        earPivot.add(earOuter);
        earOuterGeo.dispose();

        const earInnerGeo = makeLatheProfile([
            [0, 0.006 * S], [0.032 * S, 0.016 * S], [0.024 * S, 0.065 * S], [0, L.earH * 0.78]
        ], 8, [1.0, 1.0, 0.42]);
        const earInner = makeMesh(`cat_ear_inner_${side}`, earInnerGeo, matInnerEar);
        earInner.rotation.set(0.08, sgn * 0.24, -sgn * 0.30);
        earInner.position.set(0, 0.002 * S, 0.015 * S);
        earPivot.add(earInner);
        earInnerGeo.dispose();

        if (side === 'l') {
            const earRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0042 * S, 6, 12);
            const earRing = makeMesh('cat_ear_piercing_l', earRingGeo, matMetal);
            earRing.position.set(0.036 * S, 0.062 * S, 0.006 * S);
            earRing.rotation.y = Math.PI * 0.35;
            earPivot.add(earRing);
            earRingGeo.dispose();
        }
    }

    if (headgearStyle === 'mage_hood') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, { underHelmet: true, hasAhoge: false });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', expand: 1.15, crownExpand: 1.18, sideExpand: 1.14, backExpand: 1.16,
            faceOpenHalfWDeg: 56, browPeak: 0.030 * S, tailLength: 0.16 * S, shoulderFlare: 0.035 * S
        });
        const hoodMesh = markNamedPart(makeMesh('necro_mage_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const peakPt = evalVinylHeadPoint(L.headH, 0, 48, 0.044 * S);
        const hoodBroochGeo = makeLatheProfile([[0, -0.016 * S], [0.020 * S, 0], [0, 0.020 * S]], 6);
        const hoodBrooch = makeMesh('hood_brow_sigil', hoodBroochGeo, matMetal);
        hoodBrooch.position.set(0, L.headH * 0.46 + peakPt[1] + 0.012 * S, peakPt[2] + 0.016 * S);
        trunk.headPivot.add(hoodBrooch);
        hoodBroochGeo.dispose();

        const hoodGemGeo = new THREE.OctahedronGeometry(0.011 * S, 0);
        const hoodGem = makeMesh('hood_brow_gem', hoodGemGeo, matGem, false);
        hoodGem.position.set(0, L.headH * 0.46 + peakPt[1] + 0.012 * S, peakPt[2] + 0.026 * S);
        trunk.headPivot.add(hoodGem);
        hoodGemGeo.dispose();
    } else if (headgearStyle === 'bone_circlet') {
        const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, { hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const bandPts = [];
        for (let i = 0; i <= 12; i++) {
            const az = -115 + (i / 12) * 230;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.026 * S);
            bandPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const circletGeo = makeTaperedTube(bandPts, 0.012 * S, 20, 8, { profile: 'd_trim' });
        trunk.headPivot.add(markNamedPart(makeMesh('bone_circlet_band', circletGeo, matMetal)));
        circletGeo.dispose();

        const frontPt = evalVinylHeadPoint(L.headH, 0, 30, 0.032 * S);
        const crownCrestGeo = makeLatheProfile([[0, -0.018 * S], [0.026 * S, 0], [0.014 * S, 0.044 * S], [0, 0.068 * S]], 6);
        const crownCrest = makeMesh('circlet_bone_crest', crownCrestGeo, matBone);
        crownCrest.position.set(0, L.headH * 0.46 + frontPt[1], frontPt[2]);
        trunk.headPivot.add(crownCrest);
        crownCrestGeo.dispose();

        const circletGemGeo = new THREE.OctahedronGeometry(0.014 * S, 0);
        const circletGem = makeMesh('circlet_soul_gem', circletGemGeo, matGem, false);
        circletGem.position.set(0, L.headH * 0.46 + frontPt[1] + 0.016 * S, frontPt[2] + 0.016 * S);
        trunk.headPivot.add(circletGem);
        circletGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const p0 = evalVinylHeadPoint(L.headH, sgn * 22, 30, 0.030 * S);
            const hornGeo = makeTaperedTube([
                [p0[0], L.headH * 0.46 + p0[1], p0[2]],
                [p0[0] + sgn * 0.038 * S, L.headH * 0.46 + p0[1] + 0.056 * S, p0[2] + 0.012 * S],
                [p0[0] + sgn * 0.026 * S, L.headH * 0.46 + p0[1] + 0.105 * S, p0[2] - 0.006 * S]
            ], [0.012 * S, 0.008 * S, 0.003 * S], 10, 8);
            trunk.headPivot.add(makeMesh(`circlet_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBone));
            hornGeo.dispose();
        }
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.25, yEndFrac: 0.96, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.026 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`mage_sleeve_cuff_${side}`, sleeveCuffGeo, matLeather)));
        sleeveCuffGeo.dispose();

        const wristRingGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.72, yEndFrac: 0.90, clearance: 0.022 * S, flareTop: 0.010 * S, flareBot: 0.014 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_brass_trim_${side}`, wristRingGeo, matMetal));
        wristRingGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFur, {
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
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.138 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.138 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matBone));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeRoundedBox(pW * 0.72, 0.018 * S, 0.105 * S, 0.006 * S, 2, 2.4);
            const pRim = makeMesh(`pauldron_trim_${side}`, pRimGeo, matMetal);
            pRim.position.set(sgn * (pW * 0.30), 0.036 * S, 0);
            pRim.rotation.z = -sgn * 0.40;
            pPivot.add(pRim);
            pRimGeo.dispose();

            if (pauldronsTier >= 3) {
                const spineGeo = makeTaperedTube([
                    [sgn * (pW * 0.32), 0.032 * S, 0],
                    [sgn * (pW * 0.54), 0.095 * S, -0.018 * S],
                    [sgn * (pW * 0.46), 0.155 * S, -0.038 * S]
                ], [0.016 * S, 0.011 * S, 0.003 * S], 10, 8);
                pPivot.add(makeMesh(`pauldron_bone_horn_${side}`, spineGeo, matBone));
                spineGeo.dispose();

                if (side === 'l') {
                    const crystalGeo = new THREE.OctahedronGeometry(0.020 * S, 0);
                    const crystal = makeMesh('pauldron_soul_crystal_l', crystalGeo, matGem, false);
                    crystal.position.set(pW * 0.36, 0.068 * S, 0.024 * S);
                    pPivot.add(crystal);
                    crystalGeo.dispose();
                }
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shinWrapGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.42, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`shin_bone_wrap_${side}`, shinWrapGeo, matBone));
        shinWrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matHair, hardware: matMetal }, { leg, soleH: L.soleH, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.04 * S, 0.04 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.92, trunk.toUpperTorsoY(L.shoulderLocalY + 0.11 * S), -0.02 * S], [0, 0, 0], {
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