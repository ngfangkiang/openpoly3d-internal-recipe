// Asset: dark_elf_mage | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Dark Elf Mage (vinyl_chibi humanoid, tiered biped_humanoid rig, elven ears, layered robes, skinned coattail & cape)
// Presets: default_hero, compact_min, grand_max, night_or_state, alt_silhouette

export const meta = {
    id: 'dark_elf_mage',
    name: 'Dark Elf Mage',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'dark_elf', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_void', options: ['obsidian_void', 'crimson_eclipse', 'moonlit_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.14, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'circlet', options: ['circlet', 'deep_hood', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Void Archmage', values: { colorway: 'obsidian_void', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'circlet', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Acolyte', values: { colorway: 'obsidian_void', accentColor: '', buildWidth: 0.9, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'High Matron', values: { colorway: 'crimson_eclipse', accentColor: '', buildWidth: 1.14, pauldronsTier: 3, headgearStyle: 'deep_hood', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Eclipse Channeler', values: { colorway: 'obsidian_void', accentColor: '#FF3B6B', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'deep_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Frost Enchanter', values: { colorway: 'moonlit_frost', accentColor: '#00E5FF', buildWidth: 0.96, pauldronsTier: 3, headgearStyle: 'circlet', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['drow_arcane_staff', 'shadow_spell_tome', 'elven_mana_crystal', 'dark_elf_sanctum_spire'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeVinylHead, makeHoodShell, evalVinylHeadPoint, bakeConvexEdgeHighlight,
        makeBonePivot, mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_void', 'crimson_eclipse', 'moonlit_frost'], 'obsidian_void');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.9, 1.14, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['circlet', 'deep_hood', 'none'], 'circlet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        obsidian_void: {
            skin: '#6E6580', robe: '#28233A', accentCloth: '#5A2D6B', leather: '#332838',
            metal: '#B8C4D0', hair: '#E4E9F2', gem: '#B35CFF', iris: '#FF3B6B', sole: '#1E1A26'
        },
        crimson_eclipse: {
            skin: '#655C78', robe: '#381B26', accentCloth: '#9E2A3B', leather: '#2D1F24',
            metal: '#D4A24C', hair: '#EEF2FA', gem: '#FF3B6B', iris: '#FF9E2C', sole: '#1F161A'
        },
        moonlit_frost: {
            skin: '#72708C', robe: '#203047', accentCloth: '#2E5E8A', leather: '#242B38',
            metal: '#C2D2E0', hair: '#DCE8F5', gem: '#00E5FF', iris: '#00E5FF', sole: '#171E29'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.obsidian_void;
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
        shoulderHalfW: 0.19 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_mage_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matRobe = makeMat('mat_mage_robe', 'primary_surface', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matAccentCloth = makeMat('mat_mage_accent', 'cloth_accent', { color: pal.accentCloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matLeather = makeMat('mat_mage_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matSole = makeMat('mat_mage_sole', 'secondary_trim', { color: pal.sole, roughness: 0.84, metalness: 0.02 });
    const matMetal = makeMat('mat_mage_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_mage_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.74 });
    const matGem = makeMat('mat_mage_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matTabardDecal = makeCanvasDecal('mat_mage_tabard_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.accentCloth, primaryColor: pal.metal, accentColor: gemHex, transparentBg: true
        });
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = Math.max(4, w * 0.032);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.46, w * 0.22, Math.PI * 0.22, Math.PI * 1.78);
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.30);
        ctx.lineTo(w * 0.58, h * 0.46);
        ctx.lineTo(w * 0.5, h * 0.62);
        ctx.lineTo(w * 0.42, h * 0.46);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, roughness: 0.62, metalness: 0.18, nightEmissive: gemHex, nightEmissiveIntensity: 0.45, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_void;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_mage_skin) matByName.mat_mage_skin.color.set(p.skin);
        if (matByName.mat_mage_robe) matByName.mat_mage_robe.color.set(p.robe);
        if (matByName.mat_mage_accent) matByName.mat_mage_accent.color.set(p.accentCloth);
        if (matByName.mat_mage_leather) matByName.mat_mage_leather.color.set(p.leather);
        if (matByName.mat_mage_sole) matByName.mat_mage_sole.color.set(p.sole);
        if (matByName.mat_mage_metal) matByName.mat_mage_metal.color.set(p.metal);
        if (matByName.mat_mage_hair) matByName.mat_mage_hair.color.set(p.hair);
        if (matByName.mat_mage_gem) {
            matByName.mat_mage_gem.color.set(g);
            setDayEmissive(matByName.mat_mage_gem, g, 0.30);
            setNightEmissive(matByName.mat_mage_gem, g, 1.45);
        }
        if (matByName.mat_mage_tabard_decal) {
            setNightEmissive(matByName.mat_mage_tabard_decal, g, 0.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.066 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matRobe);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('mage_torso_base', torsoSpec.makeTorsoGeo(), matRobe));
    trunk.torsoPivot.add(torsoMesh);

    const robeTunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 26, lapelFlare: 0.016 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('mage_robe_tunic', robeTunicGeo, matRobe)));
    robeTunicGeo.dispose();

    const corsetGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.34, L.torsoH * 0.78, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.014 * S
    });
    const corsetMesh = markNamedPart(makeMesh('mage_corset_bodice', corsetGeo, matLeather));
    corsetMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(corsetMesh);
    corsetGeo.dispose();

    const sashGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('mage_waist_sash', sashGeo, matAccentCloth)));
    sashGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.064 * S, 0.056 * S, 0.020 * S, 0.010 * S, 2, 2.5);
    const buckleFrame = makeMesh('mage_belt_clasp', buckleFrameGeo, matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const beltGemGeo = makeLatheProfile([[0, -0.018 * S], [0.014 * S, 0], [0, 0.018 * S]], 6);
    const beltGem = makeMesh('mage_belt_gem', beltGemGeo, matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    beltGem.scale.set(1.0, 1.15, 0.55);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    const frontTabardGeo = makeRoundedBox(0.125 * S, 0.34 * S, 0.018 * S, 0.006 * S, 2, 2.3, 0.84);
    const frontTabard = markNamedPart(makeMesh('mage_front_tabard', frontTabardGeo, matAccentCloth));
    frontTabard.position.set(0, -0.105 * S, pelvisD * 0.5 + 0.022 * S);
    frontTabard.rotation.x = -0.06;
    trunk.hipsPivot.add(frontTabard);
    frontTabardGeo.dispose();
    mountSurfaceDecal('mage_tabard_sigil', frontTabard, matTabardDecal, [0.105 * S, 0.24 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const tabardHemGeo = makeRoundedBox(0.132 * S, 0.022 * S, 0.022 * S, 0.006 * S, 2, 2.4);
    const tabardHem = makeMesh('mage_tabard_trim', tabardHemGeo, matMetal);
    tabardHem.position.set(0, -0.265 * S, pelvisD * 0.5 + 0.032 * S);
    trunk.hipsPivot.add(tabardHem);
    tabardHemGeo.dispose();

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [0.115 * S, L.torsoH * 0.88, 0.02 * S],
        [-0.145 * S, 0.11 * S, 0.03 * S],
        { mode: 'cross_chest', clearance: 0.028 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S, inBackMountSpace: false }
    );
    const bandolier = markNamedPart(makeMesh('mage_arcane_bandolier', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolier);
    bandolierGeo.dispose();

    for (const [idx, vFrac] of [0.68, 0.46].entries()) {
        const az = idx === 0 ? 0.32 : -0.18;
        const vPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * vFrac, az, 0.018 * S);
        const vialGeo = makeLatheProfile([
            [0, -0.022 * S], [0.012 * S, -0.014 * S], [0.013 * S, 0.012 * S],
            [0.007 * S, 0.018 * S], [0.009 * S, 0.025 * S], [0, 0.025 * S]
        ], 10);
        const vial = makeMesh(`mana_vial_${idx + 1}`, vialGeo, matGem, false);
        vial.position.set(vPos[0], vPos[1], vPos[2]);
        vial.rotation.z = -0.35;
        trunk.torsoPivot.add(vial);
        vialGeo.dispose();

        const capGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.010 * S], [0, 0.010 * S]], 8);
        const cap = makeMesh(`mana_vial_cap_${idx + 1}`, capGeo, matMetal);
        cap.position.set(vPos[0] + 0.007 * S, vPos[1] + 0.020 * S, vPos[2]);
        cap.rotation.z = -0.35;
        trunk.torsoPivot.add(cap);
        capGeo.dispose();
    }

    const scrollGroupPos = [hipSlice.rx + 0.042 * S, 0.055 * S, 0.018 * S];
    const scrollTubeGeo = makeLatheProfile([
        [0, -0.075 * S], [0.026 * S, -0.075 * S], [0.028 * S, 0.075 * S], [0, 0.075 * S]
    ], 12);
    const scrollCase = markNamedPart(makeMesh('hip_scroll_case', scrollTubeGeo, matLeather));
    scrollCase.position.set(scrollGroupPos[0], scrollGroupPos[1], scrollGroupPos[2]);
    scrollCase.rotation.set(0.38, 0, -0.18);
    trunk.hipsPivot.add(scrollCase);
    scrollTubeGeo.dispose();

    for (const [cIdx, yOff] of [-0.072 * S, 0.072 * S].entries()) {
        const endCapGeo = makeLatheProfile([[0, -0.010 * S], [0.031 * S, -0.010 * S], [0.031 * S, 0.010 * S], [0, 0.010 * S]], 10);
        const endCap = makeMesh(`hip_scroll_cap_${cIdx + 1}`, endCapGeo, matMetal);
        endCap.position.set(0, yOff, 0);
        scrollCase.add(endCap);
        endCapGeo.dispose();
    }

    const backSigilPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, Math.PI, 0.008 * S);
    const backRingGeo = makeLatheProfile([
        [0, -0.012 * S], [0.052 * S, -0.012 * S], [0.056 * S, 0], [0.052 * S, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const backSigil = makeMesh('back_arcane_medallion', backRingGeo, matMetal);
    backSigil.position.set(backSigilPos[0], trunk.toUpperTorsoY(backSigilPos[1]), backSigilPos[2]);
    backSigil.rotation.x = Math.PI * 0.5;
    trunk.upperTorsoHost.add(backSigil);
    backRingGeo.dispose();

    const backGemGeo = makeLatheProfile([[0, -0.024 * S], [0.022 * S, 0], [0, 0.024 * S]], 6);
    const backGem = makeMesh('back_arcane_gem', backGemGeo, matGem, false);
    backGem.position.set(backSigilPos[0], trunk.toUpperTorsoY(backSigilPos[1]), backSigilPos[2] - 0.012 * S);
    backGem.scale.set(1.0, 1.2, 0.55);
    trunk.upperTorsoHost.add(backGem);
    backGemGeo.dispose();

    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.016 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 36], y: [-18, 18], z: [-14, 14] }
    });
    const coattailGeo = makeSubdividedSheet(0.32 * S * buildWidth, 0.56 * S, 0.012 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.72, bottomWidthRatio: 1.24,
        curveZ: -0.055 * S, wrapCurvX: 1.35, pleatAmp: 0.010 * S, pleatCount: 3, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('mage_robe_coattail', coattailGeo, matAccentCloth, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot, ignoreGroundAlign: true
    });
    if (coattailRig.mesh) coattailRig.mesh.receiveShadow = false;
    coattailGeo.dispose();
    for (const [bIdx, b] of coattailRig.bones.entries()) {
        registerJoint(b, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-12, 32 + bIdx * 8], y: [-18, 18], z: [-15, 15] }
        });
    }

    const collarBaseY = trunk.toUpperTorsoY(L.torsoH - 0.01 * S);
    const collarGeo = makeLatheProfile([
        [0.068 * S, 0], [0.088 * S, 0.018 * S], [0.106 * S, 0.062 * S],
        [0.096 * S, 0.068 * S], [0.076 * S, 0.022 * S], [0.064 * S, 0]
    ], 14);
    const highCollar = markNamedPart(makeMesh('mage_high_collar', collarGeo, matAccentCloth));
    highCollar.position.set(0, collarBaseY, -0.018 * S);
    highCollar.rotation.x = -0.18;
    trunk.upperTorsoHost.add(highCollar);
    collarGeo.dispose();

    const collarBroochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0, 0.008 * S);
    const throatBroochGeo = makeLatheProfile([[0, -0.020 * S], [0.022 * S, 0], [0, 0.020 * S]], 6);
    const throatBrooch = makeMesh('mage_throat_brooch', throatBroochGeo, matMetal);
    throatBrooch.position.set(0, trunk.toUpperTorsoY(collarBroochPos[1]), collarBroochPos[2]);
    throatBrooch.scale.set(1.0, 1.15, 0.45);
    trunk.upperTorsoHost.add(throatBrooch);
    throatBroochGeo.dispose();

    const throatGemGeo = makeLatheProfile([[0, -0.013 * S], [0.012 * S, 0], [0, 0.013 * S]], 6);
    const throatGem = makeMesh('mage_throat_gem', throatGemGeo, matGem, false);
    throatGem.position.set(0, trunk.toUpperTorsoY(collarBroochPos[1]), collarBroochPos[2] + 0.008 * S);
    throatGem.scale.set(1.0, 1.2, 0.55);
    trunk.upperTorsoHost.add(throatGem);
    throatGemGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.060 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('mage_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.iris, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: roleProfile.mouthStyle || 'sculpted_cavity'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earRoot = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.012 * S);
        const earPts = [
            [earRoot[0], earRoot[1] + headCenterY, earRoot[2]],
            [earRoot[0] + sgn * 0.058 * S, earRoot[1] + headCenterY + 0.018 * S, earRoot[2] - 0.032 * S],
            [earRoot[0] + sgn * 0.122 * S, earRoot[1] + headCenterY + 0.048 * S, earRoot[2] - 0.072 * S],
            [earRoot[0] + sgn * 0.162 * S, earRoot[1] + headCenterY + 0.072 * S, earRoot[2] - 0.098 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.022 * S, 0.019 * S, 0.011 * S, 0.0025 * S], 10, 8, {
            profile: 'blade_lock', widthHint: [0, 1, 0], aspect: 1.45
        });
        trunk.headPivot.add(markNamedPart(makeMesh(`elf_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        const cuffGeo = makeLatheProfile([[0.010 * S, -0.006 * S], [0.017 * S, -0.006 * S], [0.017 * S, 0.006 * S], [0.010 * S, 0.006 * S]], 10);
        const earCuff = makeMesh(`elf_ear_cuff_${side}`, cuffGeo, matMetal);
        earCuff.position.set(earPts[1][0] + sgn * 0.016 * S, earPts[1][1] + 0.008 * S, earPts[1][2] - 0.010 * S);
        earCuff.rotation.set(0.35, -sgn * 0.55, sgn * 1.15);
        trunk.headPivot.add(earCuff);
        cuffGeo.dispose();
    }

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle !== 'deep_hood',
        underHelmet: headgearStyle === 'deep_hood',
        claspMat: matMetal
    });
    hair.group.position.set(0, headCenterY, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'circlet') {
        const bandPts = [];
        for (let i = 0; i <= 8; i++) {
            const az = -76 + (152 * i) / 8;
            const el = 26 + 6 * Math.cos((az * Math.PI) / 152);
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.016 * S);
            bandPts.push([pt[0], pt[1] + headCenterY, pt[2]]);
        }
        const circletGeo = makeTaperedTube(bandPts, [0.007 * S, 0.009 * S, 0.012 * S, 0.015 * S, 0.018 * S, 0.015 * S, 0.012 * S, 0.009 * S, 0.007 * S], 18, 8, {
            profile: 'd_trim', normalHint: [0, 1, 0], aspect: 1.35
        });
        trunk.headPivot.add(markNamedPart(makeMesh('elven_circlet_band', circletGeo, matMetal)));
        circletGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 32, 0.022 * S);
        const crestPts = [
            [browPt[0] - 0.044 * S, browPt[1] + headCenterY + 0.036 * S, browPt[2] - 0.006 * S],
            [browPt[0] - 0.020 * S, browPt[1] + headCenterY + 0.004 * S, browPt[2] + 0.004 * S],
            [browPt[0], browPt[1] + headCenterY - 0.006 * S, browPt[2] + 0.008 * S],
            [browPt[0] + 0.020 * S, browPt[1] + headCenterY + 0.004 * S, browPt[2] + 0.004 * S],
            [browPt[0] + 0.044 * S, browPt[1] + headCenterY + 0.036 * S, browPt[2] - 0.006 * S]
        ];
        const crestGeo = makeTaperedTube(crestPts, [0.003 * S, 0.009 * S, 0.012 * S, 0.009 * S, 0.003 * S], 14, 8, { profile: 'd_trim' });
        trunk.headPivot.add(makeMesh('elven_circlet_crescent', crestGeo, matMetal));
        crestGeo.dispose();

        const crownGemGeo = makeLatheProfile([[0, -0.024 * S], [0.014 * S, 0], [0, 0.024 * S]], 6);
        const crownGem = makeMesh('elven_circlet_gem', crownGemGeo, matGem, false);
        crownGem.position.set(browPt[0], browPt[1] + headCenterY + 0.016 * S, browPt[2] + 0.008 * S);
        crownGem.scale.set(0.95, 1.2, 0.55);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();
    } else if (headgearStyle === 'deep_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 56, browPeak: 0.030 * S, browOverhang: 0.036 * S,
            tailLength: 0.22 * S, tailDroop: 0.14 * S, foldAmp: 0.008 * S
        });
        const hoodMesh = markNamedPart(makeMesh('mage_deep_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const hoodPeakPt = evalVinylHeadPoint(L.headH, 0, 52, 0.048 * S);
        const hoodPinGeo = makeLatheProfile([[0, -0.016 * S], [0.012 * S, 0], [0, 0.016 * S]], 6);
        const hoodPin = makeMesh('mage_hood_gem', hoodPinGeo, matGem, false);
        hoodPin.position.set(hoodPeakPt[0], hoodPeakPt[1] + headCenterY, hoodPeakPt[2] + 0.012 * S);
        trunk.headPivot.add(hoodPin);
        hoodPinGeo.dispose();
    } else {
        const clipPt = evalVinylHeadPoint(L.headH, 42, 34, 0.032 * S);
        const clipGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.014 * S, 0.005 * S, 2, 2.5);
        const clipMesh = makeMesh('elven_hair_clip_l', clipGeo, matMetal);
        clipMesh.position.set(clipPt[0], clipPt[1] + headCenterY, clipPt[2]);
        clipMesh.rotation.set(0.2, 0.65, -0.35);
        trunk.headPivot.add(clipMesh);
        clipGeo.dispose();

        const clipGemGeo = makeLatheProfile([[0, -0.010 * S], [0.009 * S, 0], [0, 0.010 * S]], 6);
        const clipGem = makeMesh('elven_hair_clip_gem', clipGemGeo, matGem, false);
        clipGem.position.set(0, 0, 0.008 * S);
        clipMesh.add(clipGem);
        clipGemGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 21, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.22, yEndFrac: 0.92,
            clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.024 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`mage_sleeve_cuff_${side}`, sleeveCuffGeo, matAccentCloth)));
        sleeveCuffGeo.dispose();

        const wristTrimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.78, yEndFrac: 0.93,
            clearance: 0.022 * S, flareTop: 0.012 * S, flareBot: 0.016 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`mage_wrist_trim_${side}`, wristTrimGeo, matMetal));
        wristTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const padGeo = makeCurvedPatch(0.105 * S, 0.10 * S, 0.016 * S, 2.6 / (0.105 * S), 1.4 / (0.10 * S), { oval: 0.78 });
            const padMesh = makeMesh(`shoulder_mantle_${side}`, padGeo, matAccentCloth);
            padMesh.position.set(sgn * (L.shoulderHalfW + 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0);
            padMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.38);
            trunk.upperTorsoHost.add(padMesh);
            padGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.125 * S * (0.88 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }),
                0.12
            );
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pGemGeo = makeLatheProfile([[0, -0.014 * S], [0.011 * S, 0], [0, 0.014 * S]], 6);
            const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
            pGem.position.set(sgn * (pW * 0.42), 0.034 * S, 0.036 * S);
            pPivot.add(pGem);
            pGemGeo.dispose();

            if (pauldronsTier >= 3) {
                const finPts = [
                    [sgn * 0.024 * S, 0.028 * S, 0],
                    [sgn * 0.068 * S, 0.072 * S, -0.018 * S],
                    [sgn * 0.112 * S, 0.125 * S, -0.042 * S]
                ];
                const finGeo = makeTaperedTube(finPts, [0.016 * S, 0.012 * S, 0.003 * S], 10, 8, {
                    profile: 'blade_lock', widthHint: [0, 0, 1], aspect: 1.5
                });
                pPivot.add(makeMesh(`pauldron_finial_${side}`, finGeo, matMetal));
                finGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-30, 30], y: [-15, 15], z: [-18, 18] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.04, yEndFrac: 0.24,
            clearance: 0.013 * S, flareTop: 0.012 * S, flareBot: 0.004 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`boot_knee_cuff_${side}`, kneeCuffGeo, matMetal));
        kneeCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matMetal
        }, { leg, soleH: L.soleH, hasToeCap: true, hasBuckle: true, scale: S });
    }

    if (pauldronsTier >= 2) {
        buildHumanoidCape(torsoSpec, trunk, matAccentCloth, {
            scale: S, style: 'full_cape', length: 0.70 * S, flareZ: -0.11 * S,
            bottomWidthRatio: 1.48, pleatAmp: 0.012 * S, claspMat: matMetal
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [hipSlice.rx + 0.048 * S, 0.06 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.88, trunk.toUpperTorsoY(L.shoulderLocalY + 0.085 * S), 0], [0, 0, 0], {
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