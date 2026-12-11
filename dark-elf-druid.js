// Asset: dark_elf_druid | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Direction: vinyl_chibi
// Features: pointed dark elf ears, antler circlet / deep hood, vine bandolier & potions, back moon-totem core

export const meta = {
    id: 'dark_elf_druid',
    name: 'Dark Elf Druid',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'dark_elf', 'druid', 'elf', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shadow_grove', options: ['shadow_grove', 'moonlit_spore', 'ashen_briar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'antler_circlet', options: ['antler_circlet', 'deep_hood', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Shadow Grove Druid',
            values: { colorway: 'shadow_grove', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'antler_circlet', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Novice Herbalist',
            values: { colorway: 'shadow_grove', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Archdruid',
            values: { colorway: 'ashen_briar', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'antler_circlet', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Moonlit Spore Mystic',
            values: { colorway: 'moonlit_spore', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'deep_hood', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ashen Briar Hooded',
            values: { colorway: 'ashen_briar', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'deep_hood', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['gnarled_druid_staff', 'moonlit_owl_familiar', 'glowing_spore_lantern', 'ancient_elven_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        makeSubdividedSheet, makeVinylHead, makeHoodShell, bakeConvexEdgeHighlight, makeFaceted,
        evalVinylHeadPoint, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shadow_grove', 'moonlit_spore', 'ashen_briar'], 'shadow_grove');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['antler_circlet', 'deep_hood', 'none'], 'antler_circlet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        shadow_grove: {
            skin: '#6F6684', blush: '#9B6B8E', robe: '#2D5E4A', scarf: '#3E7A5F',
            leather: '#4B3326', bark: '#5C402F', hair: '#DCE3EC', metal: '#C9A45C',
            antler: '#D8CEBE', sole: '#27232E', gem: '#3BF5B0'
        },
        moonlit_spore: {
            skin: '#5C587A', blush: '#846A9C', robe: '#333C6B', scarf: '#4A578F',
            leather: '#2E273D', bark: '#3F3752', hair: '#E6EEFA', metal: '#A4B4C8',
            antler: '#C7D0DF', sole: '#1E1D2B', gem: '#00E5FF'
        },
        ashen_briar: {
            skin: '#6B5C6E', blush: '#A36A72', robe: '#5E383B', scarf: '#7D4B43',
            leather: '#3E2A22', bark: '#52382B', hair: '#D2CCC2', metal: '#D4A24C',
            antler: '#DDD2C0', sole: '#261E1C', gem: '#FF9E2C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.shadow_grove;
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
        hipSpreadX: 0.094 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_druid_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02, aoMode: 'cool' });
    const matBlush = makeMat('mat_druid_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.0 });
    const matRobe = makeMat('mat_druid_robe', 'cloth_accent', { color: pal.robe, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matRobeDouble = makeMat('mat_druid_robe_double', 'cloth_accent', { color: pal.robe, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matScarf = makeMat('mat_druid_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_druid_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBark = makeMat('mat_druid_bark', 'wood_natural', { color: pal.bark, roughness: 0.76, metalness: 0.02, microKind: 'bark' });
    const matHair = makeMat('mat_druid_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.74 });
    const matMetal = makeMat('mat_druid_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.3 });
    const matAntler = makeMat('mat_druid_antler', 'stone_mineral', { color: pal.antler, roughness: 0.62, metalness: 0.02, microKind: 'horn_bone' });
    const matSole = makeMat('mat_druid_sole', 'secondary_trim', { color: pal.sole, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matGem = makeMat('mat_druid_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });

    const matTabardDecal = makeCanvasDecal('mat_druid_rune_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            transparentBg: true,
            primaryColor: pal.metal,
            accentColor: gemHex
        });
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, w * 0.18, Math.PI * 0.2, Math.PI * 1.45);
        ctx.stroke();
    }, {
        size: 256,
        roughness: 0.42,
        metalness: 0.28,
        emissive: gemHex,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 0.75,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shadow_grove;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_druid_skin) matByName.mat_druid_skin.color.set(p.skin);
        if (matByName.mat_druid_blush) matByName.mat_druid_blush.color.set(p.blush);
        if (matByName.mat_druid_robe) matByName.mat_druid_robe.color.set(p.robe);
        if (matByName.mat_druid_robe_double) matByName.mat_druid_robe_double.color.set(p.robe);
        if (matByName.mat_druid_scarf) matByName.mat_druid_scarf.color.set(p.scarf);
        if (matByName.mat_druid_leather) matByName.mat_druid_leather.color.set(p.leather);
        if (matByName.mat_druid_bark) matByName.mat_druid_bark.color.set(p.bark);
        if (matByName.mat_druid_hair) matByName.mat_druid_hair.color.set(p.hair);
        if (matByName.mat_druid_metal) matByName.mat_druid_metal.color.set(p.metal);
        if (matByName.mat_druid_antler) matByName.mat_druid_antler.color.set(p.antler);
        if (matByName.mat_druid_sole) matByName.mat_druid_sole.color.set(p.sole);
        if (matByName.mat_druid_gem) {
            matByName.mat_druid_gem.color.set(g);
            setDayEmissive(matByName.mat_druid_gem, g, 0.25);
            setNightEmissive(matByName.mat_druid_gem, g, 1.4);
        }
        if (matByName.mat_druid_rune_decal) {
            setDayEmissive(matByName.mat_druid_rune_decal, g, 0.12);
            setNightEmissive(matByName.mat_druid_rune_decal, g, 0.75);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S,
        thickness: 0.016 * S,
        openFrontDeg: 20,
        lapelFlare: 0.012 * S,
        hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matRobe)));
    tunicGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.052 * S, 0.022 * S, 0.010 * S, 2, 2.5);
    const buckleMesh = makeMesh('char_belt_buckle', buckleGeo, matBark);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const beltGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
    const beltGem = makeMesh('char_belt_gem', beltGemGeo, matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    const tabardW = 0.135 * S;
    const tabardH = 0.25 * S;
    const tabardGeo = makeRoundedBox(tabardW, tabardH, 0.016 * S, 0.006 * S, 2, 2.4, 0.88);
    const tabardFront = markNamedPart(makeMesh('tabard_front', tabardGeo, matRobe));
    tabardFront.position.set(0, -0.055 * S, pelvisD * 0.5 + 0.018 * S);
    tabardFront.rotation.x = -0.08;
    trunk.hipsPivot.add(tabardFront);
    tabardGeo.dispose();

    mountSurfaceDecal('tabard_rune_decal', tabardFront, matTabardDecal, [tabardW * 0.78, tabardH * 0.68], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const robePivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-12, 34], z: [-14, 14] }
    });
    const robeSkirtGeo = makeSubdividedSheet(0.32 * S * buildWidth, 0.36 * S, 0.014 * S, {
        segX: 8,
        segY: 6,
        topWidthRatio: 0.84,
        bottomWidthRatio: 1.24,
        curveZ: -0.048 * S,
        wrapCurvX: 1.35,
        pleatAmp: 0.009 * S,
        pleatCount: 3,
        centered: false
    });
    const robeSkirt = bindAutoSkinByAxis('robe_back_skirt', robeSkirtGeo, matRobeDouble, {
        boneCount: 2,
        bonePrefix: 'robe_hem',
        axis: 'y',
        invert: true,
        pinRoot: true,
        parent: robePivot
    });
    robeSkirt.mesh.receiveShadow = false;
    robeSkirtGeo.dispose();

    const bandStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.86, 0.42, 0.005 * S);
    const bandEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.25, 0.005 * S);
    const bandGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
        mode: 'cross_chest',
        clearance: 0.007 * S,
        strapWidth: 0.032 * S,
        strapThick: 0.010 * S,
        inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('bandolier_strap', bandGeo, matLeather)));
    bandGeo.dispose();

    const rVial = 0.014 * S;
    const vialH = 0.048 * S;
    for (let i = 0; i < 2; i++) {
        const yV = L.torsoH * (0.64 - i * 0.16);
        const azV = 0.24 - i * 0.42;
        const vPos = torsoSpec.evalOuterSurfaceAt(yV, azV, 0.016 * S);
        const vGeo = makeLatheProfile([
            [0, -vialH * 0.5],
            [rVial * 0.88, -vialH * 0.44],
            [rVial, -vialH * 0.08],
            [rVial * 0.56, vialH * 0.26],
            [rVial * 0.62, vialH * 0.5],
            [0, vialH * 0.5]
        ], 10);
        const vMesh = makeMesh(`herb_vial_${i + 1}`, vGeo, matGem, false);
        vMesh.position.set(vPos[0], vPos[1], vPos[2]);
        vMesh.rotation.z = -0.35;
        trunk.torsoPivot.add(vMesh);
        vGeo.dispose();

        const corkGeo = new THREE.CylinderGeometry(rVial * 0.46, rVial * 0.40, 0.014 * S, 8);
        const corkMesh = makeMesh(`herb_vial_cork_${i + 1}`, corkGeo, matBark, false);
        corkMesh.position.set(vPos[0] + 0.010 * S, vPos[1] + vialH * 0.48, vPos[2]);
        corkMesh.rotation.z = -0.35;
        trunk.torsoPivot.add(corkMesh);
        corkGeo.dispose();
    }

    const satchelPos = torsoSpec.evalOuterSurfaceAt(0.05 * S, Math.PI * 0.48, 0.022 * S);
    const satchelGeo = makeRoundedBox(0.062 * S, 0.095 * S, 0.095 * S, 0.016 * S, 2, 2.4);
    const satchelMesh = markNamedPart(makeMesh('belt_satchel_l', satchelGeo, matLeather));
    satchelMesh.position.set(satchelPos[0], satchelPos[1] - 0.02 * S, satchelPos[2]);
    satchelMesh.rotation.z = 0.14;
    trunk.torsoPivot.add(satchelMesh);
    satchelGeo.dispose();

    const flapGeo = makeRoundedBox(0.070 * S, 0.044 * S, 0.102 * S, 0.012 * S, 2, 2.3);
    const flapMesh = makeMesh('belt_satchel_flap_l', flapGeo, matBark);
    flapMesh.position.set(satchelPos[0] + 0.004 * S, satchelPos[1] + 0.012 * S, satchelPos[2]);
    flapMesh.rotation.z = 0.14;
    trunk.torsoPivot.add(flapMesh);
    flapGeo.dispose();

    const claspGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.022 * S, 0.004 * S, 2, 2.5);
    const claspMesh = makeMesh('belt_satchel_clasp_l', claspGeo, matMetal, false);
    claspMesh.position.set(satchelPos[0] + 0.036 * S, satchelPos[1] - 0.002 * S, satchelPos[2]);
    trunk.torsoPivot.add(claspMesh);
    claspGeo.dispose();

    const talismanPos = torsoSpec.evalOuterSurfaceAt(0.05 * S, -Math.PI * 0.46, 0.016 * S);
    const talismanGeo = makeRoundedBox(0.026 * S, 0.078 * S, 0.054 * S, 0.009 * S, 2, 2.4);
    const talismanMesh = makeMesh('hip_talisman_r', talismanGeo, matAntler);
    talismanMesh.position.set(talismanPos[0], talismanPos[1] - 0.025 * S, talismanPos[2]);
    talismanMesh.rotation.z = -0.14;
    trunk.torsoPivot.add(talismanMesh);
    talismanGeo.dispose();

    const talGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
    const talGem = makeMesh('hip_talisman_gem_r', talGemGeo, matGem, false);
    talGem.position.set(talismanPos[0] - 0.014 * S, talismanPos[1] - 0.025 * S, talismanPos[2]);
    trunk.torsoPivot.add(talGem);
    talGemGeo.dispose();

    const backY = trunk.toUpperTorsoY(L.torsoH * 0.62);
    const backAnchorZ = -(L.torsoD * 0.5 + 0.044 * S);
    const totemBaseGeo = makeRoundedBox(0.16 * S, 0.18 * S, 0.046 * S, 0.016 * S, 2, 2.3);
    const totemBase = markNamedPart(makeMesh('back_totem_frame', totemBaseGeo, matBark));
    totemBase.position.set(0, backY, backAnchorZ);
    trunk.upperTorsoHost.add(totemBase);
    totemBaseGeo.dispose();

    const crescentPts = [
        [-0.088 * S, backY + 0.085 * S, backAnchorZ - 0.022 * S],
        [-0.105 * S, backY + 0.005 * S, backAnchorZ - 0.028 * S],
        [-0.055 * S, backY - 0.082 * S, backAnchorZ - 0.026 * S],
        [0, backY - 0.102 * S, backAnchorZ - 0.026 * S],
        [0.055 * S, backY - 0.082 * S, backAnchorZ - 0.026 * S],
        [0.105 * S, backY + 0.005 * S, backAnchorZ - 0.028 * S],
        [0.088 * S, backY + 0.085 * S, backAnchorZ - 0.022 * S]
    ];
    const crescentGeo = makeTaperedTube(crescentPts, [0.011 * S, 0.018 * S, 0.022 * S, 0.024 * S, 0.022 * S, 0.018 * S, 0.011 * S], 18, 8);
    trunk.upperTorsoHost.add(makeMesh('back_totem_crescent', crescentGeo, matAntler));
    crescentGeo.dispose();

    for (const sgn of [-1, 1]) {
        const vinePts = [
            [sgn * 0.055 * S, backY - 0.05 * S, backAnchorZ + 0.012 * S],
            [sgn * 0.095 * S, backY + 0.04 * S, backAnchorZ - 0.016 * S],
            [sgn * 0.062 * S, backY + 0.13 * S, backAnchorZ - 0.022 * S]
        ];
        const vineGeo = makeTaperedTube(vinePts, [0.013 * S, 0.011 * S, 0.006 * S], 10, 6);
        trunk.upperTorsoHost.add(makeMesh(`back_vine_${sgn > 0 ? 'l' : 'r'}`, vineGeo, matBark));
        vineGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, backY + 0.015 * S, backAnchorZ - 0.042 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
    });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.040 * S, 0)), 0.15);
    const coreMesh = markNamedPart(makeMesh('back_totem_core', coreGeo, matGem, false));
    coreMesh.scale.set(0.85, 1.35, 0.85);
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.055 * S, 0.062 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0.064 * S, 0],
        [0.088 * S, 0.006 * S],
        [0.092 * S, 0.026 * S],
        [0.072 * S, 0.036 * S],
        [0.064 * S, 0.028 * S]
    ], 14);
    const collarMesh = makeMesh('druid_neck_collar', collarGeo, matBark);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye,
            irisColor: gemHex,
            pupilShape: 'round',
            highlightStyle: 'anime_dual',
            showLash: true,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
        blushGeo.scale(1.35, 0.62, 0.35);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S });
        blushGeo.dispose();

        const earBase = evalVinylHeadPoint(L.headH, sgn * 90, -2, -0.010 * S);
        const earMid = [earBase[0] + sgn * 0.068 * S, earBase[1] + 0.024 * S, earBase[2] - 0.030 * S];
        const earTip = [earBase[0] + sgn * 0.132 * S, earBase[1] + 0.058 * S, earBase[2] - 0.068 * S];
        const earGeo = makeTaperedTube([earBase, earMid, earTip], [0.026 * S, 0.018 * S, 0.005 * S], 10, 8, {
            profile: 'blade_lock',
            aspect: 1.35,
            normalHint: [0, 1, 0]
        });
        const earMesh = markNamedPart(makeMesh(`elf_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matSkin));
        earMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(earMesh);
        earGeo.dispose();

        const cuffGeo = new THREE.TorusGeometry(0.020 * S, 0.005 * S, 6, 10);
        const cuffMesh = makeMesh(`ear_cuff_${sgn > 0 ? 'l' : 'r'}`, cuffGeo, matMetal, false);
        cuffMesh.position.set(earMid[0], headCenterY + earMid[1], earMid[2]);
        cuffMesh.rotation.set(0.25, sgn * 1.15, 0);
        trunk.headPivot.add(cuffMesh);
        cuffGeo.dispose();
    }

    const leftEarStudPos = evalVinylHeadPoint(L.headH, 90, -2, -0.010 * S);
    const studGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
    const earSpore = makeMesh('ear_spore_l', studGeo, matGem, false);
    earSpore.position.set(leftEarStudPos[0] + 0.088 * S, headCenterY + leftEarStudPos[1] + 0.022 * S, leftEarStudPos[2] - 0.040 * S);
    trunk.headPivot.add(earSpore);
    studGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle === 'none' ? 'upturned_cute' : 'upturned_cute',
        mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle !== 'deep_hood',
        underHelmet: headgearStyle === 'deep_hood'
    });
    hair.group.position.set(0, headCenterY, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'antler_circlet') {
        const circletPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + i * 22.5;
            const el = 24 - 6 * Math.cos((az * Math.PI) / 180);
            circletPts.push(evalVinylHeadPoint(L.headH, az, el, 0.016 * S));
        }
        const circletGeo = makeTaperedTube(circletPts, 0.011 * S, 24, 8, { closed: true });
        const circletMesh = markNamedPart(makeMesh('druid_circlet', circletGeo, matMetal));
        circletMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(circletMesh);
        circletGeo.dispose();

        const browGemPos = evalVinylHeadPoint(L.headH, 0, 18, 0.022 * S);
        const browGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
        const browGem = makeMesh('circlet_moonstone', browGemGeo, matGem, false);
        browGem.scale.set(0.82, 1.35, 0.65);
        browGem.position.set(browGemPos[0], headCenterY + browGemPos[1], browGemPos[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const aBase = evalVinylHeadPoint(L.headH, sgn * 42, 34, 0.008 * S);
            const aMid = [aBase[0] + sgn * 0.075 * S, aBase[1] + 0.095 * S, aBase[2] - 0.018 * S];
            const aTop = [aBase[0] + sgn * 0.145 * S, aBase[1] + 0.195 * S, aBase[2] - 0.042 * S];
            const aGeo = makeTaperedTube([aBase, aMid, aTop], [0.020 * S, 0.014 * S, 0.006 * S], 12, 8);
            const aMesh = markNamedPart(makeMesh(`druid_antler_${sgn > 0 ? 'l' : 'r'}`, aGeo, matAntler));
            aMesh.position.set(0, headCenterY, 0);
            trunk.headPivot.add(aMesh);
            aGeo.dispose();

            const t1End = [aMid[0] + sgn * 0.048 * S, aMid[1] + 0.068 * S, aMid[2] + 0.036 * S];
            const t1Geo = makeTaperedTube([aMid, t1End], [0.012 * S, 0.005 * S], 8, 6);
            const t1Mesh = makeMesh(`antler_tine_fwd_${sgn > 0 ? 'l' : 'r'}`, t1Geo, matAntler);
            t1Mesh.position.set(0, headCenterY, 0);
            trunk.headPivot.add(t1Mesh);
            t1Geo.dispose();

            const t2Start = [aMid[0] + sgn * 0.035 * S, aMid[1] + 0.052 * S, aMid[2] - 0.012 * S];
            const t2End = [t2Start[0] - sgn * 0.018 * S, t2Start[1] + 0.072 * S, t2Start[2] - 0.020 * S];
            const t2Geo = makeTaperedTube([t2Start, t2End], [0.010 * S, 0.004 * S], 8, 6);
            const t2Mesh = makeMesh(`antler_tine_inner_${sgn > 0 ? 'l' : 'r'}`, t2Geo, matAntler);
            t2Mesh.position.set(0, headCenterY, 0);
            trunk.headPivot.add(t2Mesh);
            t2Geo.dispose();

            const budGeo = makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0));
            const budMesh = makeMesh(`antler_spore_${sgn > 0 ? 'l' : 'r'}`, budGeo, matGem, false);
            budMesh.position.set(t1End[0], headCenterY + t1End[1] - 0.014 * S, t1End[2]);
            trunk.headPivot.add(budMesh);
            budGeo.dispose();
        }
    } else if (headgearStyle === 'deep_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep',
            faceOpenHalfWDeg: 54,
            browOverhang: 0.032 * S,
            tailLength: 0.14 * S
        });
        const hoodMesh = markNamedPart(makeMesh('druid_deep_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        for (const sgn of [-1, 1]) {
            const hBase = evalVinylHeadPoint(L.headH, sgn * 36, 42, 0.024 * S);
            const hTip = [hBase[0] + sgn * 0.068 * S, hBase[1] + 0.095 * S, hBase[2] + 0.022 * S];
            const hGeo = makeTaperedTube([hBase, hTip], [0.015 * S, 0.005 * S], 8, 6);
            const hMesh = makeMesh(`hood_antler_${sgn > 0 ? 'l' : 'r'}`, hGeo, matAntler);
            hMesh.position.set(0, headCenterY, 0);
            trunk.headPivot.add(hMesh);
            hGeo.dispose();
        }
    } else {
        const leafPinPos = evalVinylHeadPoint(L.headH, 48, 22, 0.020 * S);
        const pinGeo = makeRoundedBox(0.026 * S, 0.042 * S, 0.012 * S, 0.005 * S, 2, 2.4);
        const pinMesh = makeMesh('hair_leaf_clasp', pinGeo, matMetal, false);
        pinMesh.position.set(leafPinPos[0], headCenterY + leafPinPos[1], leafPinPos[2]);
        pinMesh.rotation.set(0, 0.72, -0.35);
        trunk.headPivot.add(pinMesh);
        pinGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.056 * S,
            rJoint: 0.046 * S,
            rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20,
            lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, {
            clearance: 0.014 * S,
            flareTop: 0.012 * S,
            flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matBark)));
        bracerGeo.dispose();

        const rStudGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
        const bracerGem = makeMesh(`bracer_gem_${side}`, rStudGeo, matGem, false);
        bracerGem.position.set(sgn * 0.055 * S, -L.lowerArmLen * 0.45, 0.012 * S);
        arm.lowerAttachFrame.add(bracerGem);
        rStudGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S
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
                role: 'pauldron_hinge',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.10);
            const pH = 0.135 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matBark));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeRoundedBox(pW * 0.72, 0.016 * S, 0.030 * S, 0.005 * S, 2, 2.4);
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matMetal);
            trimMesh.position.set(sgn * (pW * 0.36), 0.040 * S, 0);
            trimMesh.rotation.z = -sgn * 0.38;
            pPivot.add(trimMesh);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                const crestPts = [
                    [sgn * (pW * 0.25), 0.036 * S, 0],
                    [sgn * (pW * 0.62), 0.095 * S, -0.018 * S],
                    [sgn * (pW * 0.84), 0.155 * S, -0.038 * S]
                ];
                const crestGeo = makeTaperedTube(crestPts, [0.016 * S, 0.011 * S, 0.005 * S], 10, 6);
                pPivot.add(makeMesh(`pauldron_antler_${side}`, crestGeo, matAntler));
                crestGeo.dispose();

                const sporeGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
                const sporeMesh = makeMesh(`pauldron_spore_${side}`, sporeGeo, matGem, false);
                sporeMesh.position.set(sgn * (pW * 0.45), 0.056 * S, 0.018 * S);
                pPivot.add(sporeMesh);
                sporeGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.066 * S,
            rJoint: 0.055 * S,
            rEnd: 0.047 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shinWrapGeo = makeConformedLimbCuff(leg, {
            yStartFrac: 0.14,
            yEndFrac: 0.56,
            clearance: 0.012 * S,
            flareTop: 0.009 * S,
            flareBot: 0.005 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`shin_wrap_${side}`, shinWrapGeo, matBark));
        shinWrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather,
            sole: matSole,
            hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S });
    }

    buildHumanoidScarf(torsoSpec, trunk, matScarf, {
        scale: S,
        side: 'l',
        tasselMat: matMetal
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [satchelPos[0] + 0.02 * S, 0.04 * S, satchelPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.92, trunk.toUpperTorsoY(L.shoulderLocalY + 0.085 * S), 0], [0, 0, 0], {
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