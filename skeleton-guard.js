// Asset: skeleton_guard | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl chibi undead sentinel with sculpted ribcage armor, combat sallet/horned helm, and tiered pauldrons.
// Rig: biped_humanoid (11-joint lite_11 / 15-joint standard_15) with pauldron hinges, skinned cape, and hip sheath socket.

export const meta = {
    id: 'skeleton_guard',
    name: 'Skeleton Guard',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'skeleton', 'guard', 'knight', 'undead', 'dungeon', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_bone', options: ['crypt_bone', 'ashen_sentinel', 'gilded_catacomb'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'iron_sallet', options: ['iron_sallet', 'horned_helm', 'bare_skull'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crypt Guard', values: { colorway: 'crypt_bone', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'iron_sallet', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Risen Scout', values: { colorway: 'crypt_bone', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'bare_skull', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Horned Warden', values: { colorway: 'gilded_catacomb', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'horned_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Soulflame Watch', values: { colorway: 'ashen_sentinel', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'horned_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Catacomb Captain', values: { colorway: 'gilded_catacomb', accentColor: '#3BFF9C', buildWidth: 1.06, pauldronsTier: 3, headgearStyle: 'iron_sallet', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['crypt_bone_halberd', 'iron_tower_shield', 'dungeon_torch_sconce', 'stone_crypt_archway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell, mountPivotAtLocal,
        makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, evalVinylHeadPoint,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_bone', 'ashen_sentinel', 'gilded_catacomb'], 'crypt_bone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['iron_sallet', 'horned_helm', 'bare_skull'], 'iron_sallet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crypt_bone: { bone: '#E8DEC8', iron: '#3E4650', cloth: '#9E3440', leather: '#4E3424', brass: '#C99A49', cavity: '#1A1D24', gem: '#00E5FF' },
        ashen_sentinel: { bone: '#D5D2CC', iron: '#2F3540', cloth: '#334A78', leather: '#2C2A2E', brass: '#A6B2BE', cavity: '#171A21', gem: '#FF9E2C' },
        gilded_catacomb: { bone: '#DFC9A4', iron: '#5B4C3E', cloth: '#356B52', leather: '#523522', brass: '#E0B44A', cavity: '#1E1A18', gem: '#3BFF9C' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crypt_bone;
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
        soleH: 0.044 * S
    });

    const matBone = makeMat('mat_skel_bone', 'organic_skin', { color: pal.bone, roughness: 0.48, metalness: 0.02, microKind: 'horn_bone', aoBottom: 0.72 });
    const matIron = makeMat('mat_skel_iron', 'primary_surface', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matCloth = makeMat('mat_skel_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_skel_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_skel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matCavity = makeMat('mat_skel_cavity', 'stone_mineral', { color: pal.cavity, roughness: 0.88, metalness: 0.02 });
    const matGem = makeMat('mat_skel_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_skel_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.iron;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.bone;
        ctx.lineWidth = w * 0.055;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.22, cy - h * 0.20);
        ctx.lineTo(cx + w * 0.22, cy + h * 0.20);
        ctx.moveTo(cx + w * 0.22, cy - h * 0.20);
        ctx.lineTo(cx - w * 0.22, cy + h * 0.20);
        ctx.stroke();
        ctx.fillStyle = pal.bone;
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.04, w * 0.13, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.cavity;
        ctx.beginPath();
        ctx.arc(cx - w * 0.045, cy - h * 0.05, w * 0.032, 0, Math.PI * 2);
        ctx.arc(cx + w * 0.045, cy - h * 0.05, w * 0.032, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_bone;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_skel_bone) matByName.mat_skel_bone.color.set(p.bone);
        if (matByName.mat_skel_iron) matByName.mat_skel_iron.color.set(p.iron);
        if (matByName.mat_skel_cloth) matByName.mat_skel_cloth.color.set(p.cloth);
        if (matByName.mat_skel_leather) matByName.mat_skel_leather.color.set(p.leather);
        if (matByName.mat_skel_brass) matByName.mat_skel_brass.color.set(p.brass);
        if (matByName.mat_skel_cavity) matByName.mat_skel_cavity.color.set(p.cavity);
        if (matByName.mat_skel_gem) {
            matByName.mat_skel_gem.color.set(g);
            setDayEmissive(matByName.mat_skel_gem, g, 0.30);
            setNightEmissive(matByName.mat_skel_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matLeather));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const pelvisBoneGeo = makeRoundedBox(pelvisW * 0.86, 0.065 * S, Math.max(hipSlice.rz * 2, 0.20 * S) + 0.016 * S, 0.022 * S, 2, 2.3, 1.0);
    const pelvisBone = makeMesh('pelvis_iliac_rim', pelvisBoneGeo, matBone);
    pelvisBone.position.set(0, 0.055 * S, 0);
    trunk.hipsPivot.add(pelvisBone);
    pelvisBoneGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matCavity));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.90, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 44, lapelFlare: 0.012 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('guard_surcoat', tunicGeo, matCloth)));
    tunicGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ribY = L.torsoH * (0.24 + i * 0.14);
        const ribH = 0.030 * S;
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - ribH * 0.5, ribY + ribH * 0.5, {
            isTrimBand: true, clearance: 0.008 * S, thickness: 0.012 * S
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh(`rib_band_${i + 1}`, ribGeo, matBone)));
        ribGeo.dispose();
    }

    const sternumPos = torsoSpec.evalSurfaceAt(L.torsoH * 0.40, 0, 0.010 * S);
    const sternumGeo = makeRoundedBox(0.044 * S, 0.18 * S, 0.022 * S, 0.008 * S, 2, 2.4, 0.86);
    const sternumMesh = makeMesh('sternum_plate', sternumGeo, matBone);
    sternumMesh.position.set(sternumPos[0], sternumPos[1], sternumPos[2]);
    trunk.torsoPivot.add(sternumMesh);
    sternumGeo.dispose();

    const chestPlateGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.62, L.torsoH * 0.94, {
        isArmorPlate: true, clearance: 0.012 * S, thickness: 0.018 * S
    });
    const chestPlate = markNamedPart(makeMesh('guard_gorget_plate', chestPlateGeo, matIron));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    chestPlateGeo.dispose();

    const rMedallion = 0.042 * S;
    const medPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0, 0.002 * S);
    const medGeo = makeLatheProfile([
        [0, -0.008 * S], [rMedallion, -0.008 * S], [rMedallion, 0.008 * S], [rMedallion * 0.86, 0.012 * S], [0, 0.012 * S]
    ], 18);
    const medMesh = makeMesh('chest_medallion', medGeo, matBrass);
    medMesh.rotation.x = Math.PI * 0.5;
    medMesh.position.set(medPos[0], trunk.toUpperTorsoY(medPos[1]), medPos[2]);
    trunk.upperTorsoHost.add(medMesh);
    medGeo.dispose();
    mountSurfaceDecal('chest_crest_decal', medMesh, crestDecalMat, [rMedallion * 1.72, rMedallion * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('guard_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.068 * S, 0.058 * S, 0.022 * S, 0.010 * S, 2, 2.5);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.030 * S, 0.026 * S, 0.018 * S, 0.008 * S, 2, 2.6);
    const buckleGem = makeMesh('belt_soul_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.58, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.78, 0.004 * S);
    const baldricGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('asymmetric_baldric', baldricGeo, matLeather)));
    baldricGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, -1.18, 0.010 * S);
    const pouchGeo = makeRoundedBox(0.066 * S, 0.080 * S, 0.044 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = makeMesh('hip_pouch_r', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.set(0, -1.18, 0.08);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.022 * S, 0.020 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(0, 0.008 * S, 0.020 * S);
    pouchMesh.add(pouchClasp);
    pouchClaspGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const vY = L.torsoH * (0.20 + i * 0.16);
        const vPos = torsoSpec.evalOuterSurfaceAt(vY, Math.PI, 0.004 * S);
        const vGeo = makeRoundedBox(0.038 * S, 0.034 * S, 0.032 * S, 0.010 * S, 2, 2.3);
        const vMesh = makeMesh(`spine_vertebra_${i + 1}`, vGeo, matBone);
        vMesh.position.set(vPos[0], vPos[1], vPos[2]);
        trunk.torsoPivot.add(vMesh);
        vGeo.dispose();
    }

    const neckCoreGeo = new THREE.CylinderGeometry(0.046 * S, 0.054 * S, 0.11 * S, 12);
    const neckMesh = makeMesh('neck_column', neckCoreGeo, matCavity);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckCoreGeo.dispose();

    for (let i = 0; i < 2; i++) {
        const ringGeo = makeLatheProfile([
            [0, -0.012 * S], [0.060 * S, -0.012 * S], [0.066 * S, 0], [0.060 * S, 0.012 * S], [0, 0.012 * S]
        ], 14);
        const ringMesh = makeMesh(`neck_vertebra_${i + 1}`, ringGeo, matBone);
        ringMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.005 * S + i * 0.032 * S), 0);
        trunk.upperTorsoHost.add(ringMesh);
        ringGeo.dispose();
    }

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matBone));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.072 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const socketGeo = makeRoundedBox(rEye * 2.35, rEye * 2.15, rEye * 1.15, rEye * 0.55, 2, 2.3);
        const socketMesh = makeMesh(`eye_socket_${tag}`, socketGeo, matCavity);
        snapToSurface(socketMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.36 });
        socketGeo.dispose();

        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye * 0.72, irisColor: gemHex, scleraColor: '#12161E',
            pupilShape: 'round', highlightStyle: 'single', showLash: false, showEyelid: false, skinMat: matBone
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.14 });

        const cheekPos = evalVinylHeadPoint(L.headH, sgn * 34, -18, 0.002 * S);
        const cheekGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.032 * S, 0.012 * S, 2, 2.4);
        const cheekMesh = makeMesh(`zygomatic_arch_${tag}`, cheekGeo, matBone);
        cheekMesh.position.set(cheekPos[0], L.headH * 0.46 + cheekPos[1], cheekPos[2]);
        cheekMesh.rotation.set(0, sgn * 0.45, -sgn * 0.15);
        trunk.headPivot.add(cheekMesh);
        cheekGeo.dispose();
    }

    const nasalGeo = makeRoundedBox(0.026 * S, 0.038 * S, 0.022 * S, 0.008 * S, 2, 2.2, 0.65);
    const nasalMesh = makeMesh('skull_nasal_cavity', nasalGeo, matCavity);
    snapToSurface(nasalMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: 0, elevationDeg: -17, normalOffset: -0.006 * S });
    nasalGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matBone, lip: matCavity, oralCavity: matCavity, teeth: matBone
    }, { headH: L.headH, noseStyle: 'none', mouthStyle: 'stoic_line' });

    for (let i = 0; i < 4; i++) {
        const az = -15 + i * 10;
        const tPos = evalVinylHeadPoint(L.headH, az, -31, 0.003 * S);
        const toothGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.018 * S, 0.006 * S, 2, 2.4);
        const toothMesh = makeMesh(`skull_tooth_${i + 1}`, toothGeo, matBone);
        toothMesh.position.set(tPos[0], L.headH * 0.46 + tPos[1], tPos[2]);
        toothMesh.rotation.y = (az * Math.PI) / 180;
        trunk.headPivot.add(toothMesh);
        toothGeo.dispose();
    }

    if (headgearStyle === 'iron_sallet' || headgearStyle === 'horned_helm') {
        const helmCfg = {
            style: 'combat_helm',
            expand: 1.075,
            wallThick: 0.018 * S,
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 20,
            faceBotElevDeg: -26,
            browPeak: 0.024 * S,
            browOverhang: 0.018 * S,
            crownRidge: 0.018 * S,
            napeFlare: 0.026 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('guard_helmet', helmGeo, matIron));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const browGeo = makeTaperedTube([
            evalVinylHeadPoint(L.headH, -62, 22, 0.024 * S),
            evalVinylHeadPoint(L.headH, -30, 24, 0.028 * S),
            evalVinylHeadPoint(L.headH, 0, 21, 0.032 * S),
            evalVinylHeadPoint(L.headH, 30, 24, 0.028 * S),
            evalVinylHeadPoint(L.headH, 62, 22, 0.024 * S)
        ], [0.010 * S, 0.012 * S, 0.014 * S, 0.012 * S, 0.010 * S], 14, 8, { profile: 'd_trim' });
        const browMesh = makeMesh('helmet_brow_trim', browGeo, matBrass);
        browMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();

        if (headgearStyle === 'iron_sallet') {
            const crestPts = [
                evalVinylHeadPoint(L.headH, 0, 56, 0.022 * S),
                evalVinylHeadPoint(L.headH, 0, 78, 0.034 * S),
                evalVinylHeadPoint(L.headH, 180, 74, 0.036 * S),
                evalVinylHeadPoint(L.headH, 180, 42, 0.028 * S),
                evalVinylHeadPoint(L.headH, 180, 12, 0.022 * S)
            ];
            const crestGeo = makeTaperedTube(crestPts, [0.010 * S, 0.020 * S, 0.022 * S, 0.016 * S, 0.010 * S], 14, 8, {
                profile: 'blade_lock', widthHint: [1, 0, 0]
            });
            const crestMesh = makeMesh('helmet_sallet_crest', crestGeo, matBrass);
            crestMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(crestMesh);
            crestGeo.dispose();

            const plumeBase = evalVinylHeadPoint(L.headH, 58, 44, 0.020 * S);
            const plumeGeo = makeTaperedTube([
                plumeBase,
                [plumeBase[0] + 0.045 * S, plumeBase[1] + 0.085 * S, plumeBase[2] - 0.035 * S],
                [plumeBase[0] + 0.068 * S, plumeBase[1] + 0.135 * S, plumeBase[2] - 0.095 * S],
                [plumeBase[0] + 0.055 * S, plumeBase[1] + 0.105 * S, plumeBase[2] - 0.145 * S]
            ], [0.012 * S, 0.024 * S, 0.020 * S, 0.008 * S], 12, 8, { profile: 'ribbon', aspect: 1.5, normalHint: [0, 1, 0] });
            const plumeMesh = makeMesh('helmet_asymmetric_plume', plumeGeo, matCloth);
            plumeMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(plumeMesh);
            plumeGeo.dispose();
        } else {
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                const chipped = sgn < 0;
                const hBase = evalVinylHeadPoint(L.headH, sgn * 76, 36, 0.016 * S);
                const hPts = chipped
                    ? [
                        hBase,
                        [hBase[0] + sgn * 0.065 * S, hBase[1] + 0.040 * S, hBase[2] + 0.018 * S],
                        [hBase[0] + sgn * 0.105 * S, hBase[1] + 0.095 * S, hBase[2] + 0.032 * S]
                    ]
                    : [
                        hBase,
                        [hBase[0] + sgn * 0.072 * S, hBase[1] + 0.042 * S, hBase[2] + 0.020 * S],
                        [hBase[0] + sgn * 0.125 * S, hBase[1] + 0.118 * S, hBase[2] + 0.042 * S],
                        [hBase[0] + sgn * 0.108 * S, hBase[1] + 0.188 * S, hBase[2] + 0.065 * S]
                    ];
                const hRadii = chipped ? [0.028 * S, 0.022 * S, 0.014 * S] : [0.028 * S, 0.022 * S, 0.015 * S, 0.005 * S];
                const hornGeo = makeTaperedTube(hPts, hRadii, 12, 8);
                const hornMesh = makeMesh(`helmet_horn_${tag}`, hornGeo, matBone);
                hornMesh.position.set(0, L.headH * 0.46, 0);
                trunk.headPivot.add(hornMesh);
                hornGeo.dispose();
            }
            const nasalGuardPos = evalVinylHeadPoint(L.headH, 0, 8, 0.028 * S);
            const nasalGuardGeo = makeRoundedBox(0.022 * S, 0.072 * S, 0.016 * S, 0.005 * S, 2, 2.4, 0.78);
            const nasalGuard = makeMesh('helmet_nasal_bar', nasalGuardGeo, matIron);
            nasalGuard.position.set(nasalGuardPos[0], L.headH * 0.46 + nasalGuardPos[1], nasalGuardPos[2]);
            trunk.headPivot.add(nasalGuard);
            nasalGuardGeo.dispose();
        }
    } else {
        const crownRingGeo = makeTaperedTube([
            evalVinylHeadPoint(L.headH, 0, 38, 0.010 * S),
            evalVinylHeadPoint(L.headH, 60, 42, 0.010 * S),
            evalVinylHeadPoint(L.headH, 120, 40, 0.010 * S),
            evalVinylHeadPoint(L.headH, 180, 36, 0.010 * S),
            evalVinylHeadPoint(L.headH, -120, 34, 0.010 * S),
            evalVinylHeadPoint(L.headH, -60, 36, 0.010 * S)
        ], 0.011 * S, 24, 8, { closed: true, profile: 'd_trim' });
        const crownRing = markNamedPart(makeMesh('skull_circlet', crownRingGeo, matBrass));
        crownRing.position.set(0, L.headH * 0.46, 0);
        crownRing.rotation.z = 0.06;
        trunk.headPivot.add(crownRing);
        crownRingGeo.dispose();

        const browGemPos = evalVinylHeadPoint(L.headH, 0, 42, 0.016 * S);
        const browGemGeo = makeRoundedBox(0.028 * S, 0.032 * S, 0.018 * S, 0.008 * S, 2, 2.6);
        const browGem = makeMesh('skull_circlet_gem', browGemGeo, matGem, false);
        browGem.position.set(browGemPos[0], L.headH * 0.46 + browGemPos[1], browGemPos[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matBone, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.048 * S, rJoint: 0.040 * S, rEnd: 0.036 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.28, yEndFrac: 0.66, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`bicep_wrap_${side}`, bicepCuffGeo, matLeather));
        bicepCuffGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.78, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matIron)));
        bracerGeo.dispose();

        const elbowBossGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.024 * S, 0.010 * S, 2, 2.4);
        const elbowBoss = makeMesh(`elbow_boss_${side}`, elbowBossGeo, matBrass, false);
        elbowBoss.position.set(0, -0.020 * S, -0.044 * S);
        arm.lowerAttachFrame.add(elbowBoss);
        elbowBossGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matBone, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.035 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.14 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rivetGeo = new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.014 * S, 8);
            const rivet = makeMesh(`pauldron_rivet_${side}`, rivetGeo, matBrass, false);
            rivet.position.set(sgn * (pW * 0.38), 0.044 * S, 0);
            rivet.rotation.z = -sgn * 0.42;
            pPivot.add(rivet);
            rivetGeo.dispose();

            if (pauldronsTier >= 3) {
                const lameGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.90, 0.10 * S, 0.018 * S, 2.6 / Math.max(0.05, pW * 0.90), 1.2 / Math.max(0.05, 0.10 * S), { oval: 0.70 }), 0.12);
                const lameMesh = makeMesh(`pauldron_lame_${side}`, lameGeo, matBrass);
                lameMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.62);
                lameMesh.position.set(sgn * (pW * 0.54), -0.028 * S, 0);
                pPivot.add(lameMesh);
                lameGeo.dispose();

                if (side === 'l') {
                    const spikeGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.014 * S, 0.032 * S], [0, 0.068 * S]], 8);
                    const spikeMesh = makeMesh('pauldron_spike_l', spikeGeo, matBrass);
                    spikeMesh.position.set(sgn * (pW * 0.42), 0.042 * S, 0);
                    spikeMesh.rotation.z = -sgn * 0.46;
                    pPivot.add(spikeMesh);
                    spikeGeo.dispose();
                }
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matBone, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const legScale = roleProfile.limitsScale || 0.72;
        const upperLegSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [Math.round(-40 * legScale), Math.round(40 * legScale)], y: [-20, 20], z: [-18, 18] }
        };
        registerJoint(leg.upperBone, upperLegSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.044 * S, 0.016 * S, 2, 2.4, 0.88), 0.12);
        const kneeMesh = markNamedPart(makeMesh(`knee_poleyn_${side}`, kneeGeo, matIron));
        kneeMesh.position.set(0, -0.024 * S, 0.044 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matCavity, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (pauldronsTier >= 2) {
        buildHumanoidCape(torsoSpec, trunk, matCloth, {
            scale: S, style: 'full_cape', length: 0.62 * S, flareZ: -0.09 * S, claspMat: matBrass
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
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.088 * S, 0.04 * S, -0.015 * S], [0.22, Math.PI * 0.5, 0], {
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