// Asset: skeleton_warrior | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Undead Skeleton Warrior with Exposed Ribcage, Armored Cuirass, Articulated Pauldrons & Soulfire Core

export const meta = {
    id: 'skeleton_warrior',
    name: 'Skeleton Warrior',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'skeleton', 'undead', 'warrior', 'knight', 'dungeon', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_iron', options: ['crypt_iron', 'cursed_gold', 'frost_lich'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'war_helm', options: ['bare_skull', 'war_helm', 'crowned_helm'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crypt Sentinel', values: { colorway: 'crypt_iron', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'war_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Risen Footman', values: { colorway: 'crypt_iron', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'bare_skull', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dread Warlord', values: { colorway: 'cursed_gold', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'crowned_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Soulfire Revenant', values: { colorway: 'frost_lich', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'crowned_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bone Marauder', values: { colorway: 'cursed_gold', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 3, headgearStyle: 'bare_skull', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rusty_broad_sword', 'iron_round_shield', 'dungeon_skull_banner', 'crypt_stone_sarcophagus'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidCape,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_iron', 'cursed_gold', 'frost_lich'], 'crypt_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['bare_skull', 'war_helm', 'crowned_helm'], 'war_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crypt_iron: { bone: '#EAE2CE', boneDark: '#363230', armor: '#525964', metal: '#B8C4D0', cloth: '#8E2C3A', leather: '#523624', soul: '#39FF88' },
        cursed_gold: { bone: '#E4D8BE', boneDark: '#3B3027', armor: '#463F3A', metal: '#D4A24C', cloth: '#542A5E', leather: '#432B1D', soul: '#FF9E2C' },
        frost_lich: { bone: '#DAE6F0', boneDark: '#263242', armor: '#425970', metal: '#9EC5E6', cloth: '#25486B', leather: '#2C3340', soul: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crypt_iron;
    const soulHex = resolveHex(accentColor, pal.soul);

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
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matBone = makeMat('mat_skel_bone', 'organic_skin', { color: pal.bone, roughness: 0.48, metalness: 0.02, microKind: 'horn_bone', aoBottom: 0.72 });
    const matBoneDark = makeMat('mat_skel_bone_dark', 'stone_mineral', { color: pal.boneDark, roughness: 0.86, metalness: 0.04 });
    const matArmor = makeMat('mat_skel_armor', 'primary_surface', { color: pal.armor, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matMetal = makeMat('mat_skel_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matCloth = makeMat('mat_skel_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_skel_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matSoul = makeMat('mat_skel_soul', 'emissive_core', {
        color: soulHex, roughness: 0.12, metalness: 0.10,
        emissive: soulHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: soulHex, dayEmissiveIntensity: 0.35, nightEmissive: soulHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_skel_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.bone;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, w * 0.19, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(w * 0.40, h * 0.56, w * 0.20, h * 0.14);
        ctx.fillStyle = pal.boneDark;
        ctx.beginPath();
        ctx.arc(w * 0.43, h * 0.44, w * 0.045, 0, Math.PI * 2);
        ctx.arc(w * 0.57, h * 0.44, w * 0.045, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.boneDark;
        ctx.lineWidth = w * 0.03;
        ctx.beginPath();
        ctx.moveTo(w * 0.45, h * 0.60);
        ctx.lineTo(w * 0.45, h * 0.70);
        ctx.moveTo(w * 0.55, h * 0.60);
        ctx.lineTo(w * 0.55, h * 0.70);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_iron;
        const g = rHex(applied.accentColor, p.soul);
        if (matByName.mat_skel_bone) matByName.mat_skel_bone.color.set(p.bone);
        if (matByName.mat_skel_bone_dark) matByName.mat_skel_bone_dark.color.set(p.boneDark);
        if (matByName.mat_skel_armor) matByName.mat_skel_armor.color.set(p.armor);
        if (matByName.mat_skel_metal) matByName.mat_skel_metal.color.set(p.metal);
        if (matByName.mat_skel_cloth) matByName.mat_skel_cloth.color.set(p.cloth);
        if (matByName.mat_skel_leather) matByName.mat_skel_leather.color.set(p.leather);
        if (matByName.mat_skel_soul) {
            matByName.mat_skel_soul.color.set(g);
            setDayEmissive(matByName.mat_skel_soul, g, 0.35);
            setNightEmissive(matByName.mat_skel_soul, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matBone));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const frontTassetGeo = makeCurvedPatch(0.15 * S * buildWidth, 0.14 * S, 0.016 * S, 1.8 / S, 0.5 / S, { oval: 0.25 });
    const frontTasset = makeMesh('pelvis_tasset_front', frontTassetGeo, matCloth);
    frontTasset.position.set(0, -0.025 * S, pelvisD * 0.5 + 0.014 * S);
    trunk.hipsPivot.add(frontTasset);
    frontTassetGeo.dispose();

    const backTassetGeo = makeCurvedPatch(0.16 * S * buildWidth, 0.13 * S, 0.016 * S, 1.6 / S, 0.4 / S, { oval: 0.25 });
    const backTasset = makeMesh('pelvis_tasset_back', backTassetGeo, matCloth);
    backTasset.rotation.y = Math.PI;
    backTasset.position.set(0, -0.02 * S, -(pelvisD * 0.5 + 0.014 * S));
    trunk.hipsPivot.add(backTasset);
    backTassetGeo.dispose();

    const pouchGeo = makeRoundedBox(0.068 * S, 0.088 * S, 0.056 * S, 0.014 * S, 2, 2.4);
    const hipPouch = markNamedPart(makeMesh('hip_pouch_r', pouchGeo, matLeather));
    hipPouch.position.set(-(pelvisW * 0.5 + 0.022 * S), 0.035 * S, 0.02 * S);
    hipPouch.rotation.z = -0.14;
    trunk.hipsPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchClasp = makeMesh('hip_pouch_clasp_r', makeRoundedBox(0.026 * S, 0.024 * S, 0.014 * S, 0.004 * S, 2, 2.5), matMetal, false);
    pouchClasp.position.set(-(pelvisW * 0.5 + 0.052 * S), 0.042 * S, 0.02 * S);
    trunk.hipsPivot.add(pouchClasp);

    const sheathRing = makeMesh('hip_sheath_ring_l', new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 14), matMetal, false);
    sheathRing.rotation.y = Math.PI * 0.5;
    sheathRing.position.set(pelvisW * 0.5 + 0.018 * S, 0.025 * S, -0.015 * S);
    trunk.hipsPivot.add(sheathRing);

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matBoneDark));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.44, { clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.020 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matCloth)));
    tunicGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ribY = (0.19 + i * 0.068) * S;
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - 0.017 * S, ribY + 0.017 * S, {
            isTrimBand: true, clearance: 0.011 * S, thickness: 0.012 * S, registerLayer: false
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh(`rib_arc_${i + 1}`, ribGeo, matBone)));
        ribGeo.dispose();
    }

    const chestPlateGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.54, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S });
    const chestPlate = markNamedPart(makeMesh('char_chest_plate', chestPlateGeo, matArmor));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    chestPlateGeo.dispose();

    mountSurfaceDecal('chest_crest_decal', chestPlate, matCrestDecal, [0.095 * S, 0.095 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto',
        offsetUV: [0, 0.018 * S], parent: trunk.upperTorsoHost
    });

    const coreAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.76, 0, 0.004 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [coreAnchor[0], trunk.toUpperTorsoY(coreAnchor[1]), coreAnchor[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const coreBezel = makeMesh('chest_core_bezel', makeRoundedBox(0.066 * S, 0.066 * S, 0.018 * S, 0.012 * S, 2, 2.4), matMetal, false);
    coreBezel.rotation.z = Math.PI * 0.25;
    corePivot.add(coreBezel);
    const coreGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
    const coreGem = markNamedPart(makeMesh('chest_soul_core', coreGemGeo, matSoul, false));
    coreGem.position.z = 0.008 * S;
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const vy = (0.14 + i * 0.075) * S;
        const backPt = torsoSpec.evalOuterSurfaceAt(vy, Math.PI, -0.002 * S);
        const vert = makeMesh(`spine_vertebra_${i + 1}`, makeRoundedBox(0.042 * S, 0.036 * S, 0.038 * S, 0.012 * S, 2, 2.4), matBone);
        vert.position.set(backPt[0], backPt[1], backPt[2]);
        trunk.torsoPivot.add(vert);
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.102 * S, 0, 0.003 * S);
    const buckleFrame = makeMesh('char_belt_buckle', makeRoundedBox(0.062 * S, 0.054 * S, 0.024 * S, 0.009 * S, 2, 2.5), matMetal, false);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);

    const buckleGem = makeMesh('char_belt_gem', makeRoundedBox(0.024 * S, 0.024 * S, 0.012 * S, 0.005 * S, 2, 2.5), matSoul, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(buckleGem);

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.58, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.12 * S, -1.15, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.010 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S
    });
    const bandolier = markNamedPart(makeMesh('bandolier_strap', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolier);
    bandolierGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, 0.36, 0.016 * S);
    const bandolierClasp = makeMesh('bandolier_clasp', makeRoundedBox(0.036 * S, 0.028 * S, 0.014 * S, 0.005 * S, 2, 2.5), matMetal, false);
    bandolierClasp.position.set(claspPos[0], claspPos[1], claspPos[2]);
    bandolierClasp.rotation.set(0, 0.36, -0.58);
    trunk.torsoPivot.add(bandolierClasp);

    const gorgetGeo = makeLatheProfile([
        [0.068 * S, 0], [0.118 * S, 0.004 * S], [0.126 * S, 0.024 * S],
        [0.095 * S, 0.046 * S], [0.068 * S, 0.042 * S], [0.068 * S, 0]
    ], 16, [1.06 * buildWidth, 1.0, 0.96]);
    const gorget = markNamedPart(makeMesh('collar_gorget', gorgetGeo, matArmor));
    gorget.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.036 * S), 0);
    trunk.upperTorsoHost.add(gorget);
    gorgetGeo.dispose();

    const rNeck = 0.054 * S;
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(rNeck, rNeck * 1.08, 0.11 * S, 12), matBone);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matBone));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.072 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const socketGeo = new THREE.SphereGeometry(rEye * 1.24, 12, 10);
        socketGeo.scale(1.06, 0.94, 0.55);
        const eyeSocket = makeMesh(`eye_socket_${tag}`, socketGeo, matBoneDark, false);
        snapToSurface(eyeSocket, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.34 });
        socketGeo.dispose();

        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye * 0.72, irisColor: soulHex, scleraColor: pal.boneDark,
            pupilShape: 'slit', highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.boneDark, skinMat: matBoneDark
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.16 });

        const cheekPt = evalVinylHeadPoint(L.headH, sgn * 38, -22, 0.006 * S);
        const cheek = makeMesh(`cheekbone_${tag}`, makeRoundedBox(0.056 * S, 0.036 * S, 0.034 * S, 0.012 * S, 2, 2.4), matBone, false);
        cheek.position.set(cheekPt[0], L.headH * 0.46 + cheekPt[1], cheekPt[2]);
        cheek.rotation.y = sgn * 0.55;
        trunk.headPivot.add(cheek);
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matBone, nose: matBoneDark, lip: matBoneDark, teeth: matBone
    }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    for (let i = -1; i <= 1; i++) {
        const toothPt = evalVinylHeadPoint(L.headH, i * 10, -34, 0.006 * S);
        const tooth = makeMesh(`jaw_tooth_${i + 2}`, makeRoundedBox(0.022 * S, 0.030 * S, 0.018 * S, 0.005 * S, 2, 2.4), matBone, false);
        tooth.position.set(toothPt[0], L.headH * 0.46 + toothPt[1], toothPt[2]);
        tooth.rotation.y = i * 0.16;
        trunk.headPivot.add(tooth);
    }

    if (headgearStyle === 'bare_skull') {
        const staplePt = evalVinylHeadPoint(L.headH, -28, 36, 0.006 * S);
        const staplePlate = markNamedPart(makeMesh('skull_repair_plate', makeRoundedBox(0.068 * S, 0.032 * S, 0.014 * S, 0.005 * S, 2, 2.5), matArmor, false));
        staplePlate.position.set(staplePt[0], L.headH * 0.46 + staplePt[1], staplePt[2]);
        staplePlate.rotation.set(-0.55, -0.45, 0.25);
        trunk.headPivot.add(staplePlate);

        const browPt = evalVinylHeadPoint(L.headH, 0, 22, 0.008 * S);
        const browRidge = makeMesh('skull_brow_ridge', makeRoundedBox(0.18 * S, 0.028 * S, 0.032 * S, 0.010 * S, 2, 2.4), matBone, false);
        browRidge.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        trunk.headPivot.add(browRidge);
    } else {
        const helmCfg = {
            style: 'combat_helm',
            expand: 1.07,
            crownExpand: 1.09,
            sideExpand: 1.08,
            backExpand: 1.08,
            wallThick: 0.020 * S,
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 18,
            faceBotElevDeg: -36,
            chinGuard: false,
            browOverhang: 0.018 * S,
            napeFlare: 0.016 * S
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('warrior_helmet', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crestPts = [
            evalVinylHeadPoint(L.headH, 0, 24, 0.030 * S),
            evalVinylHeadPoint(L.headH, 0, 62, 0.044 * S),
            evalVinylHeadPoint(L.headH, 180, 62, 0.042 * S),
            evalVinylHeadPoint(L.headH, 180, 12, 0.032 * S)
        ].map(([x, y, z]) => [x, L.headH * 0.46 + y, z]);
        const crestGeo = makeTaperedTube(crestPts, [0.014 * S, 0.022 * S, 0.020 * S, 0.012 * S], 14, 8, { profile: 'd_trim', widthHint: [1, 0, 0] });
        trunk.headPivot.add(makeMesh('helm_crest_ridge', crestGeo, matMetal));
        crestGeo.dispose();

        for (const sgn of [-1, 1]) {
            const h0 = evalVinylHeadPoint(L.headH, sgn * 76, 36, 0.018 * S);
            const hornPts = [
                [h0[0], L.headH * 0.46 + h0[1], h0[2]],
                [h0[0] + sgn * 0.075 * S, L.headH * 0.46 + h0[1] + 0.045 * S, h0[2] + 0.018 * S],
                [h0[0] + sgn * 0.115 * S, L.headH * 0.46 + h0[1] + 0.125 * S, h0[2] + 0.052 * S]
            ];
            const hornGeo = makeTaperedTube(hornPts, [0.026 * S, 0.018 * S, 0.005 * S], 10, 8);
            trunk.headPivot.add(makeMesh(`helm_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBone));
            hornGeo.dispose();
        }

        if (headgearStyle === 'crowned_helm') {
            const crownBand = markNamedPart(makeMesh('dread_crown_band', new THREE.TorusGeometry(L.headRx * 1.07, 0.014 * S, 8, 22), matMetal));
            crownBand.rotation.x = Math.PI * 0.5;
            crownBand.position.set(0, L.headH * 0.46 + L.headH * 0.29, 0);
            trunk.headPivot.add(crownBand);

            for (const angDeg of [-36, 0, 36]) {
                const rad = (angDeg * Math.PI) / 180;
                const spikeH = angDeg === 0 ? 0.095 * S : 0.068 * S;
                const spGeo = makeFaceted(new THREE.ConeGeometry(0.022 * S, spikeH, 4));
                const spike = makeMesh(`crown_spike_${angDeg + 36}`, spGeo, matMetal);
                spike.position.set(
                    Math.sin(rad) * L.headRx * 1.07,
                    L.headH * 0.46 + L.headH * 0.29 + spikeH * 0.46,
                    Math.cos(rad) * L.headRz * 1.08
                );
                trunk.headPivot.add(spike);
                spGeo.dispose();
            }

            const crownGem = makeMesh('crown_soul_gem', makeRoundedBox(0.028 * S, 0.036 * S, 0.016 * S, 0.006 * S, 2, 2.5), matSoul, false);
            crownGem.position.set(0, L.headH * 0.46 + L.headH * 0.30, L.headRz * 1.12);
            trunk.headPivot.add(crownGem);
        }
    }

    const legLimitScale = roleProfile.limitsScale < 1 ? roleProfile.limitsScale : 0.82;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matBone, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.052 * S, rJoint: 0.044 * S, rEnd: 0.038 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        arm.upperAttachFrame.add(makeMesh(`arm_guard_${side}`, makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.56, yEndFrac: 0.96, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        }), matLeather));
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.86, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        }), matArmor));
        arm.lowerAttachFrame.add(makeMesh(`bracer_trim_${side}`, makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.10, yEndFrac: 0.24, clearance: 0.017 * S, flareTop: 0.006 * S, flareBot: 0.004 * S
        }), matMetal));

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matBone, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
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
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rivet = makeMesh(`pauldron_rivet_${side}`, new THREE.SphereGeometry(0.014 * S, 8, 8), matMetal, false);
            rivet.position.set(sgn * (pW * 0.46), 0.044 * S, 0.02 * S);
            pPivot.add(rivet);

            if (pauldronsTier >= 3) {
                const spGeo = makeFaceted(new THREE.ConeGeometry(0.020 * S, 0.075 * S, 5));
                const spike = makeMesh(`pauldron_spike_${side}`, spGeo, matMetal);
                spike.position.set(sgn * (pW * 0.48), 0.072 * S, 0);
                spike.rotation.z = -sgn * 0.42;
                pPivot.add(spike);
                spGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matBone, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [Math.round(-40 * legLimitScale), Math.round(32 * legLimitScale)], y: [-18, 18], z: [-18, 18] }
        };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        leg.lowerAttachFrame.add(makeMesh(`greave_${side}`, makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.72, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        }), matArmor));

        const kneePad = makeMesh(`knee_pad_${side}`, makeRoundedBox(0.072 * S, 0.068 * S, 0.036 * S, 0.016 * S, 2, 2.4), matMetal);
        kneePad.position.set(0, -0.02 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneePad);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matBoneDark, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (pauldronsTier >= 2) {
        const capeRes = buildHumanoidCape(torsoSpec, trunk, matCloth, {
            scale: S, style: 'full_cape', length: 0.66 * S, flareZ: -0.10 * S, claspMat: matMetal
        });
        if (capeRes && capeRes.mesh) capeRes.mesh.receiveShadow = false;
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.026 * S, 0.025 * S, -0.015 * S], [0.25, 0, 0.14], {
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
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}