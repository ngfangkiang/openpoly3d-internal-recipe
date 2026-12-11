// Asset: skeleton_rogue | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Undead Assassin / Agile Rogue | Hybrid Skinned Biped (vinyl_chibi)
export const meta = {
    id: 'skeleton_rogue',
    name: 'Skeleton Rogue',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'skeleton', 'rogue', 'assassin', 'undead', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_shadow', options: ['crypt_shadow', 'crimson_bandit', 'spectral_wraith'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.98, min: 0.86, max: 1.14, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'assassin_hood', options: ['assassin_hood', 'bandana_skull', 'bare_skull'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crypt Shadow', values: { colorway: 'crypt_shadow', accentColor: '', buildWidth: 0.98, pauldronsTier: 2, headgearStyle: 'assassin_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Crypt Scout', values: { colorway: 'crypt_shadow', accentColor: '', buildWidth: 0.86, pauldronsTier: 1, headgearStyle: 'bare_skull', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson Dread', values: { colorway: 'crimson_bandit', accentColor: '', buildWidth: 1.14, pauldronsTier: 3, headgearStyle: 'assassin_hood', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Spectral Wraith', values: { colorway: 'spectral_wraith', accentColor: '#00E5FF', buildWidth: 0.98, pauldronsTier: 2, headgearStyle: 'bandana_skull', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bandit Skirmisher', values: { colorway: 'crimson_bandit', accentColor: '#FF9E2C', buildWidth: 0.93, pauldronsTier: 1, headgearStyle: 'bandana_skull', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cursed_bone_dagger', 'crypt_thief_quiver', 'dungeon_soul_lantern', 'ancient_crypt_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHoodShell, makeHelmetShell,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_shadow', 'crimson_bandit', 'spectral_wraith'], 'crypt_shadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.86, 1.14, 0.98);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['assassin_hood', 'bandana_skull', 'bare_skull'], 'assassin_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crypt_shadow: { bone: '#EDE4D0', cloth: '#2B313F', leather: '#4B3424', under: '#1E222B', metal: '#B8C4D0', soul: '#39E68A' },
        crimson_bandit: { bone: '#E8DCC6', cloth: '#8E2B38', leather: '#3D271C', under: '#231D22', metal: '#D4A24C', soul: '#FF9E2C' },
        spectral_wraith: { bone: '#DCEAE8', cloth: '#223846', leather: '#242A36', under: '#17202A', metal: '#98B2C2', soul: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crypt_shadow;
    const soulHex = resolveHex(accentColor, pal.soul);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.33 * S * buildWidth, torsoD: 0.235 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.192 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    const matBone = makeMat('mat_char_bone', 'organic_skin', { color: pal.bone, roughness: 0.44, metalness: 0.02, microKind: 'horn_bone' });
    const matCloth = makeMat('mat_char_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matUnder = makeMat('mat_char_under', 'primary_surface', { color: pal.under, roughness: 0.88, metalness: 0.02, aoBottom: 0.72 });
    const matMetal = makeMat('mat_char_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matSoul = makeMat('mat_char_soul', 'emissive_core', {
        color: soulHex, roughness: 0.12, metalness: 0.10,
        emissive: soulHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: soulHex, dayEmissiveIntensity: 0.35, nightEmissive: soulHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCrestDecal = makeCanvasDecal('mat_rogue_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2A221E';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.bone;
        ctx.lineWidth = w * 0.055;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.28, h * 0.72);
        ctx.lineTo(w * 0.72, h * 0.28);
        ctx.moveTo(w * 0.72, h * 0.72);
        ctx.lineTo(w * 0.28, h * 0.28);
        ctx.stroke();
        ctx.fillStyle = pal.bone;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, w * 0.17, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = soulHex;
        ctx.beginPath();
        ctx.arc(w * 0.43, h * 0.43, w * 0.04, 0, Math.PI * 2);
        ctx.arc(w * 0.57, h * 0.43, w * 0.04, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.48, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_shadow;
        const sHex = rHex(applied.accentColor, p.soul);
        if (matByName.mat_char_bone) matByName.mat_char_bone.color.set(p.bone);
        if (matByName.mat_char_cloth) matByName.mat_char_cloth.color.set(p.cloth);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_under) matByName.mat_char_under.color.set(p.under);
        if (matByName.mat_char_metal) matByName.mat_char_metal.color.set(p.metal);
        if (matByName.mat_char_soul) {
            matByName.mat_char_soul.color.set(sHex);
            setDayEmissive(matByName.mat_char_soul, sHex, 0.35);
            setNightEmissive(matByName.mat_char_soul, sHex, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.066 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.195 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    for (const sgn of [-1, 1]) {
        const hipBoneGeo = makeRoundedBox(0.056 * S, 0.042 * S, 0.046 * S, 0.014 * S, 2, 2.4);
        const hipBone = makeMesh(`pelvis_crest_${sgn > 0 ? 'l' : 'r'}`, hipBoneGeo, matBone);
        hipBone.position.set(sgn * (pelvisW * 0.44), 0.052 * S, 0.035 * S);
        hipBone.rotation.set(0, sgn * 0.25, sgn * 0.18);
        trunk.hipsPivot.add(hipBone);
        hipBoneGeo.dispose();
    }

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matUnder));
    trunk.torsoPivot.add(torsoMesh);

    const ribHeights = [0.20 * S, 0.27 * S, 0.34 * S];
    for (let i = 0; i < ribHeights.length; i++) {
        const ribY = ribHeights[i];
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - 0.017 * S, ribY + 0.017 * S, {
            isTrimBand: true, clearance: 0.006 * S, thickness: 0.012 * S
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh(`rib_band_${i + 1}`, ribGeo, matBone)));
        ribGeo.dispose();
    }

    const sternumPos = torsoSpec.evalSurfaceAt(0.275 * S, 0, 0.008 * S);
    const sternumGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.19 * S, 0.022 * S, 0.009 * S, 2, 2.4, 1.15), 0.10);
    const sternum = makeMesh('sternum_bone', sternumGeo, matBone);
    sternum.position.set(sternumPos[0], sternumPos[1], sternumPos[2]);
    trunk.torsoPivot.add(sternum);
    sternumGeo.dispose();

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, L.torsoH * 0.94, {
        openFrontDeg: 74, clearance: 0.014 * S, thickness: 0.015 * S, lapelFlare: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('rogue_vest', vestGeo, matLeather)));
    vestGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const vY = (0.14 + i * 0.075) * S;
        const vPos = torsoSpec.evalOuterSurfaceAt(vY, Math.PI, 0.004 * S);
        const vGeo = makeRoundedBox(0.032 * S, 0.036 * S, 0.028 * S, 0.009 * S, 2, 2.3);
        const vert = makeMesh(`spine_vert_${i + 1}`, vGeo, matBone);
        vert.position.set(vPos[0], vPos[1], vPos[2]);
        vert.rotation.x = 0.16;
        trunk.torsoPivot.add(vert);
        vGeo.dispose();
    }

    const backPlatePos = torsoSpec.evalOuterSurfaceAt(0.28 * S, Math.PI, 0.006 * S);
    const backHarnessGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.026 * S, 0.010 * S, 2, 2.4);
    const backHarness = makeMesh('back_harness_plate', backHarnessGeo, matLeather);
    backHarness.position.set(backPlatePos[0], trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2]);
    trunk.upperTorsoHost.add(backHarness);
    backHarnessGeo.dispose();

    const rMedallion = 0.048 * S;
    const medGeo = makeLatheProfile([
        [0, -0.008 * S], [rMedallion, -0.008 * S], [rMedallion, 0.005 * S], [rMedallion * 0.92, 0.009 * S], [0, 0.009 * S]
    ], 16);
    const medMesh = makeMesh('back_crest_medallion', medGeo, matMetal);
    medMesh.rotation.x = -Math.PI * 0.5;
    medMesh.position.set(0, trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2] - 0.015 * S);
    trunk.upperTorsoHost.add(medMesh);
    medGeo.dispose();
    mountSurfaceDecal('back_crest_decal', medMesh, matCrestDecal, [rMedallion * 1.65, rMedallion * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('char_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.052 * S, 0.024 * S, 0.009 * S, 2, 2.5), 0.12);
    const buckle = makeMesh('char_belt_buckle', buckleGeo, matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const beltGemGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.016 * S, 0.007 * S, 2, 2.2);
    const beltGem = makeMesh('char_belt_gem', beltGemGeo, matSoul, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    beltGem.rotation.z = Math.PI * 0.25;
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.42, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.09 * S, -1.15, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('rogue_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (let i = 0; i < 2; i++) {
        const kY = (0.31 - i * 0.068) * S;
        const kAng = 0.22 - i * 0.34;
        const kPos = torsoSpec.evalOuterSurfaceAt(kY, kAng, 0.014 * S);
        const hiltGeo = makeRoundedBox(0.018 * S, 0.056 * S, 0.016 * S, 0.005 * S, 2, 2.4);
        const hilt = makeMesh(`bandolier_knife_${i + 1}`, hiltGeo, matMetal);
        hilt.position.set(kPos[0], kPos[1], kPos[2]);
        hilt.rotation.set(0.12, kAng, -0.58);
        trunk.torsoPivot.add(hilt);
        hiltGeo.dispose();
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.07 * S, -Math.PI * 0.46, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.072 * S, 0.078 * S, 0.014 * S, 2, 2.4);
    const hipPouch = makeMesh('hip_pouch_r', pouchGeo, matLeather);
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    hipPouch.rotation.z = -0.14;
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const claspGeo = makeRoundedBox(0.018 * S, 0.016 * S, 0.022 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp', claspGeo, matMetal);
    pouchClasp.position.set(pouchPos[0] - 0.024 * S, pouchPos[1] + 0.008 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    claspGeo.dispose();

    const vialPos = torsoSpec.evalOuterSurfaceAt(0.075 * S, Math.PI * 0.44, 0.014 * S);
    const vialGeo = makeLatheProfile([
        [0, -0.028 * S], [0.022 * S, -0.024 * S], [0.024 * S, 0.004 * S], [0.012 * S, 0.022 * S], [0.014 * S, 0.030 * S], [0, 0.030 * S]
    ], 12);
    const hipVial = makeMesh('hip_soul_vial_l', vialGeo, matSoul, false);
    hipVial.position.set(vialPos[0], vialPos[1], vialPos[2]);
    hipVial.rotation.z = 0.18;
    trunk.torsoPivot.add(hipVial);
    vialGeo.dispose();

    for (const sgn of [-1, 1]) {
        const bPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, Math.PI - sgn * 0.42, 0.012 * S);
        const bombGeo = makeLatheProfile([
            [0, -0.026 * S], [0.026 * S, -0.012 * S], [0.026 * S, 0.012 * S], [0.012 * S, 0.026 * S], [0, 0.028 * S]
        ], 12);
        const bomb = makeMesh(`back_smoke_bomb_${sgn > 0 ? 'l' : 'r'}`, bombGeo, matMetal);
        bomb.position.set(bPos[0], bPos[1], bPos[2]);
        trunk.torsoPivot.add(bomb);
        bombGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.052 * S, 0.058 * S, 0.115 * S, 12), matBone);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    for (let i = 0; i < 2; i++) {
        const nRingGeo = makeLatheProfile([
            [0, -0.008 * S], [0.060 * S, -0.006 * S], [0.062 * S, 0.006 * S], [0, 0.008 * S]
        ], 12);
        const nRing = makeMesh(`neck_vert_${i + 1}`, nRingGeo, matBone);
        nRing.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.005 * S + i * 0.026 * S), 0);
        trunk.upperTorsoHost.add(nRing);
        nRingGeo.dispose();
    }

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matBone));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rOrbit = 0.095 * L.headH;
    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const orbitGeo = makeRoundedBox(rOrbit * 1.9, rOrbit * 1.75, rOrbit * 0.9, rOrbit * 0.45, 2, 2.3);
        const orbitMesh = makeMesh(`orbit_socket_${tag}`, orbitGeo, matUnder, false);
        snapToSurface(orbitMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rOrbit * 0.28 });
        orbitGeo.dispose();

        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: soulHex, scleraColor: '#1E222B',
            pupilShape: 'round', highlightStyle: 'star', showLash: false, showEyelid: true, eyelidColor: pal.bone, skinMat: matBone
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const browPt = evalVinylHeadPoint(L.headH, sgn * 22, 13, 0.008 * S);
        const browGeo = makeRoundedBox(0.062 * S, 0.020 * S, 0.024 * S, 0.007 * S, 2, 2.3);
        const browMesh = makeMesh(`skull_brow_${tag}`, browGeo, matBone);
        browMesh.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        browMesh.rotation.set(0.10, sgn * 0.34, -sgn * 0.22);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();

        const cheekPt = evalVinylHeadPoint(L.headH, sgn * 34, -15, 0.006 * S);
        const cheekGeo = makeRoundedBox(0.052 * S, 0.026 * S, 0.028 * S, 0.009 * S, 2, 2.3);
        const cheekMesh = makeMesh(`skull_cheek_${tag}`, cheekGeo, matBone);
        cheekMesh.position.set(cheekPt[0], L.headH * 0.46 + cheekPt[1], cheekPt[2]);
        cheekMesh.rotation.set(0, sgn * 0.52, sgn * 0.14);
        trunk.headPivot.add(cheekMesh);
        cheekGeo.dispose();
    }

    const nosePt = evalVinylHeadPoint(L.headH, 0, -15, 0.002 * S);
    const noseCavGeo = makeRoundedBox(0.032 * S, 0.044 * S, 0.022 * S, 0.009 * S, 2, 2.2, 0.65);
    const noseCav = makeMesh('skull_nasal_cavity', noseCavGeo, matUnder, false);
    noseCav.position.set(nosePt[0], L.headH * 0.46 + nosePt[1], nosePt[2]);
    trunk.headPivot.add(noseCav);
    noseCavGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matBone, lip: matBone, oralCavity: matUnder, teeth: matBone
    }, { headH: L.headH, noseStyle: 'none', mouthStyle: 'sculpted_cavity' });

    if (headgearStyle === 'assassin_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl', expand: 1.12, crownExpand: 1.15, sideExpand: 1.12, backExpand: 1.16,
            faceOpenHalfWDeg: 52, faceTopElevDeg: 28, faceBotElevDeg: -42,
            browPeak: 0.030 * S, browOverhang: 0.026 * S, tailLength: 0.25 * S, tailDroop: 0.075 * S, neckDrapeDrop: 0.075 * S
        });
        const hoodMesh = markNamedPart(makeMesh('assassin_hood', hoodGeo, matCloth));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const claspPt = evalVinylHeadPoint(L.headH, 0, -48, 0.024 * S);
        const hoodClaspGeo = makeRoundedBox(0.038 * S, 0.026 * S, 0.020 * S, 0.006 * S, 2, 2.4);
        const hoodClasp = makeMesh('hood_clasp', hoodClaspGeo, matMetal);
        hoodClasp.position.set(claspPt[0], L.headH * 0.46 + claspPt[1], claspPt[2]);
        trunk.headPivot.add(hoodClasp);
        hoodClaspGeo.dispose();
    } else if (headgearStyle === 'bandana_skull') {
        const bandGeo = makeHelmetShell(L.headH, {
            style: 'open_face', expand: 1.05, crownExpand: 1.055, sideExpand: 1.05, backExpand: 1.06,
            faceOpenHalfWDeg: 66, faceTopElevDeg: 18, bottomCutRatio: -0.02, rimBevel: 0.008 * S
        });
        const bandMesh = markNamedPart(makeMesh('rogue_bandana', bandGeo, matCloth));
        bandMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(bandMesh);
        bandGeo.dispose();

        const knotPt = evalVinylHeadPoint(L.headH, -142, 6, 0.016 * S);
        const knotGeo = makeRoundedBox(0.044 * S, 0.036 * S, 0.036 * S, 0.012 * S, 2, 2.3);
        const knotMesh = makeMesh('bandana_knot', knotGeo, matCloth);
        knotMesh.position.set(knotPt[0], L.headH * 0.46 + knotPt[1], knotPt[2]);
        trunk.headPivot.add(knotMesh);
        knotGeo.dispose();

        for (let i = 0; i < 2; i++) {
            const tGeo = makeTaperedTube([
                [knotPt[0], L.headH * 0.46 + knotPt[1], knotPt[2]],
                [knotPt[0] - (0.045 + i * 0.035) * S, L.headH * 0.46 + knotPt[1] - (0.065 + i * 0.025) * S, knotPt[2] - (0.055 + i * 0.02) * S],
                [knotPt[0] - (0.075 + i * 0.045) * S, L.headH * 0.46 + knotPt[1] - (0.14 + i * 0.03) * S, knotPt[2] - (0.09 + i * 0.025) * S]
            ], [0.018 * S, 0.022 * S, 0.010 * S], 10, 8, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, -1] });
            trunk.headPivot.add(makeMesh(`bandana_tail_${i + 1}`, tGeo, matCloth));
            tGeo.dispose();
        }
    } else {
        const crackPt = evalVinylHeadPoint(L.headH, 24, 34, 0.004 * S);
        const crackGeo = makeRoundedBox(0.014 * S, 0.062 * S, 0.012 * S, 0.004 * S, 2, 2.2);
        const crackMesh = makeMesh('skull_crack_scar', crackGeo, matUnder, false);
        crackMesh.position.set(crackPt[0], L.headH * 0.46 + crackPt[1], crackPt[2]);
        crackMesh.rotation.set(-0.35, 0.32, 0.42);
        trunk.headPivot.add(crackMesh);
        crackGeo.dispose();

        const studPt = evalVinylHeadPoint(L.headH, -86, -8, 0.010 * S);
        const studGeo = makeLatheProfile([[0, -0.008 * S], [0.016 * S, 0], [0, 0.008 * S]], 10);
        const studMesh = makeMesh('skull_temple_stud', studGeo, matMetal);
        studMesh.position.set(studPt[0], L.headH * 0.46 + studPt[1], studPt[2]);
        studMesh.rotation.z = Math.PI * 0.5;
        trunk.headPivot.add(studMesh);
        studGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matBone, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.052 * S, rJoint: 0.044 * S, rEnd: 0.038 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.08, yEndFrac: 0.58, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`sleeve_${side}`, sleeveGeo, matCloth));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.86, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matLeather));
        bracerGeo.dispose();

        const bPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.092 * S, 0.048 * S, 0.007 * S, 2, 2.4), 0.10);
        const bPlate = makeMesh(`bracer_plate_${side}`, bPlateGeo, matMetal);
        bPlate.position.set(sgn * 0.046 * S, -L.lowerArmLen * 0.48, 0);
        arm.lowerAttachFrame.add(bPlate);
        bPlateGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matBone, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.034 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.118 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.128 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.128 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matLeather);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeRoundedBox(pW * 0.72, 0.016 * S, 0.095 * S, 0.006 * S, 2, 2.4);
            const pTrim = makeMesh(`pauldron_trim_${side}`, pTrimGeo, matMetal);
            pTrim.position.set(sgn * (pW * 0.42), 0.032 * S, 0);
            pTrim.rotation.z = -sgn * 0.42;
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                const pLayerGeo = makeCurvedPatch(pW * 0.88, 0.105 * S, 0.018 * S, 2.6 / Math.max(0.05, pW), 1.3 / Math.max(0.05, 0.105 * S), { oval: 0.75 });
                const pLayer = makeMesh(`pauldron_tier3_${side}`, pLayerGeo, matMetal);
                pLayer.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.52);
                pLayer.position.set(sgn * (pW * 0.56), -0.018 * S, 0);
                pPivot.add(pLayer);
                pLayerGeo.dispose();

                if (side === 'l') {
                    const spikeGeo = makeLatheProfile([[0, 0], [0.018 * S, 0.006 * S], [0.012 * S, 0.048 * S], [0, 0.088 * S]], 10);
                    const spike = makeMesh('pauldron_bone_spike_l', spikeGeo, matBone);
                    spike.position.set(pW * 0.40, 0.036 * S, 0);
                    spike.rotation.z = -0.52;
                    pPivot.add(spike);
                    spikeGeo.dispose();
                }
            }
        }
    }

    let rightLeg = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUnder, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.045 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const relaxedUpperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-48, 48], y: [-24, 24], z: side === 'l' ? [-14, 42] : [-42, 14] }
        };
        registerJoint(leg.upperBone, relaxedUpperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        if (side === 'r') rightLeg = leg;

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.062 * S, 0.034 * S, 0.013 * S, 2, 2.3), 0.10);
        const kneeGuard = makeMesh(`knee_bone_guard_${side}`, kneeGeo, matBone);
        kneeGuard.position.set(0, -0.018 * S, 0.048 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        if (side === 'r') {
            const thighStrapGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.36, yEndFrac: 0.62, clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.005 * S });
            leg.upperAttachFrame.add(makeMesh('thigh_holster_strap_r', thighStrapGeo, matLeather));
            thighStrapGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matUnder, hardware: matMetal }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    buildHumanoidScarf(torsoSpec, trunk, matCloth, {
        scale: S, side: 'l', cowlYFrac: 0.94, tailLen: 0.42 * S, tailFlareZ: -0.08 * S, tasselMat: matMetal
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [-L.torsoW * 0.24, trunk.toUpperTorsoY(L.torsoH * 0.72), -L.torsoD * 0.52], [0, Math.PI, 0.28], {
        accepts: ['ammo_quiver']
    });
    if (rightLeg) {
        addSocket('thigh_holster_r', rightLeg.upperBone, [-0.072 * S, -L.upperLegLen * 0.48, 0.012 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee']
        });
    }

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