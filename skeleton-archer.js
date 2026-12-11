// Asset: skeleton_archer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Skeleton Archer with sculpted ribcage, soul-fire eyes, diagonal quiver, and 3 headgear tiers.
// Rig: biped_humanoid (lite_11 / standard_15) with scarf_1..3_bone, pauldron pivots, and ranger sockets.

export const meta = {
    id: 'skeleton_archer',
    name: 'Skeleton Archer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'skeleton', 'archer', 'ranger', 'undead', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_bone', options: ['crypt_bone', 'frost_lich', 'ashen_wraith'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.94, min: 0.86, max: 1.12, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'ranger_hood', options: ['bare_skull', 'ranger_hood', 'iron_sallet'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crypt Marksman', values: { colorway: 'crypt_bone', accentColor: '', buildWidth: 0.94, pauldronsTier: 2, headgearStyle: 'ranger_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Bone Scout', values: { colorway: 'crypt_bone', accentColor: '', buildWidth: 0.86, pauldronsTier: 1, headgearStyle: 'bare_skull', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dread Iron Bowman', values: { colorway: 'ashen_wraith', accentColor: '', buildWidth: 1.12, pauldronsTier: 3, headgearStyle: 'iron_sallet', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Frost Soul Archer', values: { colorway: 'frost_lich', accentColor: '#00E5FF', buildWidth: 0.94, pauldronsTier: 3, headgearStyle: 'ranger_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sallet Sentinel', values: { colorway: 'ashen_wraith', accentColor: '#FF9E2C', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'iron_sallet', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cursed_bone_longbow', 'bone_arrow_quiver', 'crypt_brazier_stand', 'dungeon_stone_archway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, makeHoodShell, makeHelmetShell,
        mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildHumanoidScarf,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_bone', 'frost_lich', 'ashen_wraith'], 'crypt_bone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.86, 1.12, 0.94);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['bare_skull', 'ranger_hood', 'iron_sallet'], 'ranger_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crypt_bone: { bone: '#EAE0C8', voidCol: '#1D212A', cloth: '#3B644E', leather: '#523724', iron: '#4B5360', brass: '#C99846', wood: '#8D613A', soul: '#4DFF91' },
        frost_lich: { bone: '#DCE6EE', voidCol: '#171E2B', cloth: '#2B4A6D', leather: '#2F394A', iron: '#66788C', brass: '#B6C4D4', wood: '#5A6778', soul: '#00E5FF' },
        ashen_wraith: { bone: '#CFC6B8', voidCol: '#1C191C', cloth: '#6A2E38', leather: '#3F2B24', iron: '#3B3E47', brass: '#D49E48', wood: '#6A4932', soul: '#FF8A2B' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crypt_bone;
    const soulHex = resolveHex(accentColor, pal.soul);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.215 * S, headRz: 0.202 * S,
        torsoH: 0.44 * S, torsoW: 0.32 * S * buildWidth, torsoD: 0.23 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.188 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        rEye: 0.068 * 0.42 * S, rQuiver: 0.056 * S, quiverLen: 0.36 * S
    });

    const matBone = makeMat('mat_skel_bone', 'organic_skin', { color: pal.bone, roughness: 0.48, metalness: 0.02, microKind: 'horn_bone', aoBottom: 0.72 });
    const matVoid = makeMat('mat_skel_void', 'secondary_trim', { color: pal.voidCol, roughness: 0.88, metalness: 0.02 });
    const matCloth = makeMat('mat_skel_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_skel_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matIron = makeMat('mat_skel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matBrass = makeMat('mat_skel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, hdrClearcoat: 0.32 });
    const matWood = makeMat('mat_skel_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matSoul = makeMat('mat_skel_soul', 'emissive_core', {
        color: soulHex, roughness: 0.12, metalness: 0.10,
        emissive: soulHex, emissiveIntensity: nightMode ? 1.45 : 0.40,
        dayEmissive: soulHex, dayEmissiveIntensity: 0.40, nightEmissive: soulHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrackDecal = makeCanvasDecal('mat_skull_crack_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#3B342A';
        ctx.lineWidth = Math.max(4, w * 0.022);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.62, h * 0.14);
        ctx.lineTo(w * 0.54, h * 0.38);
        ctx.lineTo(w * 0.60, h * 0.56);
        ctx.lineTo(w * 0.46, h * 0.82);
        ctx.stroke();
        ctx.lineWidth = Math.max(2, w * 0.012);
        ctx.beginPath();
        ctx.moveTo(w * 0.54, h * 0.38);
        ctx.lineTo(w * 0.38, h * 0.46);
        ctx.stroke();
    }, { size: 256, roughness: 0.78 });

    const matQuiverRune = makeCanvasDecal('mat_quiver_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = soulHex;
        ctx.lineWidth = Math.max(5, w * 0.045);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.14);
        ctx.lineTo(w * 0.5, h * 0.86);
        ctx.moveTo(w * 0.28, h * 0.34);
        ctx.lineTo(w * 0.5, h * 0.14);
        ctx.lineTo(w * 0.72, h * 0.34);
        ctx.moveTo(w * 0.32, h * 0.62);
        ctx.lineTo(w * 0.68, h * 0.62);
        ctx.stroke();
    }, {
        size: 256, roughness: 0.20,
        emissive: soulHex, emissiveIntensity: nightMode ? 1.3 : 0.35,
        dayEmissive: soulHex, dayEmissiveIntensity: 0.35, nightEmissive: soulHex, nightEmissiveIntensity: 1.3, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_bone;
        const g = rHex(applied.accentColor, p.soul);
        if (matByName.mat_skel_bone) matByName.mat_skel_bone.color.set(p.bone);
        if (matByName.mat_skel_void) matByName.mat_skel_void.color.set(p.voidCol);
        if (matByName.mat_skel_cloth) matByName.mat_skel_cloth.color.set(p.cloth);
        if (matByName.mat_skel_leather) matByName.mat_skel_leather.color.set(p.leather);
        if (matByName.mat_skel_iron) matByName.mat_skel_iron.color.set(p.iron);
        if (matByName.mat_skel_brass) matByName.mat_skel_brass.color.set(p.brass);
        if (matByName.mat_skel_wood) matByName.mat_skel_wood.color.set(p.wood);
        if (matByName.mat_skel_soul) {
            matByName.mat_skel_soul.color.set(g);
            setDayEmissive(matByName.mat_skel_soul, g, 0.40);
            setNightEmissive(matByName.mat_skel_soul, g, 1.45);
        }
        if (matByName.mat_quiver_rune_decal) {
            setDayEmissive(matByName.mat_quiver_rune_decal, g, 0.35);
            setNightEmissive(matByName.mat_quiver_rune_decal, g, 1.30);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.056 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.19 * S);

    const pelvisGeo = makeRoundedBox(pelvisW, 0.135 * S, pelvisD, 0.038 * S, 2, 2.35, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matBone));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const loinGeo = makeRoundedBox(pelvisW * 0.62, 0.15 * S, pelvisD + 0.022 * S, 0.022 * S, 2, 2.4, 0.88);
    const loinCloth = makeMesh('loin_drape', loinGeo, matCloth);
    loinCloth.position.set(0, -0.005 * S, 0.004 * S);
    trunk.hipsPivot.add(loinCloth);
    loinGeo.dispose();

    const coattailGeo = makeSubdividedSheet(pelvisW * 0.88, 0.24 * S, 0.014 * S, {
        segX: 6, segY: 6, topWidthRatio: 0.92, bottomWidthRatio: 1.18,
        curveZ: -0.045 * S, wrapCurvX: 1.15, pleatAmp: 0.006 * S, pleatCount: 3, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('rear_coattail', coattailGeo, matCloth, {
        boneCount: 2, bonePrefix: 'coattail', axis: 'y', invert: true, pinRoot: true, parent: trunk.hipsPivot
    });
    coattailRig.group.position.set(0, 0.045 * S, -(pelvisD * 0.5 + 0.012 * S));
    coattailGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matVoid));
    trunk.torsoPivot.add(torsoMesh);

    const ribHeights = [0.22 * S, 0.29 * S, 0.36 * S];
    for (let i = 0; i < ribHeights.length; i++) {
        const ribY = ribHeights[i];
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - 0.018 * S, ribY + 0.018 * S, {
            isTrimBand: true, clearance: 0.006 * S, thickness: 0.014 * S, openFrontDeg: 24
        });
        const ribMesh = markNamedPart(makeMesh(`rib_arch_${i + 1}`, ribGeo, matBone));
        trunk.torsoPivot.add(ribMesh);
        ribGeo.dispose();
    }

    const sternPos = torsoSpec.evalSurfaceAt(L.torsoH * 0.66, 0, 0.010 * S);
    const sternGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.165 * S, 0.026 * S, 0.010 * S, 2, 2.5, 1.15), 0.10);
    const sternum = makeMesh('sternum_plate', sternGeo, matBone);
    sternum.position.set(0, sternPos[1], sternPos[2]);
    trunk.torsoPivot.add(sternum);
    sternGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const spY = (0.14 + i * 0.078) * S;
        const spPos = torsoSpec.evalSurfaceAt(spY, Math.PI, 0.008 * S);
        const spGeo = makeRoundedBox(0.034 * S, 0.032 * S, 0.034 * S, 0.010 * S, 2, 2.3);
        const spMesh = makeMesh(`spine_vertebra_${i + 1}`, spGeo, matBone);
        spMesh.position.set(0, spPos[1], spPos[2]);
        trunk.torsoPivot.add(spMesh);
        spGeo.dispose();
    }

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.92, {
        clearance: 0.015 * S, thickness: 0.015 * S, openFrontDeg: 82, lapelFlare: 0.012 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('char_belt_buckle', buckleGeo, matBrass, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const beltGemGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.016 * S, 0.006 * S, 2, 2.6);
    const beltGem = makeMesh('char_belt_gem', beltGemGeo, matSoul, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.075 * S, -Math.PI * 0.48, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.048 * S, 0.082 * S, 0.076 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('hip_pouch_r', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.z = 0.10;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.054 * S, 0.030 * S, 0.080 * S, 0.008 * S, 2, 2.4);
    const pouchFlap = makeMesh('hip_pouch_flap_r', pouchFlapGeo, matBrass, false);
    pouchFlap.position.set(pouchPos[0] - 0.004 * S, pouchPos[1] + 0.028 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, Math.PI * 0.24, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.09 * S, -Math.PI * 0.36, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('quiver_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const strapClaspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, -Math.PI * 0.08, 0.016 * S);
    const strapClaspGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    const strapClasp = makeMesh('bandolier_clasp', strapClaspGeo, matBrass, false);
    strapClasp.position.set(strapClaspPos[0], strapClaspPos[1], strapClaspPos[2]);
    strapClasp.rotation.z = 0.55;
    trunk.torsoPivot.add(strapClasp);
    strapClaspGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.044 * S, 0.052 * S, 0.115 * S, 10);
    const neckMesh = makeMesh('neck_column', neckGeo, matBone);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const neckRingGeo = makeLatheProfile([
        [0, -0.012 * S], [0.056 * S, -0.010 * S], [0.062 * S, 0], [0.056 * S, 0.010 * S], [0, 0.012 * S]
    ], 12);
    const neckRing = makeMesh('neck_vertebra_ring', neckRingGeo, matBone);
    neckRing.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.002 * S), 0);
    trunk.upperTorsoHost.add(neckRing);
    neckRingGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matBone));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    mountSurfaceDecal('skull_crack_decal', headMesh, matCrackDecal, [0.11 * S, 0.11 * S], {
        face: '+z', offsetUV: [0.038 * S, 0.075 * S], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.headPivot
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sockGeo = makeRoundedBox(L.rEye * 2.55, L.rEye * 2.45, L.rEye * 1.15, L.rEye * 0.52, 2, 2.3);
        const sockMesh = makeMesh(`eye_socket_${tag}`, sockGeo, matVoid, false);
        snapToSurface(sockMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.34 });
        sockGeo.dispose();

        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: L.rEye, irisColor: soulHex, scleraColor: '#161A22',
            pupilShape: 'round', highlightStyle: 'single', showLash: false, showEyelid: false, skinMat: matBone
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.18 });

        const cheekGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.044 * S, 0.012 * S, 2, 2.3);
        const cheekMesh = makeMesh(`cheekbone_${tag}`, cheekGeo, matBone, false);
        snapToSurface(cheekMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 42, elevationDeg: -16, normalOffset: -0.006 * S });
        cheekGeo.dispose();
    }

    const nasalGeo = makeRoundedBox(0.032 * S, 0.044 * S, 0.024 * S, 0.008 * S, 2, 2.2, 0.62);
    const nasalMesh = makeMesh('skull_nasal_cavity', nasalGeo, matVoid, false);
    snapToSurface(nasalMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: 0, elevationDeg: -14, normalOffset: -0.005 * S });
    nasalGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matBone, nose: matVoid, lip: matVoid, oralCavity: matVoid, teeth: matBone
    }, { headH: L.headH, noseStyle: 'none', mouthStyle: 'sculpted_cavity' });

    if (headgearStyle === 'ranger_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'ranger_pointed', expand: 1.09, faceOpenHalfWDeg: 58, browPeak: 0.038, tailLength: 0.24
        });
        const hoodMesh = markNamedPart(makeMesh('archer_ranger_hood', hoodGeo, matCloth));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();
    } else if (headgearStyle === 'iron_sallet') {
        const helmCfg = {
            style: 'combat_helm', expand: 1.09, faceOpenHalfWDeg: 60,
            browPeak: 0.032, browOverhang: 0.025, napeFlare: 0.045, crownRidge: 0.018
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('archer_iron_sallet', helmGeo, matIron));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crestGeo = makeRoundedBox(0.028 * S, 0.038 * S, 0.28 * S, 0.008 * S, 2, 2.4);
        const crestMesh = makeMesh('sallet_crest_ridge', crestGeo, matBrass, false);
        crestMesh.position.set(0, L.headH * 0.94, -0.01 * S);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();
    } else {
        const bandPts = [];
        for (let i = 0; i <= 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            bandPts.push([Math.sin(a) * L.headRx * 0.98, L.headH * 0.68, Math.cos(a) * L.headRz * 0.98]);
        }
        const circletGeo = makeTaperedTube(bandPts, 0.012 * S, 24, 8, { closed: true, profile: 'strap', aspect: 0.65 });
        trunk.headPivot.add(markNamedPart(makeMesh('skull_iron_circlet', circletGeo, matIron)));
        circletGeo.dispose();
    }

    const quiverGroup = makeGroup('back_quiver_assembly');
    quiverGroup.position.set(-0.04 * S, trunk.toUpperTorsoY(L.torsoH * 0.56), -(L.torsoD * 0.5 + 0.055 * S));
    quiverGroup.rotation.set(0.14, 0, -0.34);
    trunk.upperTorsoHost.add(quiverGroup);

    const qHalf = L.quiverLen * 0.5;
    const quiverBodyGeo = makeLatheProfile([
        [0, -qHalf], [L.rQuiver * 0.68, -qHalf], [L.rQuiver * 0.78, -qHalf + 0.04 * S],
        [L.rQuiver * 0.96, qHalf - 0.03 * S], [L.rQuiver * 1.04, qHalf], [0, qHalf]
    ], 14);
    const quiverBody = markNamedPart(makeMesh('back_quiver_body', quiverBodyGeo, matLeather));
    quiverGroup.add(quiverBody);
    quiverBodyGeo.dispose();

    for (const [idx, bandY, bandR] of [[1, qHalf - 0.025 * S, L.rQuiver * 1.08], [2, -0.03 * S, L.rQuiver * 0.94]]) {
        const bandGeo = makeLatheProfile([
            [0, -0.014 * S], [bandR, -0.012 * S], [bandR * 1.04, 0], [bandR, 0.012 * S], [0, 0.014 * S]
        ], 14);
        const bandMesh = makeMesh(`quiver_ring_${idx}`, bandGeo, matBrass, false);
        bandMesh.position.set(0, bandY, 0);
        quiverGroup.add(bandMesh);
        bandGeo.dispose();
    }

    mountSurfaceDecal('quiver_rune_decal', quiverBody, matQuiverRune, [0.064 * S, 0.12 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: quiverGroup
    });

    const arrowOffsets = [[-0.018 * S, 0.014 * S, 0.06], [0.016 * S, 0.012 * S, -0.07], [-0.012 * S, -0.016 * S, 0.04], [0.018 * S, -0.012 * S, -0.05]];
    for (let i = 0; i < arrowOffsets.length; i++) {
        const [ax, az, tilt] = arrowOffsets[i];
        const shaftGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.22 * S, 6);
        const shaft = makeMesh(`quiver_arrow_shaft_${i + 1}`, shaftGeo, matWood, false);
        shaft.position.set(ax, qHalf + 0.055 * S, az);
        shaft.rotation.z = tilt;
        quiverGroup.add(shaft);
        shaftGeo.dispose();

        const fletchGeo = makeRoundedBox(0.026 * S, 0.062 * S, 0.008 * S, 0.002 * S, 1, 2.2, 0.65);
        const fletch = makeMesh(`quiver_arrow_fletch_${i + 1}`, fletchGeo, i % 2 === 0 ? matSoul : matCloth, false);
        fletch.position.set(ax - tilt * 0.08, qHalf + 0.135 * S, az);
        fletch.rotation.set(0, i * 0.78, tilt);
        quiverGroup.add(fletch);
        fletchGeo.dispose();
    }

    buildHumanoidScarf(torsoSpec, trunk, matCloth, { scale: S, side: 'l', tasselMat: matBrass });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matBone, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.046 * S, rJoint: 0.038 * S, rEnd: 0.034 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepWrapGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.35, yEndFrac: 0.68, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`arm_wrap_${side}`, bicepWrapGeo, matLeather));
        bicepWrapGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.16, yEndFrac: side === 'l' ? 0.86 : 0.72,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        if (side === 'l') {
            const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.lowerArmLen * 0.56, 0.056 * S, 0.006 * S, 2, 2.4), 0.10);
            const guardMesh = makeMesh('archer_bowguard_plate_l', guardGeo, matIron, false);
            guardMesh.position.set(0.044 * S, -L.lowerArmLen * 0.50, 0.014 * S);
            arm.lowerAttachFrame.add(guardMesh);
            guardGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matBone, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'weapon_ranged', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0], weapon_ranged: [-Math.PI / 2, 0, 0] }
        });

        const hasArticulatedPauldron = (pauldronsTier === 2 && side === 'l') || pauldronsTier >= 3;
        if (hasArticulatedPauldron) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.032 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.115 * S * (0.88 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.125 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.125 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const spikeGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.008 * S, 0.038 * S], [0, 0.062 * S]], 8);
            const spike = makeMesh(`pauldron_spike_${side}`, spikeGeo, matBone, false);
            spike.position.set(sgn * (pW * 0.48), 0.044 * S, 0);
            spike.rotation.z = -sgn * 0.48;
            pPivot.add(spike);
            spikeGeo.dispose();
        } else if (side === 'l') {
            const capGeo = makeRoundedBox(0.088 * S, 0.042 * S, 0.092 * S, 0.014 * S, 2, 2.4);
            const capMesh = makeMesh('shoulder_leather_cap_l', capGeo, matLeather);
            capMesh.position.set(L.shoulderHalfW + 0.012 * S, trunk.toUpperTorsoY(L.shoulderLocalY + 0.032 * S), 0);
            capMesh.rotation.z = -0.28;
            trunk.upperTorsoHost.add(capMesh);
            capGeo.dispose();
        }
    }

    let legRightFrame = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matBone, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const relaxedUpper = { ...leg.jointSpecs.upper, limitsDeg: { x: [-48, 48], y: [-24, 24], z: [-28, 28] } };
        registerJoint(leg.upperBone, relaxedUpper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighWrapGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.34, yEndFrac: 0.66, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        leg.upperAttachFrame.add(makeMesh(`thigh_wrap_${side}`, thighWrapGeo, matLeather));
        thighWrapGeo.dispose();

        if (side === 'l') {
            const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.076 * S, 0.042 * S, 0.014 * S, 2, 2.4), 0.10);
            const kneePad = makeMesh('knee_guard_l', kneeGeo, matIron, false);
            kneePad.position.set(0, -L.upperLegLen + 0.012 * S, 0.044 * S);
            leg.upperAttachFrame.add(kneePad);
            kneeGeo.dispose();
        } else {
            legRightFrame = leg.upperAttachFrame;
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matVoid, hardware: matBrass }, {
            leg, soleH: L.soleH, scale: S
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
    addSocket('quiver_slot', trunk.upperTorsoHost, [-0.04 * S, trunk.toUpperTorsoY(L.torsoH * 0.56), -(L.torsoD * 0.5 + 0.055 * S)], [0.14, Math.PI, 0.34], {
        accepts: ['ammo_quiver']
    });
    if (legRightFrame) {
        addSocket('thigh_holster_r', legRightFrame, [-0.068 * S, -L.upperLegLen * 0.48, 0.01 * S], [0, 0, 0], {
            accepts: ['weapon_melee']
        });
    }

    addAutoCollider(animGroup, { name: 'col_skel_archer_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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