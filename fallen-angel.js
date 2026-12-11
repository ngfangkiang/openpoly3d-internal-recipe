// Asset: fallen_angel | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl chibi Fallen Angel with articulated dark-feathered wings, gothic cuirass, asymmetric bandolier, and shattered halo / thorn crown.

export const meta = {
    id: 'fallen_angel',
    name: 'Fallen Angel',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'foldable_wings'],
    sceneTags: ['character', 'fallen_angel', 'dark_fantasy', 'winged', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_seraph', options: ['obsidian_seraph', 'crimson_penitent', 'ashen_exile'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'shattered_halo', options: ['shattered_halo', 'thorn_crown', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Seraph', values: { colorway: 'obsidian_seraph', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'shattered_halo', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Exiled Initiate', values: { colorway: 'ashen_exile', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson Archon', values: { colorway: 'crimson_penitent', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'shattered_halo', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Umbral Awakening', values: { colorway: 'obsidian_seraph', accentColor: '#FF3B6B', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'thorn_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crowned Penitent', values: { colorway: 'ashen_exile', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 3, headgearStyle: 'thorn_crown', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_seraph_greatsword', 'shattered_halo_vfx', 'gothic_cathedral_altar', 'cinder_feather_relic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle, evalVinylHeadPoint,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeBackMountWingChain, buildAvianWingPlumage, bindAutoSkinByAxis,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_seraph', 'crimson_penitent', 'ashen_exile'], 'obsidian_seraph');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['shattered_halo', 'thorn_crown', 'none'], 'shattered_halo');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        obsidian_seraph: {
            armor: '#323846', cloth: '#7E2A38', leather: '#282C34', metal: '#C99A49',
            skin: '#ECD0BE', hair: '#262B36', featherMain: '#2A2F3B', featherCovert: '#3F4656',
            featherTip: '#8E3A4A', ember: '#FF3B6B'
        },
        crimson_penitent: {
            armor: '#4A2530', cloth: '#302A34', leather: '#382622', metal: '#C68B45',
            skin: '#F0CBB4', hair: '#302320', featherMain: '#38222B', featherCovert: '#5A313E',
            featherTip: '#C68B45', ember: '#FF9E2C'
        },
        ashen_exile: {
            armor: '#4B5260', cloth: '#2E3A4E', leather: '#2C313A', metal: '#A8B4C2',
            skin: '#E8CEC0', hair: '#565E6C', featherMain: '#3A414E', featherCovert: '#596374',
            featherTip: '#9BA7B6', ember: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_seraph;
    const emberHex = resolveHex(accentColor, pal.ember);
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        scapulaHalfW: 0.072 * S * buildWidth,
        humerusLen: 0.27 * S,
        radiusLen: 0.33 * S,
        manusLen: 0.35 * S,
        rHalo: 0.175 * S
    });

    const matSkin = makeMat('mat_fa_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_fa_blush', 'organic_skin', { color: '#E8968E', roughness: 0.48, metalness: 0.0 });
    const matCloth = makeMat('mat_fa_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_fa_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matArmor = makeMat('mat_fa_armor', 'primary_surface', { color: pal.armor, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86, hdrClearcoat: 0.30 });
    const matMetal = makeMat('mat_fa_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.38 });
    const matHair = makeMat('mat_fa_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matFeatherMain = makeMat('mat_fa_feather_main', 'cloth_accent', { color: pal.featherMain, roughness: 0.66, metalness: 0.06, aoBottom: 0.74 });
    const matFeatherCovert = makeMat('mat_fa_feather_covert', 'secondary_trim', { color: pal.featherCovert, roughness: 0.60, metalness: 0.08, aoBottom: 0.78 });
    const matFeatherTip = makeMat('mat_fa_feather_tip', 'cloth_accent', { color: pal.featherTip, roughness: 0.56, metalness: 0.12 });
    const matEmber = makeMat('mat_fa_ember', 'emissive_core', {
        color: emberHex, roughness: 0.12, metalness: 0.10,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.38 : 0.28,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.28,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.38,
        nightUseAccent: true
    });

    const chestCrestDecal = makeCanvasDecal('mat_fa_chest_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = emberHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.30);
        ctx.lineTo(cx + w * 0.11, cy);
        ctx.lineTo(cx, cy + h * 0.30);
        ctx.lineTo(cx - w * 0.11, cy);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.032;
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx + sgn * w * 0.13, cy + h * 0.04);
            ctx.quadraticCurveTo(cx + sgn * w * 0.30, cy - h * 0.16, cx + sgn * w * 0.33, cy - h * 0.24);
            ctx.stroke();
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.45,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.16,
        nightEmissive: emberHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_seraph;
        const e = rHex(applied.accentColor, p.ember);
        if (matByName.mat_fa_skin) matByName.mat_fa_skin.color.set(p.skin);
        if (matByName.mat_fa_cloth) matByName.mat_fa_cloth.color.set(p.cloth);
        if (matByName.mat_fa_leather) matByName.mat_fa_leather.color.set(p.leather);
        if (matByName.mat_fa_armor) matByName.mat_fa_armor.color.set(p.armor);
        if (matByName.mat_fa_metal) matByName.mat_fa_metal.color.set(p.metal);
        if (matByName.mat_fa_hair) matByName.mat_fa_hair.color.set(p.hair);
        if (matByName.mat_fa_feather_main) matByName.mat_fa_feather_main.color.set(p.featherMain);
        if (matByName.mat_fa_feather_covert) matByName.mat_fa_feather_covert.color.set(p.featherCovert);
        if (matByName.mat_fa_feather_tip) matByName.mat_fa_feather_tip.color.set(p.featherTip);
        if (matByName.mat_fa_ember) {
            matByName.mat_fa_ember.color.set(e);
            setDayEmissive(matByName.mat_fa_ember, e, 0.28);
            setNightEmissive(matByName.mat_fa_ember, e, 1.38);
        }
        if (matByName.mat_fa_chest_crest) {
            setDayEmissive(matByName.mat_fa_chest_crest, e, 0.16);
            setNightEmissive(matByName.mat_fa_chest_crest, e, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('fa_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, { clearance: 0.013 * S, thickness: 0.015 * S, hemFlare: 0.024 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('fa_surcoat', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.93, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S });
    const cuirassMesh = markNamedPart(makeMesh('fa_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const chestMedallionPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const chestMedallionGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.050 * S, 0.007 * S], [0.044 * S, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const chestMedallion = makeMesh('fa_chest_medallion', chestMedallionGeo, matMetal);
    chestMedallion.rotation.x = Math.PI * 0.5;
    chestMedallion.position.set(chestMedallionPos[0], trunk.toUpperTorsoY(chestMedallionPos[1]), chestMedallionPos[2] - 0.004 * S);
    trunk.upperTorsoHost.add(chestMedallion);
    chestMedallionGeo.dispose();
    mountSurfaceDecal('fa_chest_crest_decal', chestMedallion, chestCrestDecal, [0.078 * S, 0.078 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
    });

    const bandolierStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.45, 0.008 * S);
    const bandolierEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.22, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandolierStart, bandolierEnd, {
        mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('fa_asymmetric_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('fa_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleFrame = makeMesh('fa_belt_buckle', makeRoundedBox(0.064 * S, 0.056 * S, 0.022 * S, 0.009 * S, 2, 2.5), matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);

    const buckleGem = makeMesh('fa_belt_gem', makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), matEmber, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.014 * S);
    trunk.torsoPivot.add(buckleGem);

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.35, 0.012 * S);
    const pouchBody = makeMesh('fa_hip_reliquary_l', makeRoundedBox(0.068 * S, 0.088 * S, 0.052 * S, 0.014 * S, 2, 2.4), matLeather);
    pouchBody.position.set(pouchPos[0], pouchPos[1] - 0.04 * S, pouchPos[2]);
    pouchBody.rotation.set(0, 0.35, 0.14);
    trunk.torsoPivot.add(pouchBody);

    const pouchClasp = makeMesh('fa_hip_reliquary_clasp_l', makeRoundedBox(0.026 * S, 0.030 * S, 0.016 * S, 0.006 * S, 2, 2.5), matMetal);
    pouchClasp.position.set(pouchPos[0] + 0.026 * S, pouchPos[1] - 0.028 * S, pouchPos[2] + 0.012 * S);
    pouchClasp.rotation.set(0, 0.35, 0.14);
    trunk.torsoPivot.add(pouchClasp);

    const tabardPivot = makeBonePivot('tabard_pivot', trunk.hipsPivot, [0, 0.045 * S, -(Math.max(hipSlice.rz, 0.10 * S) + 0.016 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 38], z: [-18, 18] }
    });
    const tabardSheetGeo = makeSubdividedSheet(0.24 * S * buildWidth, 0.42 * S, 0.012 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.18,
        curveZ: -0.045 * S, wrapCurvX: 1.1, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const tabardRig = bindAutoSkinByAxis('fa_rear_tabard', tabardSheetGeo, matCloth, {
        boneCount: 2, bonePrefix: 'tabard', axis: 'y', invert: true, parent: tabardPivot
    });
    tabardSheetGeo.dispose();
    for (const b of tabardRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 35], z: [-16, 16] } });
    }

    const frontTasset = makeMesh('fa_front_tasset', makeRoundedBox(0.115 * S, 0.24 * S, 0.016 * S, 0.006 * S, 2, 2.3, 0.82), matCloth);
    frontTasset.position.set(0, -0.075 * S, hipSlice.rz + 0.022 * S);
    frontTasset.rotation.x = -0.09;
    trunk.hipsPivot.add(frontTasset);

    const tassetTrim = makeMesh('fa_front_tasset_trim', makeRoundedBox(0.088 * S, 0.026 * S, 0.020 * S, 0.005 * S, 2, 2.5), matMetal);
    tassetTrim.position.set(0, -0.178 * S, hipSlice.rz + 0.032 * S);
    tassetTrim.rotation.x = -0.09;
    trunk.hipsPivot.add(tassetTrim);

    const neckCollarGeo = makeLatheProfile([
        [0, 0], [0.082 * S, 0], [0.092 * S, 0.018 * S], [0.086 * S, 0.044 * S], [0.068 * S, 0.044 * S], [0.064 * S, 0.012 * S], [0, 0.012 * S]
    ], 18);
    const neckCollar = makeMesh('fa_gorget_collar', neckCollarGeo, matMetal);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    neckCollarGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.062 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('fa_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: emberHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(0.022 * L.headH, 10, 8);
        blushGeo.scale(1.4, 0.72, 0.35);
        const blushMesh = makeMesh(`fa_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.001 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, { hasAhoge: false });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'shattered_halo') {
        const haloPivot = markNamedPart(makeBonePivot('halo_pivot', trunk.headPivot, [0, L.headH * 1.06, -0.02 * S], {
            role: 'halo_float', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-360, 360], z: [-18, 18] },
            idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 0.85 }
        }));
        const haloTilt = makeOffsetGroup(haloPivot, 'halo_tilt_offset', { rot: [0.14, 0, -0.18], pos: [0.02 * S, 0, 0] });
        const arcSpecs = [
            { a0: 0.18, a1: 2.05, dy: 0.0, dr: 0.0, tag: 'a' },
            { a0: 2.38, a1: 4.10, dy: 0.018 * S, dr: 0.012 * S, tag: 'b' },
            { a0: 4.48, a1: 5.95, dy: -0.012 * S, dr: 0.008 * S, tag: 'c' }
        ];
        for (const arc of arcSpecs) {
            const pts = [];
            const steps = 8;
            for (let i = 0; i <= steps; i++) {
                const a = arc.a0 + (arc.a1 - arc.a0) * (i / steps);
                const rad = L.rHalo + arc.dr;
                pts.push([Math.cos(a) * rad, arc.dy, Math.sin(a) * rad]);
            }
            const segGeo = makeTaperedTube(pts, [0.009 * S, 0.015 * S, 0.015 * S, 0.009 * S], 10, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
            const segMesh = makeMesh(`fa_halo_arc_${arc.tag}`, segGeo, matMetal);
            segMesh.userData.allowFloat = true;
            haloTilt.add(segMesh);
            segGeo.dispose();

            const tipA = makeMesh(`fa_halo_ember_${arc.tag}`, makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)), matEmber, false);
            tipA.position.set(pts[0][0], pts[0][1], pts[0][2]);
            tipA.userData.allowFloat = true;
            haloTilt.add(tipA);
        }
    } else if (headgearStyle === 'thorn_crown') {
        const crownBandPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (360 * i) / 16;
            const p = evalVinylHeadPoint(L.headH, az, 46, 0.016 * S);
            crownBandPts.push([p[0], p[1] + L.headH * 0.46, p[2]]);
        }
        const crownGeo = makeTaperedTube(crownBandPts, 0.012 * S, 24, 8, { closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('fa_thorn_crown_band', crownGeo, matArmor)));
        crownGeo.dispose();

        const thornAngles = [-68, -28, 12, 52, 108, -116, 165];
        for (let i = 0; i < thornAngles.length; i++) {
            const az = thornAngles[i];
            const base = evalVinylHeadPoint(L.headH, az, 46, 0.012 * S);
            const tip = evalVinylHeadPoint(L.headH, az + (i % 2 === 0 ? 8 : -8), 64 + (i % 3) * 5, 0.052 * S);
            const tGeo = makeTaperedTube([
                [base[0], base[1] + L.headH * 0.46, base[2]],
                [tip[0], tip[1] + L.headH * 0.46, tip[2]]
            ], [0.011 * S, 0.0025 * S], 6, 6);
            trunk.headPivot.add(makeMesh(`fa_crown_thorn_${i + 1}`, tGeo, i % 3 === 0 ? matMetal : matArmor));
            tGeo.dispose();
        }
    }

    const wingHubBone = markNamedPart(makeBonePivot('wing_hub_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.68), -L.torsoD * 0.45], {
        role: 'wing_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 12] }
    }));

    const dorsalPlate = makeMesh('fa_dorsal_spine_plate', makeRoundedBox(0.16 * S, 0.20 * S, 0.055 * S, 0.016 * S, 2, 2.5), matArmor);
    dorsalPlate.position.set(0, 0, -0.015 * S);
    wingHubBone.add(dorsalPlate);

    const dorsalTrim = makeMesh('fa_dorsal_spine_trim', makeRoundedBox(0.068 * S, 0.24 * S, 0.044 * S, 0.012 * S, 2, 2.5), matMetal);
    dorsalTrim.position.set(0, 0.01 * S, -0.032 * S);
    wingHubBone.add(dorsalTrim);

    const corePivot = makeBonePivot('core_pivot', wingHubBone, [0, 0.01 * S, -0.058 * S], {
        role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    });
    corePivot.add(makeMesh('fa_dorsal_core_gem', makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)), matEmber, false));

    for (const side of ['l', 'r']) {
        const chain = makeBackMountWingChain(side, wingHubBone, {
            space: 'humanoid_back', wingType: 'avian', scale: S,
            scapulaHalfW: L.scapulaHalfW,
            humerusLength: L.humerusLen, radiusLength: L.radiusLen, manusLength: L.manusLen,
            foldAmount: 0.14
        });
        const sgn = chain.sgn;

        const wingBrace = makeMesh(`fa_wing_brace_${side}`, makeRoundedBox(0.072 * S, 0.068 * S, 0.060 * S, 0.016 * S, 2, 2.5), matMetal);
        wingBrace.position.set(sgn * 0.025 * S, 0.015 * S, 0);
        chain.shoulderHost.add(wingBrace);

        const wingElbowClasp = makeMesh(`fa_wing_elbow_${side}`, makeRoundedBox(0.050 * S, 0.050 * S, 0.046 * S, 0.013 * S, 2, 2.5), matArmor);
        chain.elbowHost.add(wingElbowClasp);

        const wingWristSpur = makeMesh(`fa_wing_spur_${side}`, makeTaperedTube([[0, 0, 0], [sgn * 0.032 * S, 0.062 * S, -0.028 * S]], [0.011 * S, 0.003 * S], 6, 6), matMetal);
        chain.wristHost.add(wingWristSpur);

        buildAvianWingPlumage(chain, {
            primary: matFeatherMain,
            covert: matFeatherCovert,
            secondary: matFeatherMain,
            tip: matFeatherTip,
            frame: matArmor
        }, {
            scale: S,
            style: 'avian_organic',
            scapularCount: 3,
            secondaryCount: 5,
            primaryCount: 5
        });

        addCollider({
            name: `col_wing_${side}`, type: 'box', parentNode: chain.elbowPivot,
            center: [chain.radiusEndLocal[0] * 0.5, chain.radiusEndLocal[1] * 0.5 - 0.12 * S, chain.radiusEndLocal[2] * 0.5],
            halfExtents: [L.radiusLen * 0.62, 0.26 * S, 0.075 * S], layer: 'character'
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCloth, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const gauntletGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`fa_gauntlet_${side}`, gauntletGeo, matArmor));
        gauntletGeo.dispose();

        const wristRingGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.10, yEndFrac: 0.30, clearance: 0.018 * S, flareTop: 0.006 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`fa_gauntlet_trim_${side}`, wristRingGeo, matMetal));
        wristRingGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`fa_pauldron_${side}`, pGeo, matArmor);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrim = makeMesh(`fa_pauldron_trim_${side}`, makeRoundedBox(pW * 0.84, 0.018 * S, 0.026 * S, 0.006 * S, 2, 2.5), matMetal);
            pTrim.position.set(sgn * (pW * 0.36), 0.044 * S, 0);
            pTrim.rotation.z = -sgn * 0.38;
            pPivot.add(pTrim);

            if (pauldronsTier >= 3) {
                const wingFin = makeMesh(`fa_pauldron_crest_${side}`, makeTaperedTube([[0, 0, 0], [sgn * 0.058 * S, 0.088 * S, -0.022 * S]], [0.015 * S, 0.004 * S], 6, 6), matMetal);
                wingFin.position.set(sgn * (pW * 0.28), 0.042 * S, -0.012 * S);
                pPivot.add(wingFin);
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

        const kneeGuard = makeMesh(`fa_knee_guard_${side}`, makeRoundedBox(0.068 * S, 0.072 * S, 0.036 * S, 0.014 * S, 2, 2.5), matArmor);
        kneeGuard.position.set(0, -0.01 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneeGuard);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matArmor, sole: matLeather, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.09 * S, 0.02 * S, -0.02 * S], [0.22, 0, 0], {
        accepts: ['weapon_melee']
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
            wingSpan: Number(((L.scapulaHalfW + L.humerusLen + L.radiusLen + L.manusLen) * 2).toFixed(4))
        }
    });
}