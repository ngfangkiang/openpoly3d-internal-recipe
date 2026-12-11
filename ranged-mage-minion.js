// Asset: ranged_mage_minion | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi MOBA ranged mage minion with deep hood/pointed hat variants, layered robes, asymmetric grimoire & mana vial, skinned robe hem, and rotating arcane rune halo.

export const meta = {
    id: 'ranged_mage_minion',
    name: 'Ranged Mage Minion',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'ranged_caster'],
    sceneTags: ['character', 'mage', 'minion', 'ranged', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'azure_order', options: ['azure_order', 'crimson_chaos', 'amethyst_void'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'deep_hood', options: ['deep_hood', 'pointed_hat', 'hood_open'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 0.95, min: 0.80, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Azure Caster',
            values: { colorway: 'azure_order', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'deep_hood', nightMode: false, scale: 0.95 }
        },
        compact_min: {
            label: 'Novice Imp',
            values: { colorway: 'azure_order', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'hood_open', nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Arch-Minion',
            values: { colorway: 'crimson_chaos', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'pointed_hat', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Void Surge',
            values: { colorway: 'amethyst_void', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 3, headgearStyle: 'deep_hood', nightMode: true, scale: 0.95 }
        },
        alt_silhouette: {
            label: 'Crimson Hat',
            values: { colorway: 'crimson_chaos', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'pointed_hat', nightMode: false, scale: 1.00 }
        }
    },
    relatedAssets: ['arcane_minion_staff', 'spellcaster_grimoire', 'arcane_mana_orb_projectile', 'mana_crystal_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeSubdividedSheet, makeVinylHead, makeHoodShell,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle, evalVinylHeadPoint,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['azure_order', 'crimson_chaos', 'amethyst_void'], 'azure_order');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['deep_hood', 'pointed_hat', 'hood_open'], 'deep_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.15, 0.95);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        azure_order: {
            robe: '#2F6FD6', robeDark: '#1E3A6E', sash: '#F5E8CE', leather: '#5A3A22',
            brass: '#D4A24C', skin: '#F4C6A8', hair: '#2D3548', gem: '#00E5FF', pages: '#FFF6E5'
        },
        crimson_chaos: {
            robe: '#C93B4B', robeDark: '#5C1E2B', sash: '#F2DEC0', leather: '#4B2E1E',
            brass: '#E2B44F', skin: '#F2C1A0', hair: '#3B2820', gem: '#FF9E2C', pages: '#FFF4DC'
        },
        amethyst_void: {
            robe: '#5E3B9E', robeDark: '#2B1D4A', sash: '#D9CCF2', leather: '#332842',
            brass: '#C9B2E6', skin: '#E5D6EC', hair: '#232736', gem: '#FF3B6B', pages: '#F0E8FA'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.azure_order;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.43 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.66 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.44 * S,
        shoulderLocalY: 0.36 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.215 * S,
        lowerArmLen: 0.205 * S,
        hipSpreadX: 0.092 * S * buildWidth,
        upperLegLen: 0.31 * S,
        lowerLegLen: 0.31 * S,
        soleH: 0.044 * S,
        rHaloOuter: 0.21 * S,
        rHaloInner: 0.135 * S
    });

    const matSkin = makeMat('mat_mage_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_mage_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matRobe = makeMat('mat_mage_robe', 'primary_surface', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matRobeDark = makeMat('mat_mage_robe_dark', 'cloth_accent', { color: pal.robeDark, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matSash = makeMat('mat_mage_sash', 'cloth_accent', { color: pal.sash, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_mage_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_mage_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_mage_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matPages = makeMat('mat_mage_pages', 'secondary_trim', { color: pal.pages, roughness: 0.88, metalness: 0.0 });
    const matGlass = makeMat('mat_mage_glass', 'glass_clear', { color: '#C8F0FF', roughness: 0.10, metalness: 0.08, transparent: true, opacity: 0.42, depthWrite: false });
    const matGem = makeMat('mat_mage_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matRobeHem = makeMat('mat_mage_robe_hem', 'primary_surface', {
        color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });

    const decalChestRune = makeCanvasDecal('decal_mage_rune', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = pal.robeDark;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) / 2;
            const px = cx + Math.cos(a) * rad * 0.68;
            const py = cy + Math.sin(a) * rad * 0.68;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.22, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.30, metalness: 0.25,
        emissive: gemHex, emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.azure_order;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_mage_robe) matByName.mat_mage_robe.color.set(p.robe);
        if (matByName.mat_mage_robe_hem) matByName.mat_mage_robe_hem.color.set(p.robe);
        if (matByName.mat_mage_robe_dark) matByName.mat_mage_robe_dark.color.set(p.robeDark);
        if (matByName.mat_mage_sash) matByName.mat_mage_sash.color.set(p.sash);
        if (matByName.mat_mage_leather) matByName.mat_mage_leather.color.set(p.leather);
        if (matByName.mat_mage_brass) matByName.mat_mage_brass.color.set(p.brass);
        if (matByName.mat_mage_skin) matByName.mat_mage_skin.color.set(p.skin);
        if (matByName.mat_mage_hair) matByName.mat_mage_hair.color.set(p.hair);
        if (matByName.mat_mage_gem) {
            matByName.mat_mage_gem.color.set(g);
            setDayEmissive(matByName.mat_mage_gem, g, 0.28);
            setNightEmissive(matByName.mat_mage_gem, g, 1.45);
        }
        if (matByName.decal_mage_rune) {
            setDayEmissive(matByName.decal_mage_rune, g, 0.18);
            setNightEmissive(matByName.decal_mage_rune, g, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.066 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matRobeDark);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('mage_under_tunic', torsoSpec.makeTorsoGeo(), matRobeDark));
    trunk.torsoPivot.add(torsoMesh);

    const outerRobeGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.95, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 26, lapelFlare: 0.015 * S, hemFlare: 0.028 * S
    });
    const outerRobe = markNamedPart(makeMesh('mage_outer_robe', outerRobeGeo, matRobe));
    trunk.torsoPivot.add(outerRobe);
    outerRobeGeo.dispose();

    const mantleGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.64, L.torsoH * 0.96, {
        isArmorPlate: true, clearance: 0.010 * S, thickness: 0.014 * S, hemFlare: 0.014 * S
    });
    const mantleMesh = markNamedPart(makeMesh('mage_shoulder_mantle', mantleGeo, matRobeDark));
    mantleMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(mantleMesh);
    mantleGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.016 * S });
    const beltMesh = markNamedPart(makeMesh('mage_waist_sash', beltGeo, matSash));
    trunk.torsoPivot.add(beltMesh);
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.058 * S, 0.024 * S, 0.010 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('mage_belt_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const beltGemGeo = makeLatheProfile([[0, -0.014 * S], [0.016 * S, 0], [0, 0.014 * S]], 8);
    const beltGem = makeMesh('mage_belt_gem', beltGemGeo, matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.013 * S);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    const chestMedPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, 0, 0.005 * S);
    const medFrameGeo = makeLatheProfile([
        [0, -0.009 * S], [0.048 * S, -0.009 * S], [0.052 * S, 0], [0.046 * S, 0.010 * S], [0, 0.010 * S]
    ], lodSeg(16, 10));
    const medFrame = makeMesh('chest_medallion_frame', medFrameGeo, matBrass);
    medFrame.rotation.x = Math.PI * 0.5;
    medFrame.position.set(chestMedPos[0], trunk.toUpperTorsoY(chestMedPos[1]), chestMedPos[2]);
    trunk.upperTorsoHost.add(medFrame);
    medFrameGeo.dispose();

    mountSurfaceDecal('chest_rune_decal', medFrame, decalChestRune, [0.082 * S, 0.082 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.84, sgn * 0.42, 0.004 * S);
        const claspGeo = makeRoundedBox(0.026 * S, 0.022 * S, 0.018 * S, 0.005 * S, 2, 2.4);
        const claspMesh = makeMesh(`mantle_clasp_${side}`, claspGeo, matBrass);
        claspMesh.position.set(claspPos[0], trunk.toUpperTorsoY(claspPos[1]), claspPos[2]);
        trunk.upperTorsoHost.add(claspMesh);
        claspGeo.dispose();
    }

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.58, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.25, 0.006 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.008 * S, strapWidth: 0.032 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    const strapMesh = makeMesh('mage_bandolier_strap', strapGeo, matLeather);
    trunk.torsoPivot.add(strapMesh);
    strapGeo.dispose();

    const tabardGeo = makeSubdividedSheet(0.125 * S, 0.26 * S, 0.012 * S, {
        segX: 4, segY: 6, topWidthRatio: 0.90, bottomWidthRatio: 1.15, curveZ: 0.032 * S, wrapCurvX: 0.6, centered: false
    });
    const tabardMesh = makeMesh('mage_front_tabard', tabardGeo, matSash);
    tabardMesh.position.set(0, 0.04 * S, pelvisD * 0.5 + 0.022 * S);
    trunk.hipsPivot.add(tabardMesh);
    tabardGeo.dispose();

    const tabardTrimGeo = makeRoundedBox(0.132 * S, 0.020 * S, 0.018 * S, 0.004 * S, 2, 2.3);
    const tabardTrim = makeMesh('mage_tabard_trim', tabardTrimGeo, matBrass);
    tabardTrim.position.set(0, -0.205 * S, pelvisD * 0.5 + 0.052 * S);
    trunk.hipsPivot.add(tabardTrim);
    tabardTrimGeo.dispose();

    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.018 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 36], y: [-18, 18], z: [-18, 18] }
    });
    const robeHemGeo = makeSubdividedSheet(0.28 * S * buildWidth, 0.36 * S, 0.012 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.86, bottomWidthRatio: 1.24, curveZ: -0.055 * S, wrapCurvX: 1.2, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const robeHemRig = bindAutoSkinByAxis('mage_robe_hem', robeHemGeo, matRobeHem, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot, shadow: true
    });
    robeHemRig.mesh.receiveShadow = false;
    robeHemGeo.dispose();

    const tomeHost = makeGroup('hip_grimoire_assembly');
    tomeHost.position.set(pelvisW * 0.5 + 0.028 * S, -0.02 * S, 0.018 * S);
    tomeHost.rotation.set(0.08, 0.14, 0.16);
    trunk.hipsPivot.add(tomeHost);

    const tomeCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.145 * S, 0.115 * S, 0.008 * S, 2, 2.4), 0.10);
    const tomeCover = markNamedPart(makeMesh('hip_grimoire_cover', tomeCoverGeo, matLeather));
    tomeHost.add(tomeCover);
    tomeCoverGeo.dispose();

    const tomePagesGeo = makeRoundedBox(0.032 * S, 0.130 * S, 0.102 * S, 0.004 * S, 2, 2.2);
    const tomePages = makeMesh('hip_grimoire_pages', tomePagesGeo, matPages);
    tomePages.position.set(0.006 * S, 0, 0.008 * S);
    tomeHost.add(tomePages);
    tomePagesGeo.dispose();

    const tomeClaspGeo = makeRoundedBox(0.052 * S, 0.026 * S, 0.024 * S, 0.004 * S, 2, 2.4);
    const tomeClasp = makeMesh('hip_grimoire_clasp', tomeClaspGeo, matBrass);
    tomeClasp.position.set(0.004 * S, 0, 0.056 * S);
    tomeHost.add(tomeClasp);
    tomeClaspGeo.dispose();

    const tomeGemGeo = makeLatheProfile([[0, -0.012 * S], [0.014 * S, 0], [0, 0.012 * S]], 8);
    const tomeGem = makeMesh('hip_grimoire_gem', tomeGemGeo, matGem, false);
    tomeGem.rotation.z = Math.PI * 0.5;
    tomeGem.position.set(0.024 * S, 0.01 * S, 0);
    tomeHost.add(tomeGem);
    tomeGemGeo.dispose();

    const vialHost = makeGroup('hip_mana_vial_assembly');
    vialHost.position.set(-(pelvisW * 0.5 + 0.022 * S), -0.01 * S, 0.028 * S);
    vialHost.rotation.set(0.06, -0.10, -0.14);
    trunk.hipsPivot.add(vialHost);

    const vialLiquidGeo = makeLatheProfile([
        [0, -0.036 * S], [0.024 * S, -0.028 * S], [0.028 * S, -0.005 * S], [0.018 * S, 0.014 * S], [0, 0.014 * S]
    ], lodSeg(12, 8));
    vialHost.add(makeMesh('hip_mana_vial_liquid', vialLiquidGeo, matGem, false));
    vialLiquidGeo.dispose();

    const vialGlassGeo = makeLatheProfile([
        [0, -0.042 * S], [0.029 * S, -0.032 * S], [0.034 * S, -0.004 * S], [0.016 * S, 0.024 * S], [0.018 * S, 0.038 * S], [0, 0.038 * S]
    ], lodSeg(12, 8));
    vialHost.add(makeMesh('hip_mana_vial_glass', vialGlassGeo, matGlass, false));
    vialGlassGeo.dispose();

    const vialCapGeo = makeLatheProfile([
        [0, 0.034 * S], [0.017 * S, 0.034 * S], [0.020 * S, 0.052 * S], [0, 0.052 * S]
    ], 10);
    vialHost.add(makeMesh('hip_mana_vial_cap', vialCapGeo, matBrass));
    vialCapGeo.dispose();

    const scrollPack = makeGroup('back_scroll_pack');
    scrollPack.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.56), -(L.torsoD * 0.5 + 0.048 * S));
    scrollPack.rotation.z = 0.24;
    trunk.upperTorsoHost.add(scrollPack);

    const scrollTubeGeo = makeLatheProfile([
        [0, -0.125 * S], [0.036 * S, -0.125 * S], [0.036 * S, 0.125 * S], [0, 0.125 * S]
    ], lodSeg(14, 10));
    const scrollTube = markNamedPart(makeMesh('back_scroll_tube', scrollTubeGeo, matLeather));
    scrollTube.rotation.z = Math.PI * 0.5;
    scrollPack.add(scrollTube);
    scrollTubeGeo.dispose();

    for (const sgn of [-1, 1]) {
        const capGeo = makeLatheProfile([
            [0, -0.016 * S], [0.042 * S, -0.016 * S], [0.042 * S, 0.016 * S], [0, 0.016 * S]
        ], lodSeg(12, 8));
        const capMesh = makeMesh(`back_scroll_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBrass);
        capMesh.rotation.z = Math.PI * 0.5;
        capMesh.position.set(sgn * 0.118 * S, 0, 0);
        scrollPack.add(capMesh);
        capGeo.dispose();
    }

    if (pauldronsTier >= 2) {
        const haloPivot = mountPivotAtLocal('halo_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.88), -(L.torsoD * 0.5 + 0.088 * S)], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0.012 * S, bobHz: 0.7 }
        });
        const haloOuterPts = [];
        const haloSegs = lodSeg(24, 16);
        for (let i = 0; i <= haloSegs; i++) {
            const a = (i / haloSegs) * Math.PI * 2;
            haloOuterPts.push([Math.cos(a) * L.rHaloOuter, Math.sin(a) * L.rHaloOuter, 0]);
        }
        const haloOuterGeo = makeTaperedTube(haloOuterPts, 0.011 * S, haloSegs, 8, { closed: true, profile: 'd_trim' });
        const haloOuter = markNamedPart(makeMesh('arcane_halo_outer', haloOuterGeo, matBrass, false));
        haloOuter.userData.allowFloat = true;
        haloPivot.add(haloOuter);
        haloOuterGeo.dispose();

        const gemCount = pauldronsTier >= 3 ? 6 : 4;
        for (let i = 0; i < gemCount; i++) {
            const a = (i / gemCount) * Math.PI * 2 + Math.PI * 0.25;
            const gGeo = makeLatheProfile([[0, -0.018 * S], [0.012 * S, 0], [0, 0.018 * S]], 6);
            const gMesh = makeMesh(`arcane_halo_gem_${i + 1}`, gGeo, matGem, false);
            gMesh.position.set(Math.cos(a) * (L.rHaloOuter + 0.018 * S), Math.sin(a) * (L.rHaloOuter + 0.018 * S), 0);
            gMesh.rotation.z = a - Math.PI * 0.5;
            gMesh.userData.allowFloat = true;
            haloPivot.add(gMesh);
            gGeo.dispose();
        }

        if (pauldronsTier >= 3) {
            const haloInnerPts = [];
            for (let i = 0; i <= haloSegs; i++) {
                const a = (i / haloSegs) * Math.PI * 2;
                haloInnerPts.push([Math.cos(a) * L.rHaloInner, Math.sin(a) * L.rHaloInner, 0]);
            }
            const haloInnerGeo = makeTaperedTube(haloInnerPts, 0.008 * S, haloSegs, 6, { closed: true });
            const haloInner = makeMesh('arcane_halo_inner', haloInnerGeo, matGem, false);
            haloInner.userData.allowFloat = true;
            haloPivot.add(haloInner);
            haloInnerGeo.dispose();
        }
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.062 * S, 0.11 * S, 10), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.012 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.066 * S, -0.022 * S], [0.088 * S, -0.018 * S], [0.096 * S, 0.016 * S], [0.072 * S, 0.024 * S], [0.064 * S, 0.006 * S]
    ], lodSeg(16, 10));
    const collarMesh = makeMesh('robe_neck_collar', collarGeo, matSash);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.006 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('mage_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: roleProfile.pupilShape,
            highlightStyle: 'star', showLash: true, showEyelid: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeLatheProfile([[0, -0.004 * S], [0.016 * S, 0], [0, 0.004 * S]], 8, [1.3, 0.8, 1.0]);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    if (headgearStyle === 'deep_hood') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, { underHelmet: true, hasAhoge: false });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', expand: 1.15, crownExpand: 1.22, faceOpenHalfWDeg: 52,
            faceTopElevDeg: 34, faceBotElevDeg: -38, browPeak: 0.042 * S, browOverhang: 0.048 * S,
            tailLength: 0.22 * S, tailDroop: 0.09 * S, neckDrapeDrop: 0.07 * S, shoulderFlare: 0.05 * S
        });
        const hoodMesh = markNamedPart(makeMesh('mage_deep_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 42, 0.055 * S);
        const hoodGemGeo = makeLatheProfile([[0, -0.020 * S], [0.014 * S, 0], [0, 0.020 * S]], 6);
        const hoodGem = makeMesh('hood_brow_gem', hoodGemGeo, matGem, false);
        hoodGem.position.set(browPt[0], L.headH * 0.46 + browPt[1] + 0.015 * S, browPt[2] + 0.018 * S);
        trunk.headPivot.add(hoodGem);
        hoodGemGeo.dispose();
    } else if (headgearStyle === 'pointed_hat') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, { underHelmet: true, hasAhoge: false });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const hatGroup = makeGroup('mage_pointed_hat_group');
        hatGroup.position.set(0, L.headH * 0.84, -0.01 * S);
        hatGroup.rotation.set(-0.08, 0, -0.11);
        trunk.headPivot.add(hatGroup);

        const brimGeo = makeLatheProfile([
            [0, -0.010 * S], [0.18 * S, -0.014 * S], [0.31 * S, -0.022 * S], [0.33 * S, -0.008 * S],
            [0.31 * S, 0.006 * S], [0.18 * S, 0.016 * S], [0, 0.018 * S]
        ], lodSeg(24, 14), [1.0, 1.0, 1.04]);
        hatGroup.add(markNamedPart(makeMesh('wizard_hat_brim', brimGeo, matRobe)));
        brimGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0.145 * S, 0.008 * S], [0.168 * S, 0.008 * S], [0.158 * S, 0.068 * S], [0.136 * S, 0.068 * S]
        ], lodSeg(20, 12));
        hatGroup.add(makeMesh('wizard_hat_band', bandGeo, matSash));
        bandGeo.dispose();

        const hatBuckleGeo = makeRoundedBox(0.056 * S, 0.048 * S, 0.022 * S, 0.008 * S, 2, 2.4);
        const hatBuckle = makeMesh('wizard_hat_buckle', hatBuckleGeo, matBrass);
        hatBuckle.position.set(0, 0.038 * S, 0.162 * S);
        hatGroup.add(hatBuckle);
        hatBuckleGeo.dispose();

        const conePts = [
            [0, 0.03 * S, 0],
            [0.01 * S, 0.14 * S, -0.015 * S],
            [0.035 * S, 0.27 * S, -0.06 * S],
            [0.065 * S, 0.36 * S, -0.14 * S],
            [0.085 * S, 0.33 * S, -0.22 * S]
        ];
        const coneGeo = makeTaperedTube(conePts, [0.156 * S, 0.118 * S, 0.072 * S, 0.032 * S, 0.008 * S], lodSeg(16, 10), lodSeg(16, 10), { capEnds: true });
        hatGroup.add(markNamedPart(makeMesh('wizard_hat_cone', coneGeo, matRobe)));
        coneGeo.dispose();

        const starGeo = makeLatheProfile([[0, -0.022 * S], [0.018 * S, 0], [0, 0.022 * S]], 6);
        const starMesh = makeMesh('wizard_hat_tip_gem', starGeo, matGem, false);
        starMesh.position.set(0.085 * S, 0.31 * S, -0.225 * S);
        hatGroup.add(starMesh);
        starGeo.dispose();
    } else {
        const hairFull = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, { hasAhoge: true });
        hairFull.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairFull.group);

        const circletPts = [];
        for (let i = -4; i <= 4; i++) {
            const az = i * 20;
            circletPts.push(evalVinylHeadPoint(L.headH, az, 24, 0.016 * S));
        }
        const circletGeo = makeTaperedTube(circletPts, 0.010 * S, 12, 8, { profile: 'd_trim' });
        const circletMesh = markNamedPart(makeMesh('mage_circlet_band', circletGeo, matBrass));
        circletMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(circletMesh);
        circletGeo.dispose();

        const circletFront = evalVinylHeadPoint(L.headH, 0, 26, 0.024 * S);
        const circletGemGeo = makeLatheProfile([[0, -0.018 * S], [0.013 * S, 0], [0, 0.018 * S]], 6);
        const circletGem = makeMesh('mage_circlet_gem', circletGemGeo, matGem, false);
        circletGem.position.set(circletFront[0], L.headH * 0.46 + circletFront[1], circletFront[2]);
        trunk.headPivot.add(circletGem);
        circletGemGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.28, yEndFrac: 0.96,
            clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.026 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`mage_sleeve_cuff_${side}`, cuffGeo, matRobeDark)));
        cuffGeo.dispose();

        const cuffTrimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.80, yEndFrac: 0.98,
            clearance: 0.020 * S, flareTop: 0.018 * S, flareBot: 0.028 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`mage_sleeve_trim_${side}`, cuffTrimGeo, matBrass));
        cuffTrimGeo.dispose();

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
                sgn * (L.shoulderHalfW - 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pOffset = makeOffsetGroup(pPivot, `pauldron_${side}_offset`, { rot: [0, 0, -sgn * 0.36], pos: [sgn * 0.044 * S, 0.020 * S, 0] });
            const pW = 0.125 * S * (0.88 + pauldronsTier * 0.12);
            const pH = 0.135 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.020 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.78 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matBrass));
            pMesh.rotation.x = -Math.PI * 0.5;
            pOffset.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const pGemGeo = makeLatheProfile([[0, -0.014 * S], [0.015 * S, 0], [0, 0.014 * S]], 8);
                const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
                pGem.position.set(sgn * 0.014 * S, 0.024 * S, 0);
                pOffset.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matRobeDark, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const tightUpper = { ...leg.jointSpecs.upper, limitsDeg: { x: [-26, 26], y: [-14, 14], z: [-14, 14] } };
        registerJoint(leg.upperBone, tightUpper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.16 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.0, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-(L.shoulderHalfW + 0.02 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_mage_minion_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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