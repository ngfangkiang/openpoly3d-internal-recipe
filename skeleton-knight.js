// Asset: skeleton_knight | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Undead Knight | Biped Humanoid Hybrid-Skinned Rig | MIT

export const meta = {
    id: 'skeleton_knight',
    name: 'Skeleton Knight',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'knight', 'paladin', 'skeleton', 'undead', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_iron', options: ['crypt_iron', 'gilded_bone', 'frost_lich'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.24, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'knight_helm', options: ['knight_helm', 'horned_crown', 'bare_skull'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crypt Knight', values: { colorway: 'crypt_iron', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'knight_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bone Squire', values: { colorway: 'crypt_iron', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'bare_skull', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dread Warlord', values: { colorway: 'gilded_bone', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'horned_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Frost Lich Guard', values: { colorway: 'frost_lich', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 3, headgearStyle: 'knight_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gilded Champion', values: { colorway: 'gilded_bone', accentColor: '#FF3B6B', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'horned_crown', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['crypt_broadsword', 'iron_kite_shield', 'dungeon_brazier_stand', 'gothic_crypt_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, makeOffsetGroup, snapToSurface, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidCape,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_iron', 'gilded_bone', 'frost_lich'], 'crypt_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['knight_helm', 'horned_crown', 'bare_skull'], 'knight_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crypt_iron: { bone: '#E8DEC8', armor: '#454D5A', trim: '#C89B4B', cape: '#8F2938', leather: '#2E323C', soul: '#00E5FF' },
        gilded_bone: { bone: '#F2E8D5', armor: '#B8C4D0', trim: '#D4A24C', cape: '#2F5CA8', leather: '#4A3424', soul: '#FF9E2C' },
        frost_lich: { bone: '#DCE6EE', armor: '#323C4E', trim: '#8FA8C0', cape: '#3B2E5A', leather: '#232834', soul: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crypt_iron;
    const soulHex = resolveHex(accentColor, pal.soul);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    const matBone = makeMat('mat_skel_bone', 'organic_skin', { color: pal.bone, roughness: 0.48, metalness: 0.02, microKind: 'horn_bone', aoBottom: 0.76 });
    const matArmor = makeMat('mat_skel_armor', 'metal_hardware', { color: pal.armor, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30, weathering: 'subtle' });
    const matTrim = makeMat('mat_skel_trim', 'secondary_trim', { color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.90, hdrClearcoat: 0.32 });
    const matCape = makeMat('mat_skel_cape', 'cloth_accent', { color: pal.cape, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_skel_leather', 'primary_surface', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matVoid = makeMat('mat_skel_void', 'stone_mineral', { color: '#1B1F27', roughness: 0.90, metalness: 0.02 });
    const matSoul = makeMat('mat_skel_soul', 'emissive_core', {
        color: soulHex, roughness: 0.10, metalness: 0.12,
        emissive: soulHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: soulHex, dayEmissiveIntensity: 0.35, nightEmissive: soulHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('decal_knight_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', { bgColor: pal.armor, primaryColor: pal.trim, accentColor: pal.cape, transparentBg: false });
        ctx.fillStyle = pal.bone;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.45, w * 0.16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(w * 0.41, h * 0.54, w * 0.18, h * 0.11);
        ctx.fillStyle = '#1B1F27';
        ctx.beginPath();
        ctx.arc(w * 0.44, h * 0.46, w * 0.04, 0, Math.PI * 2);
        ctx.arc(w * 0.56, h * 0.46, w * 0.04, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.30 });

    const crackDecalMat = makeCanvasDecal('decal_skull_crack', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#3A342B';
        ctx.lineWidth = Math.max(3, w * 0.028);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.32, h * 0.14);
        ctx.lineTo(w * 0.48, h * 0.42);
        ctx.lineTo(w * 0.42, h * 0.62);
        ctx.lineTo(w * 0.58, h * 0.86);
        ctx.moveTo(w * 0.48, h * 0.42);
        ctx.lineTo(w * 0.68, h * 0.52);
        ctx.stroke();
    }, { size: 128, roughness: 0.72, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_iron;
        const sHex = rHex(applied.accentColor, p.soul);
        if (matByName.mat_skel_bone) matByName.mat_skel_bone.color.set(p.bone);
        if (matByName.mat_skel_armor) matByName.mat_skel_armor.color.set(p.armor);
        if (matByName.mat_skel_trim) matByName.mat_skel_trim.color.set(p.trim);
        if (matByName.mat_skel_cape) matByName.mat_skel_cape.color.set(p.cape);
        if (matByName.mat_skel_leather) matByName.mat_skel_leather.color.set(p.leather);
        if (matByName.mat_skel_soul) {
            matByName.mat_skel_soul.color.set(sHex);
            setDayEmissive(matByName.mat_skel_soul, sHex, 0.35);
            setNightEmissive(matByName.mat_skel_soul, sHex, 1.55);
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

    for (const sgn of [-1, 1]) {
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.12 * S, 0.016 * S, 2.2 / Math.max(0.05, 0.11 * S), 0.8 / Math.max(0.05, 0.12 * S), { oval: 0.45 }), 0.10);
        const tasset = makeMesh(`hip_tasset_${sgn > 0 ? 'l' : 'r'}`, tassetGeo, matArmor);
        tasset.position.set(sgn * (pelvisW * 0.49), 0.01 * S, 0.01 * S);
        tasset.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.14);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }

    const torsoMesh = markNamedPart(makeMesh('skel_torso_core', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const ribHeights = [0.20 * S, 0.27 * S, 0.34 * S];
    for (const [idx, rY] of ribHeights.entries()) {
        const ribGeo = makeConformedGarmentShell(torsoSpec, rY - 0.014 * S, rY + 0.014 * S, { isTrimBand: true, clearance: 0.006 * S, thickness: 0.013 * S });
        trunk.torsoPivot.add(markNamedPart(makeMesh(`skel_rib_${idx + 1}`, ribGeo, matBone)));
        ribGeo.dispose();
    }

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.50, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.010 * S, thickness: 0.018 * S }), 0.12);
    const cuirassMesh = markNamedPart(makeMesh('skel_chest_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    mountSurfaceDecal('chest_heraldry_decal', cuirassMesh, crestDecalMat, [0.105 * S, 0.105 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.02 * S], parent: trunk.upperTorsoHost
    });

    const gorgetGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.105 * S, 0.014 * S], [0.088 * S, 0.036 * S], [0.068 * S, 0.036 * S], [0, 0.036 * S]
    ], 16);
    const gorgetMesh = makeMesh('armor_gorget', gorgetGeo, matTrim);
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('knight_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.102 * S, 0, 0.004 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.062 * S, 0.022 * S, 0.009 * S, 2, 2.5), 0.10);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matTrim);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.016 * S, 0.007 * S, 2, 2.2);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matSoul, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.65, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -1.05, 0.004 * S);
    const baldricGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, { mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S, inBackMountSpace: false });
    trunk.torsoPivot.add(markNamedPart(makeMesh('asym_baldric_strap', baldricGeo, matLeather)));
    baldricGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.10 * S, -1.18, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.072 * S, 0.044 * S, 0.012 * S, 2, 2.4);
    const pouchMesh = makeMesh('asym_hip_pouch', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.set(0, -1.18, 0.08);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.2);
    const pouchClasp = makeMesh('asym_pouch_clasp', pouchClaspGeo, matTrim);
    pouchClasp.position.set(pouchPos[0] - 0.018 * S, pouchPos[1] + 0.008 * S, pouchPos[2] + 0.010 * S);
    pouchClasp.rotation.set(0, -1.18, 0.08);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const spY = 0.16 * S + i * 0.068 * S;
        const spPos = torsoSpec.evalOuterSurfaceAt(spY, Math.PI, 0.002 * S);
        const vertGeo = makeRoundedBox(0.038 * S, 0.030 * S, 0.032 * S, 0.008 * S, 2, 2.3);
        const vertMesh = makeMesh(`back_vertebra_${i + 1}`, vertGeo, matBone);
        vertMesh.position.set(spPos[0], trunk.toUpperTorsoY(spPos[1]), spPos[2]);
        trunk.upperTorsoHost.add(vertMesh);
        vertGeo.dispose();
    }

    const neckGeo = makeLatheProfile([
        [0, -0.055 * S], [0.058 * S, -0.055 * S], [0.052 * S, -0.025 * S], [0.060 * S, 0],
        [0.050 * S, 0.028 * S], [0.058 * S, 0.055 * S], [0, 0.055 * S]
    ], 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matBone);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headMesh = markNamedPart(makeMesh('skel_skull_head', makeVinylHead(L.headH, 20), matBone));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.072 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const socketGeo = makeRoundedBox(rEye * 2.55, rEye * 2.35, rEye * 0.90, rEye * 0.72, 2, 2.4);
        const socketMesh = makeMesh(`eye_socket_${tag}`, socketGeo, matVoid);
        snapToSurface(socketMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.16 });
        socketGeo.dispose();

        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye * 0.78, irisColor: soulHex, scleraColor: '#1B1F27',
            pupilShape: 'round', highlightStyle: 'single', showLash: false, showEyelid: false
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: rEye * 0.06 });

        const soulPinGeo = new THREE.SphereGeometry(rEye * 0.34, 10, 8);
        const soulPin = makeMesh(`soul_spark_${tag}`, soulPinGeo, matSoul, false);
        snapToSurface(soulPin, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: rEye * 0.24 });
        soulPinGeo.dispose();
    }

    const nasalGeo = makeRoundedBox(0.032 * S, 0.044 * S, 0.022 * S, 0.008 * S, 2, 2.2, 0.65);
    const nasalMesh = makeMesh('skull_nasal_cavity', nasalGeo, matVoid);
    snapToSurface(nasalMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: 0, elevationDeg: -16, normalOffset: -0.004 * S });
    nasalGeo.dispose();

    for (let t = -2; t <= 2; t++) {
        const toothGeo = makeRoundedBox(0.016 * S, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.2);
        const toothMesh = makeMesh(`skull_tooth_${t + 3}`, toothGeo, matBone);
        snapToSurface(toothMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: t * 8.5, elevationDeg: -33, normalOffset: 0.002 * S });
        toothGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matBone, lip: matVoid, oralCavity: matVoid, teeth: matBone
    }, { headH: L.headH, noseStyle: 'none', mouthStyle: 'stoic_line' });

    if (headgearStyle === 'knight_helm') {
        const helmCfg = {
            style: 'combat_helm', expand: 1.08, wallThick: 0.018 * S,
            faceOpenHalfWDeg: 52, faceTopElevDeg: 26, faceBotElevDeg: -30, crownRidge: 0.022 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('knight_helmet_shell', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivotLocalY = L.headH * 0.46 + 0.032 * S;
        const visorPivotLocalZ = 0.018 * S;
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, visorPivotLocalY, visorPivotLocalZ], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 0] }
        });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [-0.30, 0, 0] });
        const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'tactical_armored', pivotOrigin: [0, 0.032 * S, 0.018 * S]
        }), 0.12);
        visorOffset.add(markNamedPart(makeMesh('knight_visor_plate', visorGeo, matTrim)));
        visorGeo.dispose();

        for (const sgn of [-1, 1]) {
            const hPt = evalVinylHeadPoint(L.headH, sgn * 84, 8, 0.020 * S);
            const bossGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.018 * S, 10);
            const boss = makeMesh(`visor_hinge_boss_${sgn > 0 ? 'l' : 'r'}`, bossGeo, matTrim);
            boss.rotation.z = Math.PI * 0.5;
            boss.position.set(hPt[0], L.headH * 0.46 + hPt[1], hPt[2]);
            trunk.headPivot.add(boss);
            bossGeo.dispose();
        }

        const crestPts = [
            evalVinylHeadPoint(L.headH, 0, 52, 0.030 * S),
            evalVinylHeadPoint(L.headH, 0, 78, 0.048 * S),
            evalVinylHeadPoint(L.headH, 180, 82, 0.056 * S),
            evalVinylHeadPoint(L.headH, 180, 46, 0.044 * S),
            evalVinylHeadPoint(L.headH, 180, 10, 0.030 * S)
        ].map(p => [p[0], L.headH * 0.46 + p[1], p[2]]);
        const crestGeo = makeTaperedTube(crestPts, [0.012 * S, 0.026 * S, 0.032 * S, 0.024 * S, 0.010 * S], 14, 8, { profile: 'blade_lock', widthHint: [1, 0, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('helm_crest_plume', crestGeo, matCape)));
        crestGeo.dispose();
    } else if (headgearStyle === 'horned_crown') {
        const crownCfg = {
            style: 'open_face', expand: 1.06, wallThick: 0.016 * S,
            faceOpenHalfWDeg: 66, faceTopElevDeg: 34, faceBotElevDeg: -16
        };
        const crownGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, crownCfg), 0.14);
        const crownMesh = markNamedPart(makeMesh('warlord_crown_band', crownGeo, matTrim));
        crownMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(crownMesh);
        crownGeo.dispose();

        for (const sgn of [-1, 1]) {
            const isBroken = sgn < 0;
            const bPt = evalVinylHeadPoint(L.headH, sgn * 68, 44, -0.008 * S);
            const hornPts = isBroken
                ? [
                    [bPt[0], L.headH * 0.46 + bPt[1], bPt[2]],
                    [bPt[0] + sgn * 0.075 * S, L.headH * 0.46 + bPt[1] + 0.045 * S, bPt[2] + 0.020 * S],
                    [bPt[0] + sgn * 0.105 * S, L.headH * 0.46 + bPt[1] + 0.088 * S, bPt[2] + 0.036 * S]
                ]
                : [
                    [bPt[0], L.headH * 0.46 + bPt[1], bPt[2]],
                    [bPt[0] + sgn * 0.085 * S, L.headH * 0.46 + bPt[1] + 0.050 * S, bPt[2] + 0.022 * S],
                    [bPt[0] + sgn * 0.130 * S, L.headH * 0.46 + bPt[1] + 0.135 * S, bPt[2] + 0.052 * S],
                    [bPt[0] + sgn * 0.095 * S, L.headH * 0.46 + bPt[1] + 0.210 * S, bPt[2] + 0.078 * S]
                ];
            const hornRadii = isBroken ? [0.028 * S, 0.020 * S, 0.012 * S] : [0.028 * S, 0.022 * S, 0.014 * S, 0.004 * S];
            const hornGeo = makeTaperedTube(hornPts, hornRadii, 12, 8);
            trunk.headPivot.add(markNamedPart(makeMesh(`crown_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBone)));
            hornGeo.dispose();
        }

        const cPt = evalVinylHeadPoint(L.headH, 0, 44, 0.022 * S);
        const gemGeo = makeRoundedBox(0.030 * S, 0.040 * S, 0.018 * S, 0.008 * S, 2, 2.2);
        const crownGem = makeMesh('crown_soul_gem', gemGeo, matSoul, false);
        crownGem.position.set(cPt[0], L.headH * 0.46 + cPt[1], cPt[2]);
        trunk.headPivot.add(crownGem);
        gemGeo.dispose();
    } else {
        mountSurfaceDecal('skull_brow_crack', headMesh, crackDecalMat, [0.095 * S, 0.095 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0.045 * S, 0.075 * S], parent: trunk.headPivot
        });
        const studGeo = makeRoundedBox(0.018 * S, 0.026 * S, 0.018 * S, 0.005 * S, 2, 2.2);
        const goldTooth = makeMesh('asym_gold_tooth', studGeo, matTrim);
        snapToSurface(goldTooth, headMesh, { parent: trunk.headPivot, azimuthDeg: 17, elevationDeg: -33, normalOffset: 0.004 * S });
        studGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matBone, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.050 * S, rJoint: 0.042 * S, rEnd: 0.038 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const vambraceGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S }), 0.10);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`vambrace_${side}`, vambraceGeo, matArmor)));
        vambraceGeo.dispose();

        const elbowGuardGeo = makeCurvedPatch(0.070 * S, 0.068 * S, 0.014 * S, 2.6 / Math.max(0.04, 0.070 * S), 1.6 / Math.max(0.04, 0.068 * S), { oval: 0.72 });
        const elbowGuard = makeMesh(`elbow_couter_${side}`, elbowGuardGeo, matTrim);
        elbowGuard.position.set(0, -0.012 * S, -0.046 * S);
        elbowGuard.rotation.y = Math.PI;
        arm.lowerAttachFrame.add(elbowGuard);
        elbowGuardGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matArmor, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 45] } : { z: [-45, 10] }
            });
            const pW = 0.135 * S * (0.88 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.145 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.145 * S), { oval: 0.70 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeCurvedPatch(pW * 0.92, 0.032 * S, 0.026 * S, 2.8 / Math.max(0.05, pW), 0.6 / Math.max(0.04, 0.032 * S), { oval: 0.35 });
            const trimMesh = makeMesh(`pauldron_rim_${side}`, trimGeo, matTrim);
            trimMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            trimMesh.position.set(sgn * (pW * 0.44), 0.012 * S, 0);
            pPivot.add(trimMesh);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                const spikeGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.016 * S, 0.048 * S], [0.004 * S, 0.095 * S], [0, 0.095 * S]], 8);
                const spike = makeMesh(`pauldron_spike_${side}`, spikeGeo, matTrim);
                spike.position.set(sgn * (pW * 0.48), 0.056 * S, 0);
                spike.rotation.z = -sgn * 0.46;
                pPivot.add(spike);
                spikeGeo.dispose();

                const studGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
                const stud = makeMesh(`pauldron_rune_${side}`, studGeo, matSoul, false);
                stud.position.set(sgn * (pW * 0.40), 0.038 * S, 0.058 * S);
                pPivot.add(stud);
                studGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matBone, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-26, 26], y: [-18, 18], z: [-16, 16] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, { yStartFrac: 0.14, yEndFrac: 0.86, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S }), 0.10);
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`greave_${side}`, greaveGeo, matArmor)));
        greaveGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.092 * S, 0.018 * S, 2.5 / Math.max(0.05, 0.088 * S), 1.6 / Math.max(0.05, 0.092 * S), { oval: 0.72 }), 0.12);
        const kneePad = makeMesh(`knee_poleyn_${side}`, kneeGeo, matTrim);
        kneePad.position.set(0, -0.010 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matArmor, sole: matLeather, hardware: matTrim }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    if (pauldronsTier >= 2 && roleProfile.recommendCape !== false) {
        buildHumanoidCape(torsoSpec, trunk, matCape, {
            scale: S, style: 'full_cape', length: 0.66 * S, flareZ: -0.10 * S, claspMat: matTrim
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.01 * S, -0.02 * S], [0.35, 0, -0.18], {
        accepts: ['weapon_melee']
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