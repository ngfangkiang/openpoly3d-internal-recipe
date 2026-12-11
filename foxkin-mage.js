// Asset: foxkin_mage | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi kitsune foxkin mage with articulated fox ears, lush skinned tail,
// layered shrine robes, diagonal potion bandolier, hip grimoire, and 3 headgear silhouettes.

export const meta = {
    id: 'foxkin_mage',
    name: 'Foxkin Mage',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'mage', 'foxkin', 'kitsune', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'kitsune_crimson', options: ['kitsune_crimson', 'moonlit_indigo', 'spirit_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'pointed_hat', options: ['pointed_hat', 'mage_hood', 'bare_ears'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Kitsune Crimson', values: { colorway: 'kitsune_crimson', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'pointed_hat', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Novice Foxkin', values: { colorway: 'spirit_jade', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'bare_ears', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Archmage', values: { colorway: 'kitsune_crimson', accentColor: '#FF9E2C', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'pointed_hat', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Mystic', values: { colorway: 'moonlit_indigo', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'mage_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Shrine Wanderer', values: { colorway: 'spirit_jade', accentColor: '#FF3B6B', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'mage_hood', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['kitsune_spirit_staff', 'arcane_spell_tome', 'fox_spirit_lantern', 'shrine_torii_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead,
        evalVinylHeadPoint, makeHoodShell, makeOffsetGroup, mountPivotAtLocal, makeBonePivot,
        makeCanvasDecal, mountSurfaceDecal, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, bindAutoSkinByAxis, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, snapToSurface, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['kitsune_crimson', 'moonlit_indigo', 'spirit_jade'], 'kitsune_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['pointed_hat', 'mage_hood', 'bare_ears'], 'pointed_hat');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        kitsune_crimson: {
            robe: '#C93B4B', lining: '#FFF6E5', leather: '#4E3224', fur: '#D96B27', furTip: '#FFF2DC',
            hair: '#3B2820', skin: '#F6CCB0', metal: '#D4A24C', gem: '#FF9E2C', blush: '#FF8A80'
        },
        moonlit_indigo: {
            robe: '#2C3E7A', lining: '#E6ECF7', leather: '#22293B', fur: '#C4CEDE', furTip: '#F4F8FF',
            hair: '#262A34', skin: '#F2C8B0', metal: '#B8C4D0', gem: '#00E5FF', blush: '#FF8A80'
        },
        spirit_jade: {
            robe: '#2E7D5E', lining: '#F4F0E0', leather: '#4A3728', fur: '#C95B34', furTip: '#FFF5E4',
            hair: '#352822', skin: '#F5CBB0', metal: '#D4A24C', gem: '#FF3B6B', blush: '#FF8A80'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.kitsune_crimson;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.33 * S * buildWidth,
        torsoD: 0.236 * S,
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
        soleH: 0.044 * S,
        tailLength: 0.62 * S,
        earLen: 0.21 * S,
        rScroll: 0.036 * S,
        scrollLen: 0.30 * S
    });

    const matSkin = makeMat('mat_fox_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_fox_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.0 });
    const matRobe = makeMat('mat_fox_robe', 'cloth_accent', { color: pal.robe, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLining = makeMat('mat_fox_lining', 'primary_surface', { color: pal.lining, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_fox_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matFur = makeMat('mat_fox_fur', 'primary_surface', { color: pal.fur, roughness: 0.78, metalness: 0.02, aoBottom: 0.76 });
    const matFurTip = makeMat('mat_fox_fur_tip', 'secondary_trim', { color: pal.furTip, roughness: 0.82, metalness: 0.02 });
    const matHair = makeMat('mat_fox_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matMetal = makeMat('mat_fox_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matGlass = makeMat('mat_fox_glass', 'glass_clear', { color: '#9BE4FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.55, depthWrite: false });
    const matGem = makeMat('mat_fox_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matGrimoireCrest = makeCanvasDecal('mat_fox_grimoire_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.05;
        ctx.strokeRect(w * 0.10, h * 0.10, w * 0.80, h * 0.80);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.48, w * 0.24, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.48, w * 0.11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.metal;
        ctx.beginPath();
        ctx.moveTo(w * 0.34, h * 0.26);
        ctx.lineTo(w * 0.42, h * 0.15);
        ctx.lineTo(w * 0.48, h * 0.26);
        ctx.moveTo(w * 0.66, h * 0.26);
        ctx.lineTo(w * 0.58, h * 0.15);
        ctx.lineTo(w * 0.52, h * 0.26);
        ctx.fill();
    }, { size: 256, roughness: 0.36, metalness: 0.35, alphaTest: 0.2 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.kitsune_crimson;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_fox_robe) matByName.mat_fox_robe.color.set(p.robe);
        if (matByName.mat_fox_lining) matByName.mat_fox_lining.color.set(p.lining);
        if (matByName.mat_fox_leather) matByName.mat_fox_leather.color.set(p.leather);
        if (matByName.mat_fox_fur) matByName.mat_fox_fur.color.set(p.fur);
        if (matByName.mat_fox_fur_tip) matByName.mat_fox_fur_tip.color.set(p.furTip);
        if (matByName.mat_fox_hair) matByName.mat_fox_hair.color.set(p.hair);
        if (matByName.mat_fox_metal) matByName.mat_fox_metal.color.set(p.metal);
        if (matByName.mat_fox_gem) {
            matByName.mat_fox_gem.color.set(g);
            setDayEmissive(matByName.mat_fox_gem, g, 0.28);
            setNightEmissive(matByName.mat_fox_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisWrap = makeMesh('pelvis_wrap', makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0), matLining);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLining));
    trunk.torsoPivot.add(torsoMesh);

    const tunicMesh = markNamedPart(makeMesh('char_tunic', makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 34, lapelFlare: 0.014 * S, hemFlare: 0.028 * S
    }), matRobe));
    trunk.torsoPivot.add(tunicMesh);

    const obiMesh = markNamedPart(makeMesh('char_obi', makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.16 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    }), matLeather));
    trunk.torsoPivot.add(obiMesh);

    const obiCordMesh = makeMesh('char_obi_cord', makeConformedGarmentShell(torsoSpec, 0.088 * S, 0.114 * S, {
        isTrimBand: true, clearance: 0.008 * S, thickness: 0.010 * S
    }), matMetal);
    trunk.torsoPivot.add(obiCordMesh);

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleFrame = makeMesh('char_belt_buckle', makeRoundedBox(0.062 * S, 0.056 * S, 0.022 * S, 0.009 * S, 2, 2.5), matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);

    const buckleGem = makeMesh('char_buckle_gem', makeLatheProfile([
        [0, -0.010 * S], [0.018 * S, -0.004 * S], [0.020 * S, 0.006 * S], [0, 0.016 * S]
    ], 12), matGem, false);
    buckleGem.rotation.x = Math.PI * 0.5;
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleGem);

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.36, L.torsoH * 0.90, 0.03 * S],
        [-L.torsoW * 0.42, 0.09 * S, 0.04 * S],
        { mode: 'cross_chest', inBackMountSpace: false, clearance: 0.022 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('bandolier_strap', bandolierGeo, matLeather)));

    const vialAnchors = [
        { y: L.torsoH * 0.68, ang: 0.36 },
        { y: L.torsoH * 0.50, ang: 0.06 }
    ];
    for (const [idx, va] of vialAnchors.entries()) {
        const vp = torsoSpec.evalOuterSurfaceAt(va.y, va.ang, 0.016 * S);
        const vialGroup = makeOffsetGroup(trunk.torsoPivot, `potion_vial_${idx + 1}_offset`, { rot: [0.10, va.ang, -0.42], pos: vp });
        const vialLiquid = makeMesh(`potion_liquid_${idx + 1}`, makeLatheProfile([
            [0, -0.020 * S], [0.013 * S, -0.016 * S], [0.014 * S, 0.006 * S], [0.007 * S, 0.014 * S], [0, 0.014 * S]
        ], 10), matGem, false);
        vialGroup.add(vialLiquid);
        const vialGlass = makeMesh(`potion_glass_${idx + 1}`, makeLatheProfile([
            [0, -0.023 * S], [0.016 * S, -0.018 * S], [0.017 * S, 0.008 * S], [0.009 * S, 0.018 * S], [0.011 * S, 0.022 * S], [0, 0.022 * S]
        ], 10), matGlass, false);
        vialGroup.add(vialGlass);
        const vialCap = makeMesh(`potion_cap_${idx + 1}`, makeLatheProfile([
            [0, 0.018 * S], [0.010 * S, 0.018 * S], [0.011 * S, 0.030 * S], [0, 0.030 * S]
        ], 8), matMetal);
        vialGroup.add(vialCap);
    }

    const grimGroup = makeOffsetGroup(trunk.hipsPivot, 'hip_grimoire_offset', {
        rot: [0.08, 0.24, -0.18],
        pos: [hipSlice.rx + 0.044 * S, 0.02 * S, 0.055 * S]
    });
    const grimCover = markNamedPart(makeMesh('hip_grimoire_cover', makeRoundedBox(0.038 * S, 0.145 * S, 0.115 * S, 0.007 * S, 2, 2.3), matRobe));
    grimGroup.add(grimCover);
    const grimPages = makeMesh('hip_grimoire_pages', makeRoundedBox(0.026 * S, 0.132 * S, 0.102 * S, 0.004 * S, 1, 2.2), matLining);
    grimPages.position.set(0.003 * S, 0, 0.004 * S);
    grimGroup.add(grimPages);
    const grimClasp = makeMesh('hip_grimoire_clasp', makeRoundedBox(0.044 * S, 0.026 * S, 0.022 * S, 0.004 * S, 2, 2.4), matMetal);
    grimClasp.position.set(0, 0, 0.054 * S);
    grimGroup.add(grimClasp);
    mountSurfaceDecal('hip_grimoire_decal', grimCover, matGrimoireCrest, [0.095 * S, 0.115 * S], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: grimGroup
    });

    const scrollGroup = makeOffsetGroup(trunk.upperTorsoHost, 'back_scroll_offset', {
        rot: [0.06, 0, 0.44],
        pos: [0.01 * S, trunk.toUpperTorsoY(L.torsoH * 0.56), -(L.torsoD * 0.5 + 0.048 * S)]
    });
    const scrollBody = markNamedPart(makeMesh('back_scroll_body', makeLatheProfile([
        [0, -L.scrollLen * 0.5], [L.rScroll, -L.scrollLen * 0.5], [L.rScroll, L.scrollLen * 0.5], [0, L.scrollLen * 0.5]
    ], 14), matLining));
    scrollBody.rotation.z = Math.PI * 0.5;
    scrollGroup.add(scrollBody);
    for (const [idx, sgn] of [-1, 1].entries()) {
        const cap = makeMesh(`back_scroll_cap_${idx === 0 ? 'r' : 'l'}`, makeLatheProfile([
            [0, -0.028 * S], [L.rScroll * 1.16, -0.024 * S], [L.rScroll * 1.16, 0.016 * S],
            [L.rScroll * 0.55, 0.028 * S], [0, 0.032 * S]
        ], 12), matMetal);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.scrollLen * 0.5 + 0.006 * S), 0, 0);
        scrollGroup.add(cap);
    }
    const scrollBand = makeMesh('back_scroll_band', makeLatheProfile([
        [0, -0.024 * S], [L.rScroll * 1.12, -0.024 * S], [L.rScroll * 1.12, 0.024 * S], [0, 0.024 * S]
    ], 12), matRobe);
    scrollBand.rotation.z = Math.PI * 0.5;
    scrollGroup.add(scrollBand);
    const scrollSeal = makeMesh('back_scroll_seal', makeRoundedBox(0.034 * S, 0.034 * S, 0.018 * S, 0.008 * S, 2, 2.4), matGem, false);
    scrollSeal.position.set(0, 0, -(L.rScroll + 0.006 * S));
    scrollGroup.add(scrollSeal);

    const tabardPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.055 * S, hipSlice.rz + 0.020 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-28, 36], z: [-14, 14] }
    });
    const tabardGeo = makeSubdividedSheet(0.15 * S, 0.34 * S, 0.012 * S, {
        segX: 5, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.18,
        curveZ: 0.032 * S, wrapCurvX: 1.1, centered: false
    });
    const tabardRig = bindAutoSkinByAxis('front_tabard', tabardGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: tabardPivot
    });
    for (const [idx, b] of tabardRig.bones.entries()) {
        registerJoint(b, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20 - idx * 8, 24 + idx * 10], z: [-10, 10] }
        });
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.035 * S, -(hipSlice.rz + 0.005 * S)], {
        role: 'tail_chain', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 34], y: [-42, 42], z: [-24, 24] }
    });
    const tailPts = [
        [0, 0, 0.02 * S],
        [0, -0.06 * S, -0.15 * S],
        [0.02 * S, -0.01 * S, -0.34 * S],
        [0.04 * S, 0.16 * S, -0.47 * S],
        [0.03 * S, 0.34 * S, -0.49 * S]
    ];
    const tailRadii = [0.046 * S, 0.088 * S, 0.118 * S, 0.098 * S, 0.042 * S];
    const tailRig = makeSkinnedTube('fox_tail', tailPts, tailRadii, matFur, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 18, radialSeg: 12
    });
    markNamedPart(tailRig.mesh);
    for (const [idx, b] of tailRig.bones.entries()) {
        registerJoint(b, {
            role: 'tail_chain', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-18 - idx * 6, 22 + idx * 6], y: [-24 - idx * 8, 24 + idx * 8], z: [-18, 18] }
        });
    }
    const tailTipPlume = makeMesh('fox_tail_tip', makeLatheProfile([
        [0, -0.02 * S], [0.046 * S, 0.01 * S], [0.064 * S, 0.055 * S], [0.036 * S, 0.11 * S], [0, 0.14 * S]
    ], 12), matFurTip);
    tailTipPlume.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailTipPlume.rotation.x = -0.35;
    tailRig.tipBone.add(tailTipPlume);

    const tailKnot = makeMesh('tail_bow_knot', makeRoundedBox(0.052 * S, 0.044 * S, 0.034 * S, 0.012 * S, 2, 2.4), matRobe);
    tailKnot.position.set(0, 0.028 * S, -0.032 * S);
    tailPivot.add(tailKnot);
    for (const sgn of [-1, 1]) {
        const bowWing = makeMesh(`tail_bow_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.072 * S, 0.052 * S, 0.022 * S, 0.012 * S, 2, 2.4, 0.85), matRobe);
        bowWing.position.set(sgn * 0.054 * S, 0.032 * S, -0.036 * S);
        bowWing.rotation.set(0.15, -sgn * 0.34, sgn * 0.22);
        tailPivot.add(bowWing);
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarMesh = makeMesh('char_collar', makeLatheProfile([
        [0, 0], [0.064 * S, 0], [0.088 * S, 0.012 * S], [0.094 * S, 0.042 * S],
        [0.074 * S, 0.052 * S], [0.060 * S, 0.042 * S], [0, 0.036 * S]
    ], 16), matLining);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.016 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'star',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
        const blushPad = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.038 * S, 0.016 * S, 0.010 * S, 0.005 * S, 1, 2.2), matBlush, false);
        snapToSurface(blushPad, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'cat_omega'
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle === 'bare_ears',
        underHelmet: headgearStyle !== 'bare_ears'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 56, 44, -0.014 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earAnchor[0], earAnchor[1] + L.headH * 0.46, earAnchor[2]], {
            role: 'ear_emote', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'z'],
            limitsDeg: { x: [-22, 26], z: side === 'l' ? [-26, 18] : [-18, 26] }
        });
        const earOff = makeOffsetGroup(earPivot, `ear_${side}_offset`, { rot: [0.10, sgn * 0.16, -sgn * 0.36] });
        const earOuter = markNamedPart(makeMesh(`fox_ear_${side}`, makeTaperedTube([
            [0, -0.015 * S, 0], [0, L.earLen * 0.45, 0.008 * S], [0, L.earLen * 0.85, 0.004 * S], [0, L.earLen, -0.006 * S]
        ], [0.052 * S, 0.044 * S, 0.022 * S, 0.006 * S], 10, 10, { profile: 'd_trim', aspect: 0.72, normalHint: [0, 0, 1] }), matFur));
        earOff.add(earOuter);

        const earInner = makeMesh(`fox_ear_inner_${side}`, makeTaperedTube([
            [0, 0.015 * S, 0.018 * S], [0, L.earLen * 0.50, 0.024 * S], [0, L.earLen * 0.78, 0.014 * S]
        ], [0.032 * S, 0.024 * S, 0.008 * S], 8, 8, { profile: 'd_trim', aspect: 0.55, normalHint: [0, 0, 1] }), matFurTip);
        earOff.add(earInner);

        const earTip = makeMesh(`fox_ear_tip_${side}`, makeLatheProfile([
            [0, 0], [0.020 * S, 0], [0.012 * S, 0.036 * S], [0, 0.052 * S]
        ], 8), matHair);
        earTip.position.set(0, L.earLen * 0.78, 0.002 * S);
        earOff.add(earTip);

        if (side === 'l') {
            const earRing = makeMesh('ear_ring_l', new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 14), matMetal);
            earRing.position.set(0.034 * S, L.earLen * 0.36, 0.010 * S);
            earRing.rotation.y = Math.PI * 0.35;
            earOff.add(earRing);
            const earCharm = makeMesh('ear_charm_l', makeRoundedBox(0.016 * S, 0.026 * S, 0.012 * S, 0.004 * S, 1, 2.2), matGem, false);
            earCharm.position.set(0.044 * S, L.earLen * 0.23, 0.012 * S);
            earOff.add(earCharm);
        }
    }

    if (headgearStyle === 'pointed_hat') {
        const hatGroup = makeOffsetGroup(trunk.headPivot, 'mage_hat_offset', {
            rot: [-0.12, 0.08, -0.14],
            pos: [0.014 * S, L.headH * 0.85, -0.024 * S]
        });
        const hatBrim = markNamedPart(makeMesh('mage_hat_brim', makeLatheProfile([
            [0, -0.016 * S], [0.16 * S, -0.018 * S], [0.27 * S, -0.028 * S], [0.33 * S, -0.014 * S],
            [0.335 * S, 0.004 * S], [0.25 * S, 0.012 * S], [0.15 * S, 0.024 * S], [0, 0.026 * S]
        ], 24), matRobe));
        hatGroup.add(hatBrim);

        const hatBand = makeMesh('mage_hat_band', makeLatheProfile([
            [0, 0.014 * S], [0.156 * S, 0.014 * S], [0.148 * S, 0.068 * S], [0, 0.068 * S]
        ], 20), matLeather);
        hatGroup.add(hatBand);

        const hatCrown = markNamedPart(makeMesh('mage_hat_crown', makeTaperedTube([
            [0, 0.02 * S, 0], [0.01 * S, 0.14 * S, -0.01 * S], [0.03 * S, 0.27 * S, -0.05 * S],
            [0.07 * S, 0.36 * S, -0.13 * S], [0.10 * S, 0.33 * S, -0.22 * S]
        ], [0.145 * S, 0.112 * S, 0.066 * S, 0.028 * S, 0.008 * S], 14, 14), matRobe));
        hatGroup.add(hatCrown);

        const hatClasp = makeMesh('mage_hat_clasp', makeRoundedBox(0.058 * S, 0.052 * S, 0.020 * S, 0.008 * S, 2, 2.4), matMetal);
        hatClasp.position.set(0, 0.044 * S, 0.146 * S);
        hatGroup.add(hatClasp);

        const hatGem = makeMesh('mage_hat_gem', makeRoundedBox(0.032 * S, 0.032 * S, 0.018 * S, 0.008 * S, 2, 2.4), matGem, false);
        hatGem.position.set(0, 0.044 * S, 0.156 * S);
        hatGroup.add(hatGem);

        const hatBell = makeMesh('mage_hat_bell', makeLatheProfile([
            [0, -0.034 * S], [0.018 * S, -0.026 * S], [0.016 * S, -0.006 * S], [0.006 * S, 0.006 * S], [0, 0.006 * S]
        ], 10), matMetal);
        hatBell.position.set(0.10 * S, 0.31 * S, -0.22 * S);
        hatGroup.add(hatBell);
    } else if (headgearStyle === 'mage_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 56, expand: 0.034 * S, wallThick: 0.018 * S, browPeak: 0.024 * S
        });
        const hoodMesh = markNamedPart(makeMesh('mage_hood_shell', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);

        const hoodBroochPos = evalVinylHeadPoint(L.headH, 0, 56, 0.056 * S);
        const hoodBrooch = makeMesh('mage_hood_brooch', makeRoundedBox(0.046 * S, 0.046 * S, 0.018 * S, 0.008 * S, 2, 2.4), matMetal);
        hoodBrooch.position.set(hoodBroochPos[0], hoodBroochPos[1] + L.headH * 0.46, hoodBroochPos[2]);
        hoodBrooch.rotation.x = -0.35;
        trunk.headPivot.add(hoodBrooch);

        const hoodGem = makeMesh('mage_hood_gem', makeRoundedBox(0.024 * S, 0.024 * S, 0.016 * S, 0.006 * S, 1, 2.2), matGem, false);
        hoodGem.position.set(hoodBroochPos[0], hoodBroochPos[1] + L.headH * 0.46, hoodBroochPos[2] + 0.008 * S);
        hoodGem.rotation.x = -0.35;
        trunk.headPivot.add(hoodGem);
    } else {
        const pinPos = evalVinylHeadPoint(L.headH, -36, 56, 0.018 * S);
        const pinGroup = makeOffsetGroup(trunk.headPivot, 'hairpin_offset', {
            rot: [-0.28, -0.45, 0.34],
            pos: [pinPos[0], pinPos[1] + L.headH * 0.46, pinPos[2]]
        });
        const pinBar = makeMesh('hairpin_bar', makeRoundedBox(0.11 * S, 0.018 * S, 0.016 * S, 0.005 * S, 2, 2.3), matMetal);
        pinGroup.add(pinBar);
        const pinCrescent = makeMesh('hairpin_crescent', new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 14, Math.PI * 1.35), matMetal);
        pinCrescent.position.set(0, 0.018 * S, 0.006 * S);
        pinGroup.add(pinCrescent);
        const pinGem = makeMesh('hairpin_gem', makeRoundedBox(0.022 * S, 0.022 * S, 0.016 * S, 0.006 * S, 1, 2.2), matGem, false);
        pinGem.position.set(0, 0.010 * S, 0.010 * S);
        pinGroup.add(pinGem);
        const pinRibbon = makeMesh('hairpin_ribbon', makeRoundedBox(0.020 * S, 0.088 * S, 0.008 * S, 0.003 * S, 1, 2.2), matRobe);
        pinRibbon.position.set(-0.028 * S, -0.044 * S, -0.004 * S);
        pinRibbon.rotation.z = -0.18;
        pinGroup.add(pinRibbon);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matLining, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 21, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveCuff = markNamedPart(makeMesh(`mage_sleeve_${side}`, makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.05, yEndFrac: 0.92, clearance: 0.016 * S, flareTop: 0.008 * S, flareBot: 0.030 * S
        }), matRobe));
        arm.lowerAttachFrame.add(sleeveCuff);

        const sleeveTrim = makeMesh(`sleeve_trim_${side}`, makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.78, yEndFrac: 0.96, clearance: 0.024 * S, flareTop: 0.022 * S, flareBot: 0.032 * S
        }), matMetal);
        arm.lowerAttachFrame.add(sleeveTrim);

        const shoulderTrim = makeMesh(`shoulder_trim_${side}`, makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.04, yEndFrac: 0.42, clearance: 0.015 * S, flareTop: 0.010 * S, flareBot: 0.012 * S
        }), matRobe);
        arm.upperAttachFrame.add(shoulderTrim);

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
                role: 'pauldron_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matRobe));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);

            const pRim = makeMesh(`pauldron_rim_${side}`, makeRoundedBox(pW * 0.78, 0.020 * S, 0.11 * S, 0.006 * S, 2, 2.4), matMetal);
            pRim.position.set(sgn * (pW * 0.36), 0.036 * S, 0);
            pRim.rotation.z = -sgn * 0.40;
            pPivot.add(pRim);

            if (pauldronsTier >= 3) {
                const pFin = makeMesh(`pauldron_fin_${side}`, makeRoundedBox(0.024 * S, 0.075 * S, 0.095 * S, 0.006 * S, 2, 2.4, 0.72), matMetal);
                pFin.position.set(sgn * (pW * 0.52), 0.068 * S, 0);
                pFin.rotation.z = -sgn * 0.52;
                pPivot.add(pFin);

                const pStud = makeMesh(`pauldron_gem_${side}`, makeRoundedBox(0.024 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.2), matGem, false);
                pStud.position.set(sgn * (pW * 0.42), 0.044 * S, 0.046 * S);
                pPivot.add(pStud);
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLining, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.055 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shinWrap = makeMesh(`shin_wrap_${side}`, makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.56, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.004 * S
        }), matRobe);
        leg.lowerAttachFrame.add(shinWrap);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.52)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [hipSlice.rx + 0.044 * S, 0.02 * S, 0.055 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-(L.shoulderHalfW + 0.02 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), 0.01 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addCollider({
        name: 'col_char_head', type: 'sphere', parentNode: trunk.headPivot,
        center: [0, L.headH * 0.46, 0], radius: L.headH * 0.54, layer: 'character'
    });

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
            tailLength: Number(L.tailLength.toFixed(4))
        }
    });
}