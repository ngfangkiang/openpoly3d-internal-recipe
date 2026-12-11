// Asset: skeleton_mage | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi undead archmage with exposed skeletal ribcage, modular hood/crown, skinned coattail, and dorsal phylactery halo.

export const meta = {
    id: 'skeleton_mage',
    name: 'Skeleton Mage',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'skeleton', 'mage', 'undead', 'necromancer', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_violet', options: ['crypt_violet', 'lich_frost', 'ember_cult'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.96, min: 0.86, max: 1.14, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'mage_hood', options: ['mage_hood', 'bone_crown', 'bare_skull'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crypt Archmage', values: { colorway: 'crypt_violet', accentColor: '', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'mage_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Acolyte', values: { colorway: 'crypt_violet', accentColor: '', buildWidth: 0.86, pauldronsTier: 1, headgearStyle: 'bare_skull', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Sovereign Lich', values: { colorway: 'lich_frost', accentColor: '', buildWidth: 1.14, pauldronsTier: 3, headgearStyle: 'bone_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Soulfire Lich', values: { colorway: 'lich_frost', accentColor: '#00E5FF', buildWidth: 0.96, pauldronsTier: 3, headgearStyle: 'mage_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ember Cultist', values: { colorway: 'ember_cult', accentColor: '#FF9E2C', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'bone_crown', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['necromancer_skull_staff', 'arcane_grimoire_tome', 'soul_phylactery_orb', 'crypt_altar_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHoodShell, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, bindAutoSkinByAxis,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_violet', 'lich_frost', 'ember_cult'], 'crypt_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.86, 1.14, 0.96);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['mage_hood', 'bone_crown', 'bare_skull'], 'mage_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crypt_violet: { bone: '#EAE0CC', robe: '#3E2A5E', sash: '#6E3FA3', trim: '#2A2236', metal: '#D4A24C', cavity: '#1B1624', gem: '#B44CFF' },
        lich_frost: { bone: '#DFE8EE', robe: '#223D59', sash: '#2E7C9E', trim: '#1C2633', metal: '#B8C4D0', cavity: '#141C26', gem: '#00E5FF' },
        ember_cult: { bone: '#EBD9C3', robe: '#5B232B', sash: '#A83B2E', trim: '#301E20', metal: '#D49A45', cavity: '#211417', gem: '#FF7B29' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crypt_violet;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.33 * S * buildWidth,
        torsoD: 0.23 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.455 * S,
        shoulderLocalY: 0.375 * S,
        shoulderHalfW: 0.19 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rEye: 0.064 * 0.42 * S,
        rHalo: 0.165 * S,
        rCore: 0.046 * S,
        pauldronsTier
    });

    const matBone = makeMat('mat_char_bone', 'organic_skin', { color: pal.bone, roughness: 0.44, metalness: 0.02, microKind: 'horn_bone', aoBottom: 0.78 });
    const matRobe = makeMat('mat_char_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matSash = makeMat('mat_char_sash', 'primary_surface', { color: pal.sash, roughness: 0.80, metalness: 0.03, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_char_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_char_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32 });
    const matCavity = makeMat('mat_char_cavity', 'stone_mineral', { color: pal.cavity, roughness: 0.90, metalness: 0.02 });
    const matGlass = makeMat('mat_char_vial_glass', 'glass_clear', { color: '#C8F0FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false });
    const matGem = makeMat('mat_char_soul_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.35,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matGem, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.18] });

    const matRuneDecal = makeCanvasDecal('mat_char_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 10;
        ctx.strokeRect(22, 18, w - 44, h - 36);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 46);
        ctx.lineTo(w * 0.76, h * 0.46);
        ctx.lineTo(w * 0.5, h - 46);
        ctx.lineTo(w * 0.24, h * 0.46);
        ctx.closePath();
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.46, w * 0.16, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.46, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, roughness: 0.38, metalness: 0.35,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.15,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_violet;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_char_bone) matByName.mat_char_bone.color.set(p.bone);
        if (matByName.mat_char_robe) matByName.mat_char_robe.color.set(p.robe);
        if (matByName.mat_char_sash) matByName.mat_char_sash.color.set(p.sash);
        if (matByName.mat_char_trim) matByName.mat_char_trim.color.set(p.trim);
        if (matByName.mat_char_metal) matByName.mat_char_metal.color.set(p.metal);
        if (matByName.mat_char_cavity) matByName.mat_char_cavity.color.set(p.cavity);
        if (matByName.mat_char_soul_gem) {
            matByName.mat_char_soul_gem.color.set(g);
            setDayEmissive(matByName.mat_char_soul_gem, g, 0.35);
            setNightEmissive(matByName.mat_char_soul_gem, g, 1.45);
        }
        if (matByName.mat_char_rune_decal) {
            setDayEmissive(matByName.mat_char_rune_decal, g, 0.15);
            setNightEmissive(matByName.mat_char_rune_decal, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.066 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.195 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.040 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTrim);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matTrim));
    trunk.torsoPivot.add(torsoMesh);

    const robeOuterGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.017 * S, openFrontDeg: 46, lapelFlare: 0.018 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_robe_outer', robeOuterGeo, matRobe)));
    robeOuterGeo.dispose();

    const sternumPos = torsoSpec.evalSurfaceAt(L.torsoH * 0.62, 0, 0.008 * S);
    const sternumGeo = makeRoundedBox(0.036 * S, 0.175 * S, 0.022 * S, 0.009 * S, 2, 2.4, 1.18);
    const sternumMesh = makeMesh('sternum_plate', sternumGeo, matBone);
    sternumMesh.position.set(sternumPos[0], sternumPos[1], sternumPos[2]);
    trunk.torsoPivot.add(sternumMesh);
    sternumGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ribY = L.torsoH * (0.44 + i * 0.14);
        const spanDeg = 28 + i * 6;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pts = [];
            for (let k = 0; k <= 4; k++) {
                const u = k / 4;
                const ang = sgn * THREE.MathUtils.degToRad(4 + u * spanDeg);
                const p = torsoSpec.evalSurfaceAt(ribY - u * 0.012 * S, ang, 0.007 * S);
                pts.push(p);
            }
            const ribGeo = makeTaperedTube(pts, [0.010 * S, 0.012 * S, 0.009 * S], 10, 8, { profile: 'd_trim', aspect: 0.85, capEnds: true });
            trunk.torsoPivot.add(makeMesh(`rib_${side}_${i + 1}`, ribGeo, matBone));
            ribGeo.dispose();
        }
    }

    const sashGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_waist_sash', sashGeo, matSash)));
    sashGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.005 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.062 * S, 0.026 * S, 0.010 * S, 2, 2.5), 0.12);
    const buckleFrame = makeMesh('char_belt_buckle', buckleFrameGeo, matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeSmoothBlob(0.019 * S, { scaleX: 0.85, scaleY: 1.15, scaleZ: 0.55, amp: 0.0, wSeg: 10, hSeg: 8 });
    const buckleGem = makeMesh('char_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const tabardPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, 0, 0.004 * S);
    const tabardGeo = makeSubdividedSheet(0.135 * S, 0.34 * S, 0.014 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.82, bottomWidthRatio: 1.08, curveZ: 0.032 * S, wrapCurvX: 0.65, centered: false
    });
    const tabardMesh = markNamedPart(makeMesh('front_tabard', tabardGeo, matSash));
    tabardMesh.position.set(0, 0.06 * S, tabardPos[2] + 0.004 * S);
    trunk.hipsPivot.add(tabardMesh);
    tabardGeo.dispose();
    mountSurfaceDecal('decal_tabard_rune', tabardMesh, matRuneDecal, [0.10 * S, 0.20 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.02 * S]
    });

    const bandStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, THREE.MathUtils.degToRad(58), 0.010 * S);
    const bandEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, THREE.MathUtils.degToRad(-62), 0.012 * S);
    const bandGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
        mode: 'cross_chest', clearance: 0.024 * S, strapWidth: 0.034 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('bandolier_strap', bandGeo, matTrim)));
    bandGeo.dispose();

    for (let i = 0; i < 2; i++) {
        const vialY = L.torsoH * (0.64 - i * 0.16);
        const vialAng = THREE.MathUtils.degToRad(26 - i * 34);
        const vp = torsoSpec.evalOuterSurfaceAt(vialY, vialAng, 0.022 * S);
        const vialGroup = new THREE.Group();
        vialGroup.name = `soul_vial_${i + 1}_grp`;
        vialGroup.position.set(vp[0], vp[1], vp[2]);
        vialGroup.rotation.set(0.08, vialAng * 0.6, -0.32 + (rand() - 0.5) * 0.08);
        const vBodyGeo = makeLatheProfile([
            [0, -0.028 * S], [0.014 * S, -0.026 * S], [0.016 * S, 0.004 * S],
            [0.009 * S, 0.022 * S], [0.011 * S, 0.030 * S], [0, 0.030 * S]
        ], 10);
        const vCoreGeo = makeLatheProfile([
            [0, -0.022 * S], [0.010 * S, -0.020 * S], [0.011 * S, 0.002 * S], [0, 0.008 * S]
        ], 8);
        const vCapGeo = makeLatheProfile([
            [0, 0.024 * S], [0.013 * S, 0.024 * S], [0.012 * S, 0.036 * S], [0, 0.036 * S]
        ], 8);
        vialGroup.add(makeMesh(`soul_vial_core_${i + 1}`, vCoreGeo, matGem, false));
        vialGroup.add(makeMesh(`soul_vial_glass_${i + 1}`, vBodyGeo, matGlass, false));
        vialGroup.add(makeMesh(`soul_vial_cap_${i + 1}`, vCapGeo, matMetal));
        trunk.torsoPivot.add(vialGroup);
        vBodyGeo.dispose();
        vCoreGeo.dispose();
        vCapGeo.dispose();
    }

    const pouchGeo = makeRoundedBox(0.082 * S, 0.115 * S, 0.056 * S, 0.014 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('hip_grimoire_pouch', pouchGeo, matTrim));
    pouchMesh.position.set(hipSlice.rx + 0.036 * S, 0.035 * S, 0.025 * S);
    pouchMesh.rotation.set(0.06, 0.18, -0.10);
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.030 * S, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('pouch_clasp', pouchClaspGeo, matMetal);
    pouchClasp.position.set(hipSlice.rx + 0.060 * S, 0.045 * S, 0.042 * S);
    pouchClasp.rotation.set(0.06, 0.18, -0.10);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const censerTop = [-(hipSlice.rx + 0.026 * S), 0.065 * S, 0.020 * S];
    const censerBot = [-(hipSlice.rx + 0.040 * S), -0.045 * S, 0.024 * S];
    makeStrutBetween('hip_censer_chain', censerTop, censerBot, [0.007 * S, 0.007 * S], matMetal, { embed: 0.012 * S, radialSeg: 8, parent: trunk.hipsPivot });
    const censerOrbGeo = makeLatheProfile([
        [0, -0.034 * S], [0.024 * S, -0.022 * S], [0.030 * S, 0], [0.022 * S, 0.024 * S], [0, 0.032 * S]
    ], 10);
    const censerOrb = makeMesh('hip_censer_orb', censerOrbGeo, matMetal);
    censerOrb.position.set(censerBot[0], censerBot[1] - 0.018 * S, censerBot[2]);
    trunk.hipsPivot.add(censerOrb);
    censerOrbGeo.dispose();

    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.055 * S, -(pelvisD * 0.5 + 0.016 * S)], {
        role: 'cloth_chain', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-12, 42], y: [-18, 18], z: [-18, 18] }
    });
    const robeHemGeo = makeSubdividedSheet(0.32 * S * buildWidth, 0.48 * S, 0.015 * S, {
        segX: 10, segY: 12, topWidthRatio: 0.88, bottomWidthRatio: 1.38, curveZ: -0.065 * S, wrapCurvX: 1.15, pleatAmp: 0.012 * S, pleatCount: 4, centered: false
    });
    const robeHemRig = bindAutoSkinByAxis('robe_hem_sheet', robeHemGeo, matRobe, {
        boneCount: 3, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot
    });
    robeHemRig.bones.forEach((b) => registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', axes: ['x', 'y', 'z'], limitsDeg: { x: [-12, 36], y: [-16, 16], z: [-16, 16] } }));
    robeHemGeo.dispose();

    const haloPivot = makeBonePivot('halo_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.74), -(L.torsoD * 0.5 + 0.055 * S)], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 10, spinAxis: 'z' }
    });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `halo_bracket_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.055 * S, trunk.toUpperTorsoY(L.torsoH * 0.74), -(L.torsoD * 0.42)],
            [sgn * 0.032 * S, trunk.toUpperTorsoY(L.torsoH * 0.74), -(L.torsoD * 0.5 + 0.052 * S)],
            [0.010 * S, 0.008 * S], matMetal, { embed: 0.014 * S, radialSeg: 8, parent: trunk.upperTorsoHost }
        );
    }
    const haloRingGeo = new THREE.TorusGeometry(L.rHalo, 0.013 * S, 10, 28);
    haloPivot.add(markNamedPart(makeMesh('phylactery_halo_ring', haloRingGeo, matMetal)));
    haloRingGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const spikePts = [
            [Math.cos(ang) * (L.rHalo - 0.006 * S), Math.sin(ang) * (L.rHalo - 0.006 * S), 0],
            [Math.cos(ang) * (L.rHalo + 0.068 * S), Math.sin(ang) * (L.rHalo + 0.068 * S), 0]
        ];
        const spikeGeo = makeTaperedTube(spikePts, [0.014 * S, 0.003 * S], 6, 6, { capEnds: true });
        haloPivot.add(makeMesh(`halo_spike_${i + 1}`, spikeGeo, i % 2 === 0 ? matBone : matMetal));
        spikeGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', haloPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 18, spinAxis: 'y' }
    });
    const coreGemGeo = makeLatheProfile([
        [0, -L.rCore * 1.35], [L.rCore * 0.85, 0], [0, L.rCore * 1.35]
    ], 6);
    corePivot.add(markNamedPart(makeMesh('phylactery_core_gem', coreGemGeo, matGem, false)));
    coreGemGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.052 * S, 0.058 * S, 0.115 * S, 10), matBone);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    for (let i = 0; i < 2; i++) {
        const vRingGeo = new THREE.TorusGeometry(0.056 * S, 0.009 * S, 6, 12);
        const vRing = makeMesh(`cervical_ring_${i + 1}`, vRingGeo, matBone);
        vRing.rotation.x = Math.PI * 0.5;
        vRing.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.005 * S + i * 0.032 * S), 0);
        trunk.upperTorsoHost.add(vRing);
        vRingGeo.dispose();
    }

    const collarGeo = makeLatheProfile([
        [0.066 * S, 0], [0.105 * S, 0.010 * S], [0.122 * S, 0.058 * S],
        [0.108 * S, 0.072 * S], [0.094 * S, 0.054 * S], [0.068 * S, 0.014 * S], [0.066 * S, 0]
    ], 18);
    const collarMesh = markNamedPart(makeMesh('mage_high_collar', collarGeo, matSash));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.036 * S), -0.014 * S);
    collarMesh.rotation.x = -0.14;
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const collarClaspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0, 0.008 * S);
    const collarClaspGeo = makeRoundedBox(0.048 * S, 0.048 * S, 0.022 * S, 0.009 * S, 2, 2.5);
    const collarClasp = makeMesh('collar_clasp', collarClaspGeo, matMetal);
    collarClasp.position.set(collarClaspPos[0], trunk.toUpperTorsoY(collarClaspPos[1]), collarClaspPos[2]);
    collarClasp.rotation.z = Math.PI * 0.25;
    trunk.upperTorsoHost.add(collarClasp);
    collarClaspGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matBone));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sockRimGeo = new THREE.CylinderGeometry(L.rEye * 1.48, L.rEye * 1.38, 0.018 * S, 14);
        sockRimGeo.rotateX(Math.PI * 0.5);
        const sockRim = makeMesh(`eye_socket_${tag}`, sockRimGeo, matCavity, false);
        snapToSurface(sockRim, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -0.004 * S });
        sockRimGeo.dispose();

        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: L.rEye, irisColor: gemHex, scleraColor: pal.cavity,
            pupilShape: 'round', highlightStyle: 'star', showLash: false, showEyelid: true, eyelidColor: pal.bone, skinMat: matBone
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.16 });

        const cheekGeo = makeSmoothBlob(0.024 * S, { scaleX: 1.45, scaleY: 0.72, scaleZ: 0.85, amp: 0.0, wSeg: 10, hSeg: 8 });
        const cheekMesh = makeMesh(`cheek_ridge_${tag}`, cheekGeo, matBone);
        snapToSurface(cheekMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 36, elevationDeg: -15, normalOffset: -0.006 * S });
        cheekGeo.dispose();
    }

    const nasalGeo = makeLatheProfile([
        [0, -0.018 * S], [0.014 * S, -0.012 * S], [0.009 * S, 0.014 * S], [0, 0.022 * S]
    ], 3);
    nasalGeo.scale(1.0, 1.0, 0.45);
    const nasalMesh = makeMesh('skull_nasal_cavity', nasalGeo, matCavity, false);
    snapToSurface(nasalMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: 0, elevationDeg: -14, normalOffset: -0.003 * S });
    nasalGeo.dispose();

    buildHumanoidFacialFeatures(
        headMesh, trunk.headPivot,
        { skin: matBone, lip: matCavity, oralCavity: matCavity, teeth: matBone },
        { headH: L.headH, noseStyle: 'none', mouthStyle: roleProfile.mouthStyle === 'none' ? 'sculpted_cavity' : 'sculpted_cavity' }
    );

    if (headgearStyle === 'mage_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', expand: 1.13, wallThick: 0.024 * S,
            faceOpenHalfWDeg: 58, browPeak: 0.044 * S, browOverhang: 0.056 * S,
            tailLength: 0.34 * S, tailDroop: 0.14 * S, neckDrapeDrop: 0.045 * S
        });
        const hoodMesh = markNamedPart(makeMesh('mage_hood_shell', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browPos = evalVinylHeadPoint(L.headH, 0, 44, 0.048 * S);
        const browSigilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.036 * S, 0.022 * S, 0.008 * S, 2, 2.4), 0.12);
        const browSigil = makeMesh('hood_brow_sigil', browSigilGeo, matMetal);
        browSigil.position.set(browPos[0], L.headH * 0.46 + browPos[1], browPos[2]);
        browSigil.rotation.x = -0.35;
        trunk.headPivot.add(browSigil);
        browSigilGeo.dispose();
    } else if (headgearStyle === 'bone_crown') {
        const bandGeo = new THREE.TorusGeometry(L.headRx * 0.94, 0.018 * S, 8, 24);
        const bandMesh = markNamedPart(makeMesh('lich_crown_band', bandGeo, matMetal));
        bandMesh.rotation.x = Math.PI * 0.5;
        bandMesh.position.set(0, L.headH * 0.78, 0);
        trunk.headPivot.add(bandMesh);
        bandGeo.dispose();

        const crownAzs = [-68, -32, 0, 32, 68];
        for (let i = 0; i < crownAzs.length; i++) {
            const az = crownAzs[i];
            const isCenter = az === 0;
            const baseP = evalVinylHeadPoint(L.headH, az, 48, 0.010 * S);
            const tipH = (isCenter ? 0.125 : (Math.abs(az) < 40 ? 0.095 : 0.072)) * S;
            const tipP = [baseP[0] * 1.12, baseP[1] + tipH, baseP[2] * 1.10];
            const spikeGeo = makeTaperedTube([baseP, tipP], [0.018 * S, 0.004 * S], 6, 8, { capEnds: true });
            const spikeMesh = makeMesh(`crown_spike_${i + 1}`, spikeGeo, isCenter ? matMetal : matBone);
            spikeMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(spikeMesh);
            spikeGeo.dispose();
        }
        const gemP = evalVinylHeadPoint(L.headH, 0, 48, 0.026 * S);
        const crownGemGeo = makeSmoothBlob(0.022 * S, { scaleX: 0.75, scaleY: 1.35, scaleZ: 0.65, amp: 0.0, wSeg: 8, hSeg: 8 });
        const crownGem = makeMesh('lich_crown_gem', crownGemGeo, matGem, false);
        crownGem.position.set(gemP[0], L.headH * 0.46 + gemP[1], gemP[2]);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();
    } else {
        const circGeo = new THREE.TorusGeometry(L.headRx * 0.96, 0.011 * S, 8, 24);
        const circMesh = markNamedPart(makeMesh('temple_rune_circlet', circGeo, matMetal));
        circMesh.rotation.x = Math.PI * 0.5;
        circMesh.position.set(0, L.headH * 0.74, 0);
        trunk.headPivot.add(circMesh);
        circGeo.dispose();

        const platePos = evalVinylHeadPoint(L.headH, 38, 46, 0.008 * S);
        const plateGeo = makeCurvedPatch(0.068 * S, 0.048 * S, 0.012 * S, 1.8 / (0.068 * S), 1.2 / (0.048 * S), { oval: 0.65 });
        const plateMesh = makeMesh('skull_temple_plate', plateGeo, matMetal);
        plateMesh.position.set(platePos[0], L.headH * 0.46 + platePos[1], platePos[2]);
        plateMesh.rotation.set(-0.42, 0.55, -0.18);
        trunk.headPivot.add(plateMesh);
        plateGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.055 * S, rJoint: 0.045 * S, rEnd: 0.038 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.90, clearance: 0.014 * S, flareTop: 0.006 * S, flareBot: 0.028 * S });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matSash));
        cuffGeo.dispose();

        const trimGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.78, yEndFrac: 0.92, clearance: 0.021 * S, flareTop: 0.025 * S, flareBot: 0.032 * S });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_trim_${side}`, trimGeo, matMetal));
        trimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matBone, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const boneRibGeo = makeTaperedTube([
                [sgn * 0.015 * S, 0.036 * S, 0.040 * S],
                [sgn * (pW * 0.52), 0.032 * S, 0],
                [sgn * 0.015 * S, 0.036 * S, -0.040 * S]
            ], [0.010 * S, 0.014 * S, 0.010 * S], 10, 8, { capEnds: true });
            pPivot.add(makeMesh(`pauldron_rib_${side}`, boneRibGeo, matBone));
            boneRibGeo.dispose();

            if (pauldronsTier >= 3) {
                const crestGeo = makeTaperedTube([
                    [sgn * (pW * 0.36), 0.032 * S, 0],
                    [sgn * (pW * 0.62), 0.095 * S, -0.012 * S]
                ], [0.016 * S, 0.004 * S], 6, 8, { capEnds: true });
                pPivot.add(makeMesh(`pauldron_spike_${side}`, crestGeo, matBone));
                crestGeo.dispose();

                const rOrb = 0.020 * S;
                const orbGeo = makeSmoothBlob(rOrb, { amp: 0.0, wSeg: 10, hSeg: 8 });
                const orbMesh = makeMesh(`pauldron_orb_${side}`, orbGeo, matGem, false);
                orbMesh.position.set(sgn * (pW * 0.38), 0.046 * S, 0.012 * S);
                pPivot.add(orbMesh);
                orbGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTrim, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeSmoothBlob(0.026 * S, { scaleX: 1.05, scaleY: 1.15, scaleZ: 0.65, amp: 0.0, wSeg: 10, hSeg: 8 });
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matBone);
        kneeMesh.position.set(0, -0.016 * S, 0.052 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matTrim, sole: matCavity, hardware: matMetal }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.95, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.52)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [hipSlice.rx + 0.045 * S, 0.05 * S, 0.025 * S], [0, 0, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [L.shoulderHalfW * 0.92, trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), 0.01 * S], [0, 0, 0], {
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