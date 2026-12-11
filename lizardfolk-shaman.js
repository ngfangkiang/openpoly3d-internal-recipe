// Asset: lizardfolk_shaman | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Lizardfolk Shaman with slit reptilian eyes, tusked snout, dorsal crest,
// ceremonial headgear variants, back spirit-totem rack, and skinned tail.

export const meta = {
    id: 'lizardfolk_shaman',
    name: 'Lizardfolk Shaman',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'tail_skinning', 'energy_core'],
    sceneTags: ['character', 'lizardfolk', 'shaman', 'beastkin', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'swamp_jade', options: ['swamp_jade', 'obsidian_ash', 'amber_dune'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.92, max: 1.24, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'feathered_crest', options: ['feathered_crest', 'bone_mask', 'deep_hood'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Swamp Mystic', values: { colorway: 'swamp_jade', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'feathered_crest', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Hooded Acolyte', values: { colorway: 'swamp_jade', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'deep_hood', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Bonecaller', values: { colorway: 'amber_dune', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'bone_mask', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Spirit Walker', values: { colorway: 'obsidian_ash', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'bone_mask', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Dune Oracle', values: { colorway: 'amber_dune', accentColor: '#FF9E2C', buildWidth: 1.0, pauldronsTier: 3, headgearStyle: 'feathered_crest', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['shaman_spirit_staff', 'bone_ritual_buckler', 'swamp_totem_altar', 'spirit_wisp_orb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        makeFeatherGeo, makeHelmetShell, makeHoodShell, bakeConvexEdgeHighlight, makeVinylHead,
        evalVinylHeadPoint, mountPivotAtLocal, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['swamp_jade', 'obsidian_ash', 'amber_dune'], 'swamp_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.24, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['feathered_crest', 'bone_mask', 'deep_hood'], 'feathered_crest');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        swamp_jade: {
            scales: '#3E7C59', belly: '#B7C48B', cloth: '#6E3A30', leather: '#5A3A22',
            bone: '#E8DEC8', gold: '#D4A24C', wood: '#7A5230', feather: '#C93B4B', gem: '#00E5FF'
        },
        obsidian_ash: {
            scales: '#3B424D', belly: '#7E8A98', cloth: '#4E2A4A', leather: '#2E2623',
            bone: '#DDD6C7', gold: '#B8C4D0', wood: '#4D3C32', feather: '#FF9E2C', gem: '#FF3B6B'
        },
        amber_dune: {
            scales: '#A66A38', belly: '#E2C285', cloth: '#2E6F40', leather: '#4A2E1B',
            bone: '#EFE6D5', gold: '#E6B84C', wood: '#8B5E34', feather: '#2F6FD6', gem: '#FF9E2C'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.swamp_jade;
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
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        tailLen: 0.68 * S
    });

    const matScales = makeMat('mat_shaman_scales', 'organic_skin', { color: pal.scales, roughness: 0.46, metalness: 0.04, microKind: 'scales' });
    const matBelly = makeMat('mat_shaman_belly', 'secondary_trim', { color: pal.belly, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matCloth = makeMat('mat_shaman_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_shaman_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBone = makeMat('mat_shaman_bone', 'stone_mineral', { color: pal.bone, roughness: 0.64, metalness: 0.02, microKind: 'horn_bone' });
    const matGold = makeMat('mat_shaman_gold', 'metal_hardware', { color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matWood = makeMat('mat_shaman_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03 });
    const matFeather = makeMat('mat_shaman_feather', 'cloth_accent', { color: pal.feather, roughness: 0.78, metalness: 0.02, microKind: 'cloth' });
    const matGem = makeMat('mat_shaman_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_shaman_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = Math.max(4, w * 0.032);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.12);
        ctx.lineTo(w * 0.78, h * 0.36);
        ctx.lineTo(w * 0.5, h * 0.88);
        ctx.lineTo(w * 0.22, h * 0.36);
        ctx.closePath();
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = Math.max(3, w * 0.022);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, w * 0.14, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.24);
        ctx.lineTo(w * 0.5, h * 0.72);
        ctx.stroke();
    }, {
        size: 256, roughness: 0.65, metalness: 0.08,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.12, nightEmissive: gemHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.swamp_jade;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_shaman_scales) matByName.mat_shaman_scales.color.set(p.scales);
        if (matByName.mat_shaman_belly) matByName.mat_shaman_belly.color.set(p.belly);
        if (matByName.mat_shaman_cloth) matByName.mat_shaman_cloth.color.set(p.cloth);
        if (matByName.mat_shaman_leather) matByName.mat_shaman_leather.color.set(p.leather);
        if (matByName.mat_shaman_bone) matByName.mat_shaman_bone.color.set(p.bone);
        if (matByName.mat_shaman_gold) matByName.mat_shaman_gold.color.set(p.gold);
        if (matByName.mat_shaman_wood) matByName.mat_shaman_wood.color.set(p.wood);
        if (matByName.mat_shaman_feather) matByName.mat_shaman_feather.color.set(p.feather);
        if (matByName.mat_shaman_gem) {
            matByName.mat_shaman_gem.color.set(g);
            setDayEmissive(matByName.mat_shaman_gem, g, 0.30);
            setNightEmissive(matByName.mat_shaman_gem, g, 1.45);
        }
        if (matByName.mat_shaman_rune_decal) {
            setDayEmissive(matByName.mat_shaman_rune_decal, g, 0.12);
            setNightEmissive(matByName.mat_shaman_rune_decal, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('shaman_torso', torsoSpec.makeTorsoGeo(), matScales));
    trunk.torsoPivot.add(torsoMesh);

    const bellyPlateGeo = makeCurvedPatch(L.torsoW * 0.44, L.torsoH * 0.62, 0.016 * S, 2.6 / Math.max(0.08, L.torsoW), 0.6 / Math.max(0.08, L.torsoH), { oval: 0.55 });
    const bellyPos = torsoSpec.evalSurfaceAt(L.torsoH * 0.46, 0, 0.004 * S);
    const bellyPlate = makeMesh('shaman_belly_scutes', bellyPlateGeo, matBelly);
    bellyPlate.position.set(bellyPos[0], bellyPos[1], bellyPos[2]);
    trunk.torsoPivot.add(bellyPlate);
    bellyPlateGeo.dispose();

    const wrapVestGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.90, {
        openFrontDeg: 48, clearance: 0.014 * S, thickness: 0.015 * S, lapelFlare: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_ritual_vest', wrapVestGeo, matCloth)));
    wrapVestGeo.dispose();

    const boneCollarGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.72, L.torsoH * 0.88, {
        isTrimBand: true, thickness: 0.012 * S
    });
    const boneCollar = markNamedPart(makeMesh('shaman_bone_collar', boneCollarGeo, matBone));
    boneCollar.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(boneCollar);
    boneCollarGeo.dispose();

    for (let i = -2; i <= 2; i++) {
        const ang = i * 0.24;
        const p = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.73, ang, 0.008 * S);
        const fangLen = (0.044 - Math.abs(i) * 0.005) * S;
        const fangGeo = makeLatheProfile([[0, 0], [0.009 * S, 0.006 * S], [0.006 * S, fangLen * 0.55], [0, fangLen]], 8);
        const fang = makeMesh(`collar_fang_${i + 3}`, fangGeo, i === 0 ? matGold : matBone, false);
        fang.position.set(p[0], trunk.toUpperTorsoY(p[1]), p[2]);
        fang.rotation.set(Math.PI * 0.92, ang, 0);
        trunk.upperTorsoHost.add(fang);
        fangGeo.dispose();
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_waist_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.085 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('shaman_belt_medallion', buckleGeo, matGold, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.014 * S, 0.006 * S, 2, 2.4);
    const buckleGem = makeMesh('shaman_belt_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const loinGeo = makeRoundedBox(0.145 * S, 0.24 * S, 0.018 * S, 0.006 * S, 2, 2.2, 0.84);
    const loincloth = markNamedPart(makeMesh('shaman_loincloth', loinGeo, matCloth));
    loincloth.position.set(0, -0.06 * S, Math.max(hipSlice.rz, 0.11 * S) + 0.018 * S);
    loincloth.rotation.x = -0.08;
    trunk.hipsPivot.add(loincloth);
    loinGeo.dispose();

    mountSurfaceDecal('shaman_loincloth_rune', loincloth, matRuneDecal, [0.105 * S, 0.165 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.hipsPivot
    });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.88, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.09 * S, -1.05, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const vialPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, -1.28, 0.024 * S);
    const vialGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0.006 * S], [0.032 * S, 0.032 * S], [0.014 * S, 0.064 * S], [0.018 * S, 0.076 * S], [0, 0.076 * S]
    ], 12);
    const spiritVial = makeMesh('shaman_spirit_vial', vialGeo, matGem, false);
    spiritVial.position.set(vialPos[0], vialPos[1] - 0.042 * S, vialPos[2]);
    trunk.torsoPivot.add(spiritVial);
    vialGeo.dispose();

    const corkGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.022 * S, 0.005 * S, 2, 2.2);
    const vialCork = makeMesh('shaman_vial_cork', corkGeo, matWood, false);
    vialCork.position.set(vialPos[0], vialPos[1] + 0.040 * S, vialPos[2]);
    trunk.torsoPivot.add(vialCork);
    corkGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.07 * S, 1.32, 0.020 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.078 * S, 0.044 * S, 0.014 * S, 2, 2.3);
    const hipPouch = makeMesh('shaman_herb_pouch', pouchGeo, matLeather);
    hipPouch.position.set(pouchPos[0], pouchPos[1] - 0.02 * S, pouchPos[2]);
    hipPouch.rotation.y = Math.PI * 0.45;
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const backZ = -(L.torsoD * 0.5 + 0.028 * S);
    const backMidY = trunk.toUpperTorsoY(L.torsoH * 0.62);
    for (const sgn of [-1, 1]) {
        const staveGeo = makeTaperedTube([
            [sgn * 0.14 * S, backMidY - 0.16 * S, backZ - 0.01 * S],
            [sgn * 0.02 * S, backMidY, backZ - 0.022 * S],
            [-sgn * 0.16 * S, backMidY + 0.22 * S, backZ - 0.04 * S]
        ], [0.016 * S, 0.018 * S, 0.012 * S], 10, 8);
        trunk.upperTorsoHost.add(makeMesh(`totem_stave_${sgn > 0 ? 'l' : 'r'}`, staveGeo, matWood));
        staveGeo.dispose();
    }

    const totemSkullGeo = makeRoundedBox(0.11 * S, 0.12 * S, 0.075 * S, 0.024 * S, 2, 2.4, 0.85);
    const totemSkull = markNamedPart(makeMesh('back_totem_skull', totemSkullGeo, matBone));
    totemSkull.position.set(0, backMidY + 0.03 * S, backZ - 0.036 * S);
    trunk.upperTorsoHost.add(totemSkull);
    totemSkullGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, backMidY + 0.035 * S, backZ - 0.074 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
    });
    const coreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.034 * S], [0.024 * S, 0], [0, 0.034 * S]
    ], 6), 0.14);
    corePivot.add(markNamedPart(makeMesh('shaman_spirit_core', coreGeo, matGem, false)));
    coreGeo.dispose();

    for (const sgn of [-1, 1]) {
        const fGeo = makeFeatherGeo(0.18 * S, 0.044 * S, 0.008 * S, { side: sgn > 0 ? 'l' : 'r', droop: 0.02 * S });
        const fMesh = makeMesh(`back_totem_feather_${sgn > 0 ? 'l' : 'r'}`, fGeo, matFeather);
        fMesh.position.set(sgn * 0.12 * S, backMidY + 0.16 * S, backZ - 0.035 * S);
        fMesh.rotation.set(-0.95, sgn * 0.35, sgn * 0.48);
        trunk.upperTorsoHost.add(fMesh);
        fGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.066 * S, 0.115 * S, 12), matScales);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('shaman_head', makeVinylHead(L.headH, 20), matScales));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.scales, skinMat: matScales
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 23, elevationDeg: -3, normalOffset: -rEye * 0.22 });
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matScales, nose: matScales, lip: matBelly, teeth: matBone
    }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw'
    });

    const headCenterY = L.headH * 0.46;
    const crestElevs = [76, 56, 36, 18, 2];
    for (let i = 0; i < crestElevs.length; i++) {
        const el = crestElevs[i];
        const pt = evalVinylHeadPoint(L.headH, 180, el, -0.010 * S);
        const spLen = (0.088 - i * 0.010) * S;
        const spGeo = makeLatheProfile([[0, 0], [0.016 * S, 0.012 * S], [0.010 * S, spLen * 0.55], [0, spLen]], 6);
        const spMesh = makeMesh(`dorsal_head_spine_${i + 1}`, spGeo, i % 2 === 0 ? matBelly : matScales);
        spMesh.position.set(pt[0], headCenterY + pt[1], pt[2]);
        spMesh.rotation.set(-(Math.PI * 0.5 - (el * Math.PI) / 180) - 0.28, 0, 0);
        trunk.headPivot.add(spMesh);
        spGeo.dispose();
    }

    for (const sgn of [-1, 1]) {
        const pt = evalVinylHeadPoint(L.headH, sgn * 84, -14, -0.008 * S);
        const frillGeo = makeFeatherGeo(0.082 * S, 0.034 * S, 0.010 * S, { side: sgn > 0 ? 'l' : 'r', droop: 0.01 * S });
        const frillMesh = makeMesh(`cheek_frill_${sgn > 0 ? 'l' : 'r'}`, frillGeo, matBelly);
        frillMesh.position.set(pt[0], headCenterY + pt[1], pt[2]);
        frillMesh.rotation.set(-0.22, sgn * 1.95, sgn * 0.25);
        trunk.headPivot.add(frillMesh);
        frillGeo.dispose();
    }

    if (headgearStyle === 'feathered_crest') {
        const bandPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (i / 16) * 360;
            const p = evalVinylHeadPoint(L.headH, az, 36, 0.010 * S);
            bandPts.push([p[0], headCenterY + p[1], p[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.014 * S, 20, 8, { closed: true, profile: 'strap', aspect: 1.5 });
        trunk.headPivot.add(markNamedPart(makeMesh('shaman_headband', bandGeo, matGold)));
        bandGeo.dispose();

        const browGemPt = evalVinylHeadPoint(L.headH, 0, 44, 0.014 * S);
        const browGemGeo = makeRoundedBox(0.032 * S, 0.042 * S, 0.016 * S, 0.007 * S, 2, 2.4);
        const browGem = makeMesh('shaman_brow_gem', browGemGeo, matGem, false);
        browGem.position.set(browGemPt[0], headCenterY + browGemPt[1], browGemPt[2]);
        browGem.rotation.x = -0.35;
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        const featherAngles = [-52, -26, 0, 26, 52];
        for (let i = 0; i < featherAngles.length; i++) {
            const az = featherAngles[i];
            const el = 62 - Math.abs(az) * 0.14;
            const p = evalVinylHeadPoint(L.headH, az, el, 0.006 * S);
            const fLen = (0.19 - Math.abs(az) * 0.0008) * S;
            const fGeo = makeFeatherGeo(fLen, 0.046 * S, 0.009 * S, { side: az >= 0 ? 'l' : 'r', droop: 0.025 * S });
            const fMesh = makeMesh(`crown_feather_${i + 1}`, fGeo, i % 2 === 0 ? matFeather : matBone);
            fMesh.position.set(p[0], headCenterY + p[1], p[2]);
            fMesh.rotation.set(-1.32, (az * Math.PI) / 180, -(az * Math.PI) / 360);
            trunk.headPivot.add(fMesh);
            fGeo.dispose();
        }
    } else if (headgearStyle === 'bone_mask') {
        const helmCfg = {
            style: 'combat_helm', expand: 1.07, crownExpand: 1.09, wallThick: 0.018 * S,
            faceOpenHalfWDeg: 52, faceTopElevDeg: 26, browPeak: 0.032 * S, browOverhang: 0.022 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('shaman_bone_helm', helmGeo, matBone));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const maskGemPt = evalVinylHeadPoint(L.headH, 0, 48, 0.036 * S);
        const maskGemGeo = makeRoundedBox(0.034 * S, 0.046 * S, 0.018 * S, 0.008 * S, 2, 2.4);
        const maskGem = makeMesh('bone_helm_gem', maskGemGeo, matGem, false);
        maskGem.position.set(maskGemPt[0], headCenterY + maskGemPt[1], maskGemPt[2]);
        maskGem.rotation.x = -0.36;
        trunk.headPivot.add(maskGem);
        maskGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const hBase = evalVinylHeadPoint(L.headH, sgn * 56, 48, 0.014 * S);
            const hornGeo = makeTaperedTube([
                [hBase[0], headCenterY + hBase[1], hBase[2]],
                [hBase[0] + sgn * 0.07 * S, headCenterY + hBase[1] + 0.06 * S, hBase[2] + 0.01 * S],
                [hBase[0] + sgn * 0.095 * S, headCenterY + hBase[1] + 0.145 * S, hBase[2] - 0.035 * S]
            ], [0.024 * S, 0.016 * S, 0.005 * S], 10, 8);
            trunk.headPivot.add(makeMesh(`shaman_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matGold));
            hornGeo.dispose();
        }
    } else {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', expand: 1.09, faceOpenHalfWDeg: 56, browPeak: 0.026 * S, tailLength: 0.14 * S
        });
        const hoodMesh = markNamedPart(makeMesh('shaman_deep_hood', hoodGeo, matCloth));
        hoodMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        for (const sgn of [-1, 1]) {
            const p = evalVinylHeadPoint(L.headH, sgn * 50, -28, 0.030 * S);
            const beadGeo = makeLatheProfile([[0, 0], [0.014 * S, 0.012 * S], [0.010 * S, 0.036 * S], [0, 0.044 * S]], 8);
            const bead = makeMesh(`hood_talisman_${sgn > 0 ? 'l' : 'r'}`, beadGeo, matBone, false);
            bead.position.set(p[0], headCenterY + p[1] - 0.03 * S, p[2]);
            trunk.headPivot.add(bead);
            beadGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matScales, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`shaman_bracer_${side}`, bracerGeo, matLeather));
        bracerGeo.dispose();

        const bangleGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.72, yEndFrac: 0.90, clearance: 0.018 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
        arm.lowerAttachFrame.add(makeMesh(`wrist_bangle_${side}`, bangleGeo, matGold, false));
        bangleGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matScales, {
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
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`shaman_pauldron_${side}`, pGeo, matBone);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                for (let k = -1; k <= 1; k++) {
                    const pfGeo = makeFeatherGeo(0.11 * S, 0.032 * S, 0.007 * S, { side, droop: 0.015 * S });
                    const pf = makeMesh(`pauldron_feather_${side}_${k + 2}`, pfGeo, k === 0 ? matFeather : matGold);
                    pf.position.set(sgn * (pW * 0.56), 0.028 * S, k * 0.030 * S);
                    pf.rotation.set(-0.6 + k * 0.18, sgn * 1.45, -sgn * 0.35);
                    pPivot.add(pf);
                    pfGeo.dispose();
                }
                if (side === 'l') {
                    const trophyGeo = makeRoundedBox(0.064 * S, 0.058 * S, 0.056 * S, 0.016 * S, 2, 2.4);
                    const trophy = makeMesh('pauldron_skull_trophy', trophyGeo, matBone);
                    trophy.position.set(sgn * (pW * 0.36), 0.058 * S, 0.010 * S);
                    trophy.rotation.y = 0.32;
                    pPivot.add(trophy);
                    trophyGeo.dispose();
                }
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matScales, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shinWrapGeo = makeConformedLimbCuff(leg, { yStartFrac: 0.12, yEndFrac: 0.58, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(makeMesh(`shin_wrap_${side}`, shinWrapGeo, matCloth));
        shinWrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matWood, hardware: matGold
        }, { leg, soleH: L.soleH, scale: S });
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.02 * S, -0.095 * S], {
        role: 'tail_base', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-20, 28], y: [-40, 40] }
    });
    const tailPts = [
        [0, 0, 0.03 * S],
        [0, -0.05 * S, -0.18 * S],
        [0, -0.10 * S, -0.40 * S],
        [0, -0.05 * S, -0.58 * S],
        [0, 0.03 * S, -L.tailLen]
    ];
    const tailRadii = [0.062 * S, 0.052 * S, 0.038 * S, 0.024 * S, 0.010 * S];
    const tailRig = makeSkinnedTube('lizard_tail', tailPts, tailRadii, matScales, {
        boneCount: 4, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 16, radialSeg: 10, normalHint: [0, 1, 0], aspect: 1.08
    });
    for (let i = 0; i < tailRig.bones.length; i++) {
        registerJoint(tailRig.bones[i], {
            role: 'tail_segment', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
            limitsDeg: { x: [-18, 18], y: [-28, 28] }
        });
        if (i < 3) {
            const ridgeGeo = makeLatheProfile([[0, 0], [0.012 * S, 0.010 * S], [0, (0.044 - i * 0.008) * S]], 6);
            const ridge = makeMesh(`tail_dorsal_spine_${i + 1}`, ridgeGeo, matBelly, false);
            ridge.position.set(0, (0.044 - i * 0.010) * S, -0.04 * S);
            ridge.rotation.x = -0.35;
            tailRig.bones[i].add(ridge);
            ridgeGeo.dispose();
        }
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.01 * S, 0.08 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    }
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.08 * S, 0.06 * S, 0.03 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.92, trunk.toUpperTorsoY(L.shoulderLocalY + 0.11 * S), 0], [0, 0, 0], {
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
            lowerArmLength: Number(L.lowerArmLen.toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}