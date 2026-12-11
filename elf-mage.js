// Asset: elf_mage | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Direction: vinyl_chibi

export const meta = {
    id: 'elf_mage',
    name: 'Elf Mage',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'arcane_caster'],
    sceneTags: ['character', 'elf', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moon_sylvan', options: ['moon_sylvan', 'emerald_grove', 'astral_twilight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'circlet', options: ['circlet', 'mage_hood', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moon Sylvan', values: { colorway: 'moon_sylvan', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'circlet', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Sprite', values: { colorway: 'emerald_grove', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Highborn Archmage', values: { colorway: 'moon_sylvan', accentColor: '', buildWidth: 1.14, pauldronsTier: 3, headgearStyle: 'circlet', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Astral Night', values: { colorway: 'astral_twilight', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'mage_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Woodland Mystic', values: { colorway: 'emerald_grove', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'none', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['elven_crystal_staff', 'arcane_spellbook_tome', 'sylvan_mana_potion', 'elven_sanctum_spire'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHoodShell,
        mountPivotAtLocal, makeBonePivot, bindAutoSkinByAxis,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidScarf,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moon_sylvan', 'emerald_grove', 'astral_twilight'], 'moon_sylvan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['circlet', 'mage_hood', 'none'], 'circlet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        moon_sylvan: { robe: '#2F5FA8', trim: '#EEF4FA', scarf: '#3B7AD9', leather: '#52392A', dark: '#282E3A', metal: '#D4A24C', skin: '#F6CEB4', hair: '#DCD6E8', gem: '#00E5FF', blush: '#FF8A80', parchment: '#EFE3C8' },
        emerald_grove: { robe: '#2F7A52', trim: '#F2ECD8', scarf: '#4AA16B', leather: '#5A3A22', dark: '#272E2B', metal: '#E0B24F', skin: '#F4C6A8', hair: '#E3C98D', gem: '#66FF99', blush: '#FF8A80', parchment: '#EFE3C8' },
        astral_twilight: { robe: '#3B2D6E', trim: '#C9C4E8', scarf: '#6347B0', leather: '#352A3F', dark: '#1F2230', metal: '#B8C4D0', skin: '#F0C8B8', hair: '#3B3454', gem: '#FF3B6B', blush: '#FF8A80', parchment: '#E8DEC6' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.moon_sylvan;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.218 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.33 * S * buildWidth,
        torsoD: 0.236 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.455 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.19 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_elf_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_elf_blush', 'organic_skin', { color: pal.blush, roughness: 0.50, metalness: 0.01 });
    const matRobe = makeMat('mat_elf_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_elf_trim', 'primary_surface', { color: pal.trim, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarf = makeMat('mat_elf_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_elf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matDark = makeMat('mat_elf_dark', 'secondary_trim', { color: pal.dark, roughness: 0.88, metalness: 0.04 });
    const matMetal = makeMat('mat_elf_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_elf_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matParchment = makeMat('mat_elf_parchment', 'wood_natural', { color: pal.parchment, roughness: 0.84, metalness: 0.02 });
    const matGem = makeMat('mat_elf_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_elf_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', { bgColor: pal.robe, primaryColor: pal.metal, accentColor: gemHex, transparentBg: false });
    }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.25, nightEmissive: gemHex, nightEmissiveIntensity: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moon_sylvan;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_elf_robe) matByName.mat_elf_robe.color.set(p.robe);
        if (matByName.mat_elf_trim) matByName.mat_elf_trim.color.set(p.trim);
        if (matByName.mat_elf_scarf) matByName.mat_elf_scarf.color.set(p.scarf);
        if (matByName.mat_elf_leather) matByName.mat_elf_leather.color.set(p.leather);
        if (matByName.mat_elf_metal) matByName.mat_elf_metal.color.set(p.metal);
        if (matByName.mat_elf_hair) matByName.mat_elf_hair.color.set(p.hair);
        if (matByName.mat_elf_gem) {
            matByName.mat_elf_gem.color.set(g);
            setDayEmissive(matByName.mat_elf_gem, g, 0.30);
            setNightEmissive(matByName.mat_elf_gem, g, 1.45);
        }
        if (matByName.mat_elf_crest_decal) {
            setNightEmissive(matByName.mat_elf_crest_decal, g, 0.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matRobe);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matTrim));
    trunk.torsoPivot.add(torsoMesh);

    const robeGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('mage_robe_tunic', robeGeo, matRobe)));
    robeGeo.dispose();

    const mantleGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.66, L.torsoH * 0.95, {
        isTrimBand: true, clearance: 0.010 * S, thickness: 0.014 * S
    });
    const mantleMesh = markNamedPart(makeMesh('mage_shoulder_mantle', mantleGeo, matTrim));
    mantleMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(mantleMesh);
    mantleGeo.dispose();

    const sashGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('mage_waist_sash', sashGeo, matLeather)));
    sashGeo.dispose();

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0, 0.005 * S);
    const broochRingGeo = makeLatheProfile([[0, -0.010 * S], [0.034 * S, -0.010 * S], [0.038 * S, 0], [0.030 * S, 0.012 * S], [0, 0.012 * S]], 16);
    const broochRing = makeMesh('chest_brooch_frame', broochRingGeo, matMetal);
    broochRing.rotation.x = Math.PI * 0.5;
    broochRing.position.set(broochPos[0], trunk.toUpperTorsoY(broochPos[1]), broochPos[2]);
    trunk.upperTorsoHost.add(broochRing);
    broochRingGeo.dispose();

    const broochGemGeo = makeRoundedBox(0.030 * S, 0.036 * S, 0.020 * S, 0.008 * S, 2, 2.2);
    const broochGem = makeMesh('chest_brooch_gem', broochGemGeo, matGem, false);
    broochGem.position.set(broochPos[0], trunk.toUpperTorsoY(broochPos[1]), broochPos[2] + 0.010 * S);
    trunk.upperTorsoHost.add(broochGem);
    broochGemGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.064 * S, 0.052 * S, 0.020 * S, 0.010 * S, 2, 2.5);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.016 * S, 0.006 * S, 2, 2.2);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Hero Asymmetry 1: Diagonal arcane bandolier + 2 mana vials
    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [-L.shoulderHalfW * 0.58, L.torsoH * 0.90, 0.04 * S],
        [L.torsoW * 0.44, 0.11 * S, 0.04 * S],
        { mode: 'cross_chest', inBackMountSpace: false, clearance: 0.018 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S }
    );
    trunk.torsoPivot.add(makeMesh('arcane_bandolier_strap', strapGeo, matLeather));
    strapGeo.dispose();

    for (const [idx, frac] of [0.36, 0.54].entries()) {
        const vialY = L.torsoH * (0.24 + frac * 0.56);
        const vialAng = -0.45 + frac * 0.85;
        const vPos = torsoSpec.evalOuterSurfaceAt(vialY, vialAng, 0.020 * S);
        const vialGeo = makeLatheProfile([
            [0, -0.024 * S], [0.012 * S, -0.022 * S], [0.013 * S, 0.010 * S], [0.007 * S, 0.018 * S], [0.009 * S, 0.024 * S], [0, 0.024 * S]
        ], 10);
        const vialMesh = makeMesh(`bandolier_vial_${idx + 1}`, vialGeo, matGem, false);
        vialMesh.position.set(vPos[0], vPos[1], vPos[2]);
        vialMesh.rotation.z = -0.35;
        trunk.torsoPivot.add(vialMesh);
        vialGeo.dispose();
    }

    // Hero Asymmetry 2: Left-hip spell satchel + rolled scroll
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, Math.PI * 0.44, 0.022 * S);
    const pouchGeo = makeRoundedBox(0.062 * S, 0.088 * S, 0.082 * S, 0.016 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('hip_spell_pouch', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], 0.015 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.016 * S, 0.022 * S, 0.024 * S, 0.004 * S, 2, 2.5);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matMetal);
    pouchClasp.position.set(pouchPos[0] + 0.032 * S, 0.022 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const scrollGeo = makeLatheProfile([[0, -0.052 * S], [0.016 * S, -0.052 * S], [0.016 * S, 0.052 * S], [0, 0.052 * S]], 12);
    const scrollMesh = makeMesh('hip_spell_scroll', scrollGeo, matParchment);
    scrollMesh.rotation.x = Math.PI * 0.5;
    scrollMesh.position.set(pouchPos[0] + 0.012 * S, 0.068 * S, pouchPos[2]);
    trunk.hipsPivot.add(scrollMesh);
    scrollGeo.dispose();

    // Back-view focal anchor: Gilded back medallion with elven filigree canvas decal
    const backMedPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, Math.PI, 0.008 * S);
    const rMedallion = 0.068 * S;
    const medGeo = makeLatheProfile([[0, -0.012 * S], [rMedallion, -0.012 * S], [rMedallion * 1.04, 0], [rMedallion * 0.94, 0.014 * S], [0, 0.014 * S]], 20);
    const backMedallion = markNamedPart(makeMesh('back_filigree_medallion', medGeo, matMetal));
    backMedallion.rotation.x = -Math.PI * 0.5;
    backMedallion.position.set(backMedPos[0], trunk.toUpperTorsoY(backMedPos[1]), backMedPos[2]);
    trunk.upperTorsoHost.add(backMedallion);
    medGeo.dispose();

    const decalD = rMedallion * 1.65;
    mountSurfaceDecal('back_crest_decal', backMedallion, matCrestDecal, [decalD, decalD], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: trunk.upperTorsoHost
    });

    // Soft-skinned split mage robe coattail on hipsPivot (Bone -> Bone)
    const robePivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.05 * S, -(L.torsoD * 0.5 + 0.020 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 35], z: [-16, 16] }
    });
    const robeTailGeo = makeSubdividedSheet(0.32 * S * buildWidth, 0.48 * S, 0.016 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.72, bottomWidthRatio: 1.26, curveZ: -0.055 * S, wrapCurvX: 1.05, pleatAmp: 0.010 * S, pleatCount: 4, centered: false
    });
    const robeTailRig = bindAutoSkinByAxis('mage_robe_coattail', robeTailGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robePivot
    });
    robeTailRig.mesh.receiveShadow = false;
    for (const b of robeTailRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 40], z: [-18, 18] } });
    }
    robeTailGeo.dispose();

    // Neck bridge + sculpted high collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.060 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.082 * S, 0.022 * S], [0.078 * S, 0.044 * S], [0.066 * S, 0.042 * S], [0.060 * S, 0.010 * S], [0, 0.010 * S]
    ], 18);
    const collarMesh = makeMesh('mage_neck_collar', collarGeo, matTrim);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Head, pointed elven ears, eyes, blush, 3D facial features & hair
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 86, -4, -0.010 * S);
        const earPts = [
            [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]],
            [earBase[0] + sgn * 0.062 * S, earBase[1] + L.headH * 0.46 + 0.016 * S, earBase[2] - 0.032 * S],
            [earBase[0] + sgn * 0.125 * S, earBase[1] + L.headH * 0.46 + 0.046 * S, earBase[2] - 0.072 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.026 * S, 0.019 * S, 0.004 * S], 10, 10, {
            profile: 'blade_lock', aspect: 0.55, widthHint: [0, 1, 0], capEnds: true
        });
        trunk.headPivot.add(markNamedPart(makeMesh(`elf_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        if (side === 'l') {
            const cuffGeo = new THREE.TorusGeometry(0.017 * S, 0.0045 * S, 8, 12);
            const earCuff = makeMesh('elf_ear_cuff_l', cuffGeo, matMetal);
            earCuff.position.set(earPts[1][0], earPts[1][1], earPts[1][2]);
            earCuff.rotation.set(0.2, 0.5, 0.4);
            trunk.headPivot.add(earCuff);
            cuffGeo.dispose();
        }
    }

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'star',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.010 * S, 0.006 * S, 2, 2.2);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle, accentColor: gemHex
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle !== 'mage_hood',
        underHelmet: headgearStyle === 'mage_hood'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'circlet') {
        const bandPts = [];
        for (let i = -4; i <= 4; i++) {
            const p = evalVinylHeadPoint(L.headH, i * 19, 25 - Math.abs(i) * 1.8, 0.012 * S);
            bandPts.push([p[0], p[1] + L.headH * 0.46, p[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.009 * S, 18, 8, { profile: 'd_trim', aspect: 1.4, normalHint: [0, 1, 0], capEnds: true });
        trunk.headPivot.add(markNamedPart(makeMesh('elven_circlet_band', bandGeo, matMetal)));
        bandGeo.dispose();

        const crestPt = evalVinylHeadPoint(L.headH, 0, 27, 0.018 * S);
        const crestGeo = makeRoundedBox(0.032 * S, 0.044 * S, 0.018 * S, 0.006 * S, 2, 2.2);
        const crestMesh = makeMesh('elven_circlet_crest', crestGeo, matMetal);
        crestMesh.position.set(crestPt[0], crestPt[1] + L.headH * 0.46 + 0.010 * S, crestPt[2]);
        crestMesh.rotation.z = Math.PI * 0.25;
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        const cGemGeo = makeRoundedBox(0.018 * S, 0.024 * S, 0.014 * S, 0.005 * S, 2, 2.2);
        const cGem = makeMesh('elven_circlet_gem', cGemGeo, matGem, false);
        cGem.position.set(crestPt[0], crestPt[1] + L.headH * 0.46 + 0.010 * S, crestPt[2] + 0.008 * S);
        trunk.headPivot.add(cGem);
        cGemGeo.dispose();
    } else if (headgearStyle === 'mage_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 56, browPeak: 0.022 * S, browOverhang: 0.028 * S, tailLength: 0.16 * S
        });
        const hoodMesh = markNamedPart(makeMesh('mage_deep_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const peakPt = evalVinylHeadPoint(L.headH, 0, 44, 0.056 * S);
        const pinGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.016 * S, 0.005 * S, 2, 2.2);
        const pinMesh = makeMesh('hood_brow_emblem', pinGeo, matMetal);
        pinMesh.position.set(peakPt[0], peakPt[1] + L.headH * 0.46, peakPt[2]);
        pinMesh.rotation.z = Math.PI * 0.25;
        trunk.headPivot.add(pinMesh);
        pinGeo.dispose();
    }

    // Arms, flared mage sleeves, gilded cuffs, mitten hands & optional leaf pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.047 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.88, clearance: 0.015 * S, flareTop: 0.008 * S, flareBot: 0.026 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`mage_sleeve_${side}`, sleeveCuffGeo, matTrim));
        sleeveCuffGeo.dispose();

        const wristTrimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.78, yEndFrac: 0.92, clearance: 0.022 * S, flareTop: 0.022 * S, flareBot: 0.028 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_gold_trim_${side}`, wristTrimGeo, matMetal));
        wristTrimGeo.dispose();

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
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.76 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matMetal);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const pGemGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.020 * S, 0.006 * S, 2, 2.2);
                const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
                pGem.position.set(sgn * (pW * 0.44), 0.044 * S, 0);
                pPivot.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    // Arcane halo spinner (active at pauldronsTier >= 2, levitating VFX ring behind shoulders)
    if (pauldronsTier >= 2) {
        const haloPivot = mountPivotAtLocal('halo_pivot', trunk.upperTorsoHost, [
            0, trunk.toUpperTorsoY(L.torsoH * 0.92), -(L.torsoD * 0.5 + 0.095 * S)
        ], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 10, spinAxis: 'z' }
        });
        const rHalo = (pauldronsTier >= 3 ? 0.21 : 0.16) * S;
        const ringGeo = new THREE.TorusGeometry(rHalo, 0.0085 * S, 8, 28);
        const haloRing = markNamedPart(makeMesh('arcane_halo_ring', ringGeo, matMetal, false));
        haloRing.userData.allowFloat = true;
        haloPivot.add(haloRing);
        ringGeo.dispose();

        const gemCount = pauldronsTier >= 3 ? 6 : 4;
        for (let i = 0; i < gemCount; i++) {
            const ang = (i / gemCount) * Math.PI * 2;
            const runeGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.012 * S, 0.005 * S, 2, 2.2);
            const runeNode = makeMesh(`halo_rune_${i + 1}`, runeGeo, matGem, false);
            runeNode.position.set(Math.cos(ang) * rHalo, Math.sin(ang) * rHalo, 0);
            runeNode.rotation.z = ang + Math.PI * 0.25;
            runeNode.userData.allowFloat = true;
            haloPivot.add(runeNode);
            runeGeo.dispose();
        }
    }

    // Legs & elven boots (tightened lower-body limits for mage robes)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matDark, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.055 * S, rEnd: 0.047 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-28, 28], y: [-18, 18], z: [-16, 16] } };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matDark, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Flowing asymmetric elven scarf (called AFTER outer robe, mantle & sash shells)
    buildHumanoidScarf(torsoSpec, trunk, matScarf, { scale: S, side: 'r', tasselMat: matMetal });

    // Standard & role-specific sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.03 * S, 0.02 * S, pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-(L.shoulderHalfW * 0.85), trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), 0.01 * S], [0, 0, 0], {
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