// Asset: succubus | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Unified vinyl_chibi

export const meta = {
    id: 'succubus',
    name: 'Gothic Succubus',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'winged_humanoid'],
    sceneTags: ['character', 'succubus', 'gothic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_velvet', options: ['crimson_velvet', 'amethyst_dusk', 'obsidian_rose'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.98, min: 0.88, max: 1.12, step: 0.06 },
        wingStyle: { type: 'select', group: 'structure', default: 'bat_spread', options: ['bat_spread', 'bat_folded', 'none'] },
        hornTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Velvet', values: { colorway: 'crimson_velvet', accentColor: '', buildWidth: 0.98, wingStyle: 'bat_spread', hornTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Imp', values: { colorway: 'crimson_velvet', accentColor: '', buildWidth: 0.88, wingStyle: 'none', hornTier: 1, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Obsidian Queen', values: { colorway: 'obsidian_rose', accentColor: '', buildWidth: 1.12, wingStyle: 'bat_spread', hornTier: 3, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Amethyst Moon', values: { colorway: 'amethyst_dusk', accentColor: '#FF3B6B', buildWidth: 0.98, wingStyle: 'bat_spread', hornTier: 3, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cloaked Dusk', values: { colorway: 'amethyst_dusk', accentColor: '#00E5FF', buildWidth: 0.94, wingStyle: 'bat_folded', hornTier: 2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['crimson_heart_staff', 'gothic_bat_wings', 'arcane_soul_lantern', 'victorian_cathedral_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, bindAutoSkinByAxis, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, makeBackMountWingChain, makeSkinnedWingMembrane,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_velvet', 'amethyst_dusk', 'obsidian_rose'], 'crimson_velvet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.12, 0.98);
    const wingStyle = pick(options.wingStyle, ['bat_spread', 'bat_folded', 'none'], 'bat_spread');
    const hornTier = clampInt(options.hornTier, 1, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, wingStyle, hornTier, nightMode, scale: S });

    const PALETTES = {
        crimson_velvet: {
            dress: '#8E1E3A', leather: '#2B1C28', membrane: '#6A1735', horn: '#261E2B',
            metal: '#D4A24C', skin: '#F1D2D8', hair: '#3A1829', gem: '#FF3B6B', blush: '#FF7A8A'
        },
        amethyst_dusk: {
            dress: '#4E2B6E', leather: '#221833', membrane: '#3C1F5C', horn: '#221B30',
            metal: '#C9B2D9', skin: '#E9CEE0', hair: '#251D3D', gem: '#B45CFF', blush: '#F48FB1'
        },
        obsidian_rose: {
            dress: '#2B2230', leather: '#1D1822', membrane: '#581A30', horn: '#1F1A24',
            metal: '#D8966C', skin: '#F3D5CE', hair: '#26232E', gem: '#FF5E7E', blush: '#FF8A80'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_velvet;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.33 * S * buildWidth,
        torsoD: 0.23 * S,
        pelvisD: 0.21 * S,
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
        wingScapulaHalfW: 0.056 * S,
        wingHumerusLen: 0.21 * S,
        wingRadiusLen: 0.27 * S,
        wingManusLen: 0.26 * S,
        wingFold: wingStyle === 'bat_folded' ? 0.60 : 0.0
    });

    const matSkin = makeMat('mat_succubus_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_succubus_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.0 });
    const matDress = makeMat('mat_succubus_dress', 'primary_surface', { color: pal.dress, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_succubus_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.05, microKind: 'leather' });
    const matMembrane = makeMat('mat_succubus_membrane', 'cloth_accent', { color: pal.membrane, roughness: 0.56, metalness: 0.04, side: THREE.DoubleSide, microKind: 'leather' });
    const matHorn = makeMat('mat_succubus_horn', 'stone_mineral', { color: pal.horn, roughness: 0.36, metalness: 0.08, microKind: 'horn_bone' });
    const matHair = makeMat('mat_succubus_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matMetal = makeMat('mat_succubus_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matGem = makeMat('mat_succubus_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28, nightEmissive: gemHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matTabardDecal = makeCanvasDecal('mat_succubus_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.14);
        ctx.lineTo(w * 0.82, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.86);
        ctx.lineTo(w * 0.18, h * 0.5);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.30);
        ctx.lineTo(w * 0.66, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.70);
        ctx.lineTo(w * 0.34, h * 0.5);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, roughness: 0.34, metalness: 0.42, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_velvet;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_succubus_skin) matByName.mat_succubus_skin.color.set(p.skin);
        if (matByName.mat_succubus_blush) matByName.mat_succubus_blush.color.set(p.blush);
        if (matByName.mat_succubus_dress) matByName.mat_succubus_dress.color.set(p.dress);
        if (matByName.mat_succubus_leather) matByName.mat_succubus_leather.color.set(p.leather);
        if (matByName.mat_succubus_membrane) matByName.mat_succubus_membrane.color.set(p.membrane);
        if (matByName.mat_succubus_horn) matByName.mat_succubus_horn.color.set(p.horn);
        if (matByName.mat_succubus_hair) matByName.mat_succubus_hair.color.set(p.hair);
        if (matByName.mat_succubus_metal) matByName.mat_succubus_metal.color.set(p.metal);
        if (matByName.mat_succubus_gem) {
            matByName.mat_succubus_gem.color.set(g);
            setDayEmissive(matByName.mat_succubus_gem, g, 0.28);
            setNightEmissive(matByName.mat_succubus_gem, g, 1.40);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.78, hipFlare: 1.06
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, L.pelvisD), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const bodiceGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.78, {
        clearance: 0.013 * S, thickness: 0.015 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_bodice', bodiceGeo, matDress)));
    bodiceGeo.dispose();

    const corsetBeltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.16 * S, {
        overOuterGarment: true, thickness: 0.015 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_corset_belt', corsetBeltGeo, matLeather)));
    corsetBeltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.105 * S, 0, 0.005 * S);
    const buckleFrameGeo = makeRoundedBox(0.056 * S, 0.050 * S, 0.020 * S, 0.008 * S, 2, 2.5);
    const buckleFrame = makeMesh('corset_buckle_frame', buckleFrameGeo, matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGem = makeMesh('corset_buckle_gem', makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    buckleGem.scale.set(0.9, 1.15, 0.55);
    trunk.torsoPivot.add(buckleGem);

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, 0, 0.006 * S);
    const broochPts = [[0, -0.026 * S], [0.022 * S, 0.002 * S], [0.016 * S, 0.020 * S], [0, 0.010 * S], [-0.016 * S, 0.020 * S], [-0.022 * S, 0.002 * S]];
    const broochFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(broochPts, 0.014 * S, 0.003 * S, { axis: 'z' }), 0.14);
    const broochFrame = makeMesh('chest_brooch_frame', broochFrameGeo, matMetal);
    broochFrame.position.set(broochPos[0], trunk.toUpperTorsoY(broochPos[1]), broochPos[2]);
    trunk.upperTorsoHost.add(broochFrame);
    broochFrameGeo.dispose();

    const broochGem = makeMesh('chest_brooch_gem', makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), matGem, false);
    broochGem.position.set(broochPos[0], trunk.toUpperTorsoY(broochPos[1]), broochPos[2] + 0.010 * S);
    broochGem.scale.set(0.95, 1.1, 0.55);
    trunk.upperTorsoHost.add(broochGem);

    const backCorsetPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.36, Math.PI, 0.004 * S);
    const backLacingPlate = makeMesh('back_corset_panel', makeRoundedBox(0.085 * S, 0.16 * S, 0.016 * S, 0.005 * S, 2, 2.4), matLeather);
    backLacingPlate.position.set(backCorsetPos[0], backCorsetPos[1], backCorsetPos[2]);
    trunk.torsoPivot.add(backLacingPlate);
    for (let i = 0; i < 3; i++) {
        const laceBar = makeMesh(`back_corset_stud_${i + 1}`, makeRoundedBox(0.052 * S, 0.010 * S, 0.014 * S, 0.003 * S, 2, 2.4), matMetal);
        laceBar.position.set(0, backCorsetPos[1] + (i - 1) * 0.042 * S, backCorsetPos[2] - 0.009 * S);
        trunk.torsoPivot.add(laceBar);
    }

    const frontTabardGeo = makeRoundedBox(0.145 * S * buildWidth, 0.23 * S, 0.016 * S, 0.006 * S, 2, 2.4, 0.86);
    const frontTabard = markNamedPart(makeMesh('skirt_front_tabard', frontTabardGeo, matDress));
    frontTabard.position.set(0, -0.085 * S, L.pelvisD * 0.5 + 0.014 * S);
    frontTabard.rotation.x = -0.10;
    trunk.hipsPivot.add(frontTabard);
    frontTabardGeo.dispose();
    mountSurfaceDecal('skirt_sigil_decal', frontTabard, matTabardDecal, [0.10 * S, 0.13 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.hipsPivot
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const flounceGeo = makeRoundedBox(0.022 * S, 0.21 * S, 0.18 * S, 0.008 * S, 2, 2.4, 0.85);
        const flounce = makeMesh(`skirt_side_flounce_${side}`, flounceGeo, matDress);
        flounce.position.set(sgn * (pelvisW * 0.5 + 0.012 * S), -0.07 * S, -0.005 * S);
        flounce.rotation.z = sgn * 0.16;
        trunk.hipsPivot.add(flounce);
        flounceGeo.dispose();
    }

    const skirtBackPivot = makeBonePivot('skirt_back_pivot', trunk.hipsPivot, [0, 0.04 * S, -(L.pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 42], y: [-18, 18], z: [-18, 18] }
    });
    const skirtBackGeo = makeSubdividedSheet(0.28 * S * buildWidth, 0.30 * S, 0.012 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.72, bottomWidthRatio: 1.38,
        curveZ: -0.055 * S, wrapCurvX: 1.35, pleatAmp: 0.010 * S, pleatCount: 4, centered: false
    });
    const skirtBackRig = bindAutoSkinByAxis('skirt_back_bustle', skirtBackGeo, matDress, {
        boneCount: 2, bonePrefix: 'skirt_back', axis: 'y', invert: true, pinRoot: true, parent: skirtBackPivot
    });
    skirtBackRig.mesh.receiveShadow = false;
    skirtBackGeo.dispose();

    const hipPouch = markNamedPart(makeMesh('hip_pouch_l', makeRoundedBox(0.072 * S, 0.082 * S, 0.044 * S, 0.014 * S, 2, 2.5), matLeather));
    hipPouch.position.set(pelvisW * 0.5 + 0.026 * S, 0.02 * S, 0.032 * S);
    hipPouch.rotation.set(0.05, 0.25, 0.14);
    trunk.hipsPivot.add(hipPouch);
    const hipPouchClasp = makeMesh('hip_pouch_clasp_l', makeRoundedBox(0.022 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.5), matMetal);
    hipPouchClasp.position.set(0, 0.014 * S, 0.022 * S);
    hipPouch.add(hipPouchClasp);

    const hipBow = makeMesh('hip_ribbon_bow_r', makeRoundedBox(0.036 * S, 0.048 * S, 0.068 * S, 0.012 * S, 2, 2.5), matDress);
    hipBow.position.set(-(pelvisW * 0.5 + 0.016 * S), 0.03 * S, 0.018 * S);
    hipBow.rotation.set(0, -0.22, -0.18);
    trunk.hipsPivot.add(hipBow);

    const rNeck = 0.056 * S;
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(rNeck * 0.94, rNeck * 1.08, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const chokerPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        chokerPts.push([Math.sin(a) * (rNeck + 0.009 * S), trunk.toUpperTorsoY(L.torsoH + 0.004 * S), Math.cos(a) * (rNeck + 0.009 * S)]);
    }
    const chokerGeo = makeTaperedTube(chokerPts, 0.011 * S, 16, 8, { closed: true, profile: 'strap', aspect: 1.5 });
    trunk.upperTorsoHost.add(makeMesh('char_choker_band', chokerGeo, matLeather));
    chokerGeo.dispose();

    const chokerGem = makeMesh('char_choker_gem', makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)), matGem, false);
    chokerGem.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.006 * S), rNeck + 0.019 * S);
    trunk.upperTorsoHost.add(chokerGem);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
        const blushMesh = makeMesh(`cheek_blush_${tag}`, new THREE.SphereGeometry(0.022 * S, 10, 8), matBlush, false);
        blushMesh.scale.set(1.4, 0.72, 0.35);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, { hasAhoge: true, partXRatio: 0.16 });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earRoot = evalVinylHeadPoint(L.headH, sgn * 88, -6, -0.010 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earRoot[0], earRoot[1] + L.headH * 0.46, earRoot[2]], {
            role: 'ear_emote', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-18, 18], z: [-15, 15] }
        });
        const earPts = [[0, 0, 0], [sgn * 0.048 * S, 0.012 * S, -0.018 * S], [sgn * 0.095 * S, 0.030 * S, -0.044 * S]];
        const earGeo = makeTaperedTube(earPts, [0.020 * S, 0.015 * S, 0.003 * S], 10, 8, { profile: 'blade_lock', aspect: 0.55 });
        earPivot.add(markNamedPart(makeMesh(`ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        const cuffGeo = new THREE.TorusGeometry(0.013 * S, 0.0035 * S, 8, 12);
        const earCuff = makeMesh(`ear_cuff_${side}`, cuffGeo, matMetal);
        earCuff.position.set(sgn * 0.052 * S, 0.014 * S, -0.020 * S);
        earCuff.rotation.set(0, sgn * 0.35, Math.PI * 0.5);
        earPivot.add(earCuff);
        cuffGeo.dispose();

        const hornRoot = evalVinylHeadPoint(L.headH, sgn * 36, 54, -0.016 * S);
        const hx = hornRoot[0];
        const hy = hornRoot[1] + L.headH * 0.46;
        const hz = hornRoot[2];
        const hScale = 0.88 + hornTier * 0.14;
        const hornPts = [
            [hx, hy, hz],
            [hx + sgn * 0.055 * S * hScale, hy + 0.068 * S * hScale, hz - 0.015 * S],
            [hx + sgn * 0.105 * S * hScale, hy + 0.135 * S * hScale, hz - 0.058 * S * hScale],
            [hx + sgn * 0.075 * S * hScale, hy + 0.210 * S * hScale, hz - 0.078 * S * hScale],
            [hx + sgn * 0.032 * S * hScale, hy + 0.255 * S * hScale, hz - 0.048 * S * hScale]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.032 * S, 0.025 * S, 0.018 * S, 0.011 * S, 0.003 * S], 16, 10);
        trunk.headPivot.add(markNamedPart(makeMesh(`horn_${side}`, hornGeo, matHorn)));
        hornGeo.dispose();

        if (hornTier >= 2) {
            const ringCount = side === 'l' ? 2 : 1;
            for (let rIdx = 0; rIdx < ringCount; rIdx++) {
                const pt = hornPts[1 + rIdx];
                const rRing = (0.026 - rIdx * 0.006) * S;
                const hRingGeo = new THREE.TorusGeometry(rRing, 0.0045 * S, 8, 14);
                const hRing = makeMesh(`horn_ring_${side}_${rIdx + 1}`, hRingGeo, matMetal);
                hRing.position.set(pt[0], pt[1], pt[2]);
                hRing.rotation.set(Math.PI * 0.42, sgn * 0.30, sgn * 0.38);
                trunk.headPivot.add(hRing);
                hRingGeo.dispose();
            }
        }
    }

    if (hornTier >= 3) {
        const crownAnchor = evalVinylHeadPoint(L.headH, 0, 56, 0.014 * S);
        const tiaraPts = [
            [-0.082 * S, 0, -0.024 * S],
            [-0.045 * S, 0.018 * S, -0.004 * S],
            [0, 0.042 * S, 0.008 * S],
            [0.045 * S, 0.018 * S, -0.004 * S],
            [0.082 * S, 0, -0.024 * S]
        ];
        const tiaraGeo = makeTaperedTube(tiaraPts, [0.005 * S, 0.008 * S, 0.011 * S, 0.008 * S, 0.005 * S], 14, 8);
        const tiaraMesh = markNamedPart(makeMesh('gothic_tiara', tiaraGeo, matMetal));
        tiaraMesh.position.set(crownAnchor[0], crownAnchor[1] + L.headH * 0.46, crownAnchor[2]);
        trunk.headPivot.add(tiaraMesh);
        tiaraGeo.dispose();

        const tiaraGem = makeMesh('gothic_tiara_gem', makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)), matGem, false);
        tiaraGem.position.set(crownAnchor[0], crownAnchor[1] + L.headH * 0.46 + 0.042 * S, crownAnchor[2] + 0.012 * S);
        tiaraGem.scale.set(0.85, 1.25, 0.55);
        trunk.headPivot.add(tiaraGem);
    }

    const limScale = roleProfile.limitsScale || 1.0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.052 * S, rJoint: 0.044 * S, rEnd: 0.038 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const puffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.04, yEndFrac: 0.52, clearance: 0.018 * S, flareTop: 0.010 * S, flareBot: 0.008 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_puff_${side}`, puffGeo, matDress));
        puffGeo.dispose();

        const cuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.88, clearance: 0.013 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`gauntlet_cuff_${side}`, cuffGeo, matLeather));
        cuffGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-Math.round(40 * limScale), Math.round(40 * limScale)], z: side === 'l' ? [-15, 35] : [-35, 15] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        if (side === 'l') {
            const garterGeo = makeConformedLimbCuff(leg, {
                segment: 'upper', yStartFrac: 0.34, yEndFrac: 0.50, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
            });
            leg.upperAttachFrame.add(makeMesh('thigh_garter_l', garterGeo, matLeather));
            garterGeo.dispose();
            const garterBuckle = makeMesh('thigh_garter_buckle_l', makeRoundedBox(0.022 * S, 0.026 * S, 0.014 * S, 0.004 * S, 2, 2.5), matMetal);
            garterBuckle.position.set(0.062 * S, -L.upperLegLen * 0.42, 0.012 * S);
            leg.upperAttachFrame.add(garterBuckle);
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHorn, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasBuckle: true });
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.035 * S, -(L.pelvisD * 0.44)], {
        role: 'tail_base', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    });
    const tailPts = [
        [0, 0, 0.02 * S],
        [0, -0.04 * S, -0.14 * S],
        [-0.08 * S, -0.09 * S, -0.28 * S],
        [-0.19 * S, -0.02 * S, -0.35 * S],
        [-0.24 * S, 0.11 * S, -0.32 * S]
    ];
    const tailRig = makeSkinnedTube('demon_tail', tailPts, [0.022 * S, 0.016 * S, 0.013 * S, 0.011 * S, 0.008 * S], matHorn, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 18, radialSeg: 8
    });
    const spadePts = [
        [0, -0.020 * S],
        [0.042 * S, 0.012 * S],
        [0.026 * S, 0.046 * S],
        [0, 0.072 * S],
        [-0.026 * S, 0.046 * S],
        [-0.042 * S, 0.012 * S]
    ];
    const spadeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spadePts, 0.014 * S, 0.004 * S, { axis: 'z' }), 0.14);
    const tailSpade = markNamedPart(makeMesh('tail_spade_tip', spadeGeo, matDress));
    tailSpade.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1] - 0.008 * S, tailRig.tipLocalPos[2]);
    tailSpade.rotation.set(0.22, -0.35, 0.25);
    tailRig.tipBone.add(tailSpade);
    spadeGeo.dispose();

    const tailGem = makeMesh('tail_spade_gem', makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)), matGem, false);
    tailGem.position.set(0, 0.024 * S, 0.010 * S);
    tailSpade.add(tailGem);

    if (wingStyle !== 'none') {
        const wingHub = markNamedPart(makeBonePivot('wing_hub_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -(L.torsoD * 0.44)], {
            role: 'wing_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 12] }
        }));
        const wingClasp = makeMesh('wing_hub_clasp', makeRoundedBox(0.11 * S, 0.095 * S, 0.036 * S, 0.012 * S, 2, 2.5), matMetal);
        wingClasp.position.set(0, 0, -0.008 * S);
        wingHub.add(wingClasp);

        for (const side of ['l', 'r']) {
            const chain = makeBackMountWingChain(side, wingHub, {
                space: 'humanoid_back', wingType: 'bat_dragon', scale: S * 0.85,
                scapulaHalfW: L.wingScapulaHalfW,
                humerusLength: L.wingHumerusLen, radiusLength: L.wingRadiusLen, manusLength: L.wingManusLen,
                foldAmount: L.wingFold
            });
            const sgn = chain.sgn;
            chain.shoulderHost.add(makeMesh(`wing_humerus_${side}`, makeTaperedTube([[0, 0, 0], chain.humerusEndLocal], [0.020 * S, 0.015 * S], 10, 8), matHorn));
            chain.elbowHost.add(makeMesh(`wing_radius_${side}`, makeTaperedTube([[0, 0, 0], chain.radiusEndLocal], [0.016 * S, 0.012 * S], 10, 8), matHorn));
            chain.wristHost.add(makeMesh(`wing_manus_${side}`, makeTaperedTube([[0, 0, 0], chain.manusEndLocal], [0.012 * S, 0.005 * S], 10, 8), matHorn));

            const thumbClaw = makeMesh(`wing_claw_${side}`, makeTaperedTube([[0, 0, 0], [sgn * 0.028 * S, 0.056 * S, 0.024 * S]], [0.010 * S, 0.0025 * S], 8, 6), matHorn);
            chain.wristHost.add(thumbClaw);

            let fIdx = 0;
            for (const spar of chain.fingerSparsInWrist) {
                if (spar.isLeadingEdge) continue;
                fIdx++;
                chain.wristHost.add(makeMesh(`wing_finger_${fIdx}_${side}`, makeTaperedTube([spar.start, spar.end], [0.009 * S, 0.0035 * S], 8, 6), matHorn));
            }

            makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
                scallopDepth: 0.20, camber: 0.032, billow: 0.020, curvesInRootBoneSpace: true, receiveShadow: false
            });

            addCollider({
                name: `col_wing_${side}`, type: 'box', parentNode: chain.elbowPivot,
                center: [chain.radiusEndLocal[0] * 0.5, chain.radiusEndLocal[1] * 0.5 - 0.09 * S, chain.radiusEndLocal[2] * 0.5],
                halfExtents: [L.wingRadiusLen * 0.62, 0.20 * S, 0.06 * S], layer: 'character'
            });
        }
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.035 * S, 0.02 * S, 0.032 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.92, trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), 0.01 * S], [0, 0, 0], {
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