// Asset: banshee | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Spectral Banshee — Vinyl Chibi Humanoid with Hybrid Skinned Shroud, Tattered Gown & Headgear Variants

export const meta = {
    id: 'banshee',
    name: 'Spectral Banshee',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'banshee', 'undead', 'spirit', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moonlit_wraith', options: ['moonlit_wraith', 'weeping_bride', 'abyssal_lament'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.94, min: 0.88, max: 1.12, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'mourning_tiara', options: ['mourning_tiara', 'shroud_hood', 'broken_halo'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Moonlit Wraith',
            values: { colorway: 'moonlit_wraith', accentColor: '', buildWidth: 0.94, pauldronsTier: 2, headgearStyle: 'mourning_tiara', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Lesser Shade',
            values: { colorway: 'moonlit_wraith', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'mourning_tiara', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Dread Matriarch',
            values: { colorway: 'abyssal_lament', accentColor: '', buildWidth: 1.12, pauldronsTier: 3, headgearStyle: 'broken_halo', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Midnight Lament',
            values: { colorway: 'abyssal_lament', accentColor: '#00E5FF', buildWidth: 0.94, pauldronsTier: 2, headgearStyle: 'broken_halo', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Weeping Bride',
            values: { colorway: 'weeping_bride', accentColor: '#FF3B6B', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'shroud_hood', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cursed_soul_lantern', 'spectral_reaper_scythe', 'haunted_crypt_gate', 'wraith_cloak_wings'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeDiamondBlade, makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead,
        evalVinylHeadPoint, makeHoodShell, mountPivotAtLocal, makeBonePivot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, bindAutoSkinByAxis,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moonlit_wraith', 'weeping_bride', 'abyssal_lament'], 'moonlit_wraith');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.12, 0.94);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['mourning_tiara', 'shroud_hood', 'broken_halo'], 'mourning_tiara');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        moonlit_wraith: {
            gown: '#2B3E52', shroud: '#4B6378', trim: '#222A38', metal: '#B8C4D0',
            skin: '#DCE6F2', hair: '#263044', core: '#00E5FF', tear: '#7CEEFF'
        },
        weeping_bride: {
            gown: '#463554', shroud: '#6E5A7E', trim: '#2E2238', metal: '#D4A24C',
            skin: '#EBE8F0', hair: '#262A34', core: '#FF3B6B', tear: '#FF94B2'
        },
        abyssal_lament: {
            gown: '#1F3A3D', shroud: '#36595C', trim: '#18292B', metal: '#8E9AA6',
            skin: '#CBE2DC', hair: '#1E2E34', core: '#2EE6A6', tear: '#8BF7D0'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.moonlit_wraith;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.218 * S,
        headRz: 0.202 * S,
        torsoH: 0.44 * S,
        torsoW: 0.33 * S * buildWidth,
        torsoD: 0.23 * S,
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
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_banshee_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.03 });
    const matGown = makeMat('mat_banshee_gown', 'cloth_accent', { color: pal.gown, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matShroud = makeMat('mat_banshee_shroud', 'primary_surface', { color: pal.shroud, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matTrim = makeMat('mat_banshee_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_banshee_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_banshee_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matCore = makeMat('mat_banshee_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matTear = makeMat('mat_banshee_tear', 'glass_clear', {
        color: pal.tear, roughness: 0.10, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_banshee_sigil_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.42;
        ctx.fillStyle = '#18202C';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.56, Math.PI * 0.2, Math.PI * 1.8);
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.34);
        ctx.lineTo(cx + rad * 0.18, cy);
        ctx.lineTo(cx, cy + rad * 0.34);
        ctx.lineTo(cx - rad * 0.18, cy);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.20,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moonlit_wraith;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_banshee_skin) matByName.mat_banshee_skin.color.set(p.skin);
        if (matByName.mat_banshee_gown) matByName.mat_banshee_gown.color.set(p.gown);
        if (matByName.mat_banshee_shroud) matByName.mat_banshee_shroud.color.set(p.shroud);
        if (matByName.mat_banshee_trim) matByName.mat_banshee_trim.color.set(p.trim);
        if (matByName.mat_banshee_metal) matByName.mat_banshee_metal.color.set(p.metal);
        if (matByName.mat_banshee_hair) matByName.mat_banshee_hair.color.set(p.hair);
        if (matByName.mat_banshee_core) {
            matByName.mat_banshee_core.color.set(c);
            setDayEmissive(matByName.mat_banshee_core, c, 0.35);
            setNightEmissive(matByName.mat_banshee_core, c, 1.45);
        }
        if (matByName.mat_banshee_tear) {
            matByName.mat_banshee_tear.color.set(p.tear);
            setDayEmissive(matByName.mat_banshee_tear, c, 0.18);
            setNightEmissive(matByName.mat_banshee_tear, c, 0.85);
        }
        if (matByName.mat_banshee_sigil_decal) {
            setDayEmissive(matByName.mat_banshee_sigil_decal, c, 0.20);
            setNightEmissive(matByName.mat_banshee_sigil_decal, c, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5,
        waistTuck: 0.78, hipFlare: 1.08
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.064 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.195 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTrim);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('banshee_torso', torsoSpec.makeTorsoGeo(), matTrim));
    trunk.torsoPivot.add(torsoMesh);

    const bodiceGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.015 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('banshee_gown_bodice', bodiceGeo, matGown)));
    bodiceGeo.dispose();

    const corsetGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.34, L.torsoH * 0.82, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.014 * S
    });
    const corsetMesh = markNamedPart(makeMesh('banshee_corset_plate', corsetGeo, matTrim));
    corsetMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(corsetMesh);
    corsetGeo.dispose();

    const sashGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.015 * S
    });
    trunk.torsoPivot.add(makeMesh('banshee_waist_sash', sashGeo, matShroud));
    sashGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.078 * S, 0.014 * S], [0.096 * S, 0.048 * S],
        [0.088 * S, 0.062 * S], [0.064 * S, 0.052 * S], [0, 0.052 * S]
    ], 18);
    const collarMesh = markNamedPart(makeMesh('mourning_collar', collarGeo, matMetal));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.025 * S), -0.008 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const locketPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.006 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        locketPos[0], trunk.toUpperTorsoY(locketPos[1]), locketPos[2]
    ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { bobAmpMeters: 0.004 * S, bobHz: 1.2 }
    });
    const rMedallion = 0.036 * S;
    const medallionGeo = makeLatheProfile([
        [0, -0.008 * S], [rMedallion, -0.008 * S], [rMedallion * 1.08, 0],
        [rMedallion * 0.96, 0.010 * S], [0, 0.010 * S]
    ], 18);
    const medallionMesh = markNamedPart(makeMesh('soul_locket_bezel', medallionGeo, matMetal));
    medallionMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(medallionMesh);
    medallionGeo.dispose();

    const coreGemGeo = makeDiamondBlade(0.044 * S, 0.014 * S, 0.022 * S, 0.016 * S, 0.5);
    const coreGem = makeMesh('soul_locket_core', coreGemGeo, matCore, false);
    coreGem.position.set(0, -0.022 * S, 0.012 * S);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const sigilDiscPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.44, 0, 0.004 * S);
    const rSigil = 0.034 * S;
    const sigilDiscGeo = makeRoundedBox(rSigil * 2.0, rSigil * 2.0, 0.012 * S, 0.005 * S, 2, 2.8);
    const sigilDisc = makeMesh('chest_medallion_disc', sigilDiscGeo, matMetal);
    sigilDisc.position.set(sigilDiscPos[0], trunk.toUpperTorsoY(sigilDiscPos[1]), sigilDiscPos[2]);
    trunk.upperTorsoHost.add(sigilDisc);
    sigilDiscGeo.dispose();
    mountSurfaceDecal('chest_medallion_decal', sigilDisc, matSigilDecal, [rSigil * 1.72, rSigil * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, -0.82, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, 1.38, 0.004 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.024 * S, strapThick: 0.008 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('bandolier_chain_strap', bandolierGeo, matMetal)));
    bandolierGeo.dispose();

    const bellAnchor = torsoSpec.evalOuterSurfaceAt(0.09 * S, 1.48, 0.014 * S);
    const rBell = 0.028 * S;
    const bellGeo = makeLatheProfile([
        [0, 0], [rBell * 1.05, 0], [rBell * 0.92, 0.018 * S], [rBell * 0.65, 0.048 * S],
        [rBell * 0.36, 0.068 * S], [0, 0.072 * S]
    ], 14);
    const spiritBell = markNamedPart(makeMesh('spirit_bell_body', bellGeo, matMetal));
    spiritBell.position.set(bellAnchor[0], bellAnchor[1] - 0.058 * S, bellAnchor[2]);
    spiritBell.rotation.z = 0.14;
    trunk.torsoPivot.add(spiritBell);
    bellGeo.dispose();

    const bellClapper = makeMesh('spirit_bell_clapper', new THREE.SphereGeometry(0.011 * S, 10, 8), matCore, false);
    bellClapper.position.set(bellAnchor[0] + 0.006 * S, bellAnchor[1] - 0.060 * S, bellAnchor[2]);
    trunk.torsoPivot.add(bellClapper);

    const sashTailAnchor = torsoSpec.evalOuterSurfaceAt(0.07 * S, -1.25, 0.006 * S);
    const sashTailGeo = makeTaperedTube([
        [sashTailAnchor[0], sashTailAnchor[1], sashTailAnchor[2]],
        [sashTailAnchor[0] - 0.045 * S, sashTailAnchor[1] - 0.14 * S, sashTailAnchor[2] - 0.03 * S],
        [sashTailAnchor[0] - 0.075 * S, sashTailAnchor[1] - 0.30 * S, sashTailAnchor[2] - 0.07 * S],
        [sashTailAnchor[0] - 0.095 * S, sashTailAnchor[1] - 0.44 * S, sashTailAnchor[2] - 0.10 * S]
    ], [0.026 * S, 0.022 * S, 0.016 * S, 0.006 * S], 12, 8, { profile: 'ribbon', aspect: 0.25, normalHint: [0, 0, 1] });
    trunk.torsoPivot.add(makeMesh('waist_sash_tail', sashTailGeo, matShroud));
    sashTailGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.060 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('banshee_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: coreHex, highlightStyle: 'star', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const tearPt = evalVinylHeadPoint(L.headH, sgn * 22, -16, 0.002 * S);
        const tearGeo = makeDiamondBlade(0.028 * S, 0.006 * S, 0.009 * S, 0.006 * S, 0.35);
        const tearMesh = makeMesh(`spectral_tear_${tag}`, tearGeo, matTear, false);
        tearMesh.position.set(tearPt[0], L.headH * 0.46 + tearPt[1] - 0.014 * S, tearPt[2]);
        tearMesh.rotation.y = sgn * 0.32;
        trunk.headPivot.add(tearMesh);
        tearGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: false, underHelmet: headgearStyle === 'shroud_hood', showCap: headgearStyle !== 'shroud_hood'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const p0 = evalVinylHeadPoint(L.headH, sgn * 128, 12, 0.010 * S);
        const p1 = evalVinylHeadPoint(L.headH, sgn * 142, -18, 0.036 * S);
        const p2 = [sgn * 0.145 * S, -0.18 * S, -0.175 * S];
        const p3 = [sgn * 0.185 * S, -0.34 * S, -0.225 * S];
        const tendrilGeo = makeTaperedTube([
            [p0[0], L.headH * 0.46 + p0[1], p0[2]],
            [p1[0], L.headH * 0.46 + p1[1], p1[2]],
            [p2[0], L.headH * 0.46 + p2[1], p2[2]],
            [p3[0], L.headH * 0.46 + p3[1], p3[2]]
        ], [0.034 * S, 0.028 * S, 0.018 * S, 0.005 * S], 12, 8, { profile: 'blade_lock', widthHint: [1, 0, 0] });
        trunk.headPivot.add(makeMesh(`hair_tendril_${tag}`, tendrilGeo, matHair));
        tendrilGeo.dispose();
    }

    if (headgearStyle === 'mourning_tiara') {
        const tiaraPts = [];
        for (let i = 0; i <= 8; i++) {
            const az = -68 + (i / 8) * 136;
            const el = 52 + Math.cos((az / 68) * Math.PI * 0.5) * 10;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.016 * S);
            tiaraPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const tiaraBandGeo = makeTaperedTube(tiaraPts, 0.011 * S, 16, 8, { profile: 'd_trim' });
        const tiaraBand = markNamedPart(makeMesh('mourning_tiara_band', tiaraBandGeo, matMetal));
        tiaraBand.rotation.z = 0.07;
        trunk.headPivot.add(tiaraBand);
        tiaraBandGeo.dispose();

        const spireSpecs = [
            { az: 0, el: 62, h: 0.115 * S, w: 0.024 * S, rz: 0.07 },
            { az: 34, el: 58, h: 0.082 * S, w: 0.018 * S, rz: 0.24 },
            { az: -34, el: 58, h: 0.082 * S, w: 0.018 * S, rz: -0.14 }
        ];
        for (const [idx, sp] of spireSpecs.entries()) {
            const basePt = evalVinylHeadPoint(L.headH, sp.az, sp.el, 0.015 * S);
            const spireGeo = makeDiamondBlade(sp.h, sp.w * 0.7, sp.w, 0.012 * S, 0.25);
            const spire = makeMesh(`tiara_spire_${idx}`, spireGeo, matMetal);
            spire.position.set(basePt[0], L.headH * 0.46 + basePt[1] - 0.008 * S, basePt[2]);
            spire.rotation.set(-0.22, (sp.az * Math.PI) / 180, sp.rz);
            trunk.headPivot.add(spire);
            spireGeo.dispose();
        }
        const crownGemPt = evalVinylHeadPoint(L.headH, 0, 60, 0.024 * S);
        const crownGem = makeMesh('tiara_soul_gem', new THREE.OctahedronGeometry(0.018 * S, 0), matCore, false);
        crownGem.position.set(crownGemPt[0], L.headH * 0.46 + crownGemPt[1] + 0.015 * S, crownGemPt[2] + 0.006 * S);
        trunk.headPivot.add(crownGem);
    } else if (headgearStyle === 'shroud_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 56, tailLength: 0.22 * S, shoulderFlare: 0.04 * S
        });
        const hoodMesh = markNamedPart(makeMesh('banshee_shroud_hood', hoodGeo, matShroud));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browClaspPt = evalVinylHeadPoint(L.headH, 0, 56, 0.042 * S);
        const browClasp = makeMesh('hood_brow_clasp', makeRoundedBox(0.036 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.4), matMetal);
        browClasp.position.set(browClaspPt[0], L.headH * 0.46 + browClaspPt[1], browClaspPt[2]);
        trunk.headPivot.add(browClasp);
    } else {
        const napePt = evalVinylHeadPoint(L.headH, 180, 32, 0.010 * S);
        const haloOriginY = L.headH * 0.46 + napePt[1] + 0.13 * S;
        const haloOriginZ = napePt[2] - 0.065 * S;
        const cradleGeo = makeTaperedTube([
            [0, L.headH * 0.46 + napePt[1] - 0.02 * S, napePt[2] + 0.012 * S],
            [0, haloOriginY - 0.05 * S, haloOriginZ + 0.01 * S],
            [0, haloOriginY, haloOriginZ]
        ], [0.014 * S, 0.011 * S, 0.010 * S], 10, 8);
        trunk.headPivot.add(makeMesh('halo_back_cradle', cradleGeo, matMetal));
        cradleGeo.dispose();

        const haloPivot = mountPivotAtLocal('halo_pivot', trunk.headPivot, [0, haloOriginY, haloOriginZ], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 6, spinAxis: 'z' }
        });
        const rHalo = 0.21 * S;
        for (const [idx, seg] of [[-130, -18], [24, 142]].entries()) {
            const arcPts = [];
            for (let i = 0; i <= 10; i++) {
                const a = ((seg[0] + (i / 10) * (seg[1] - seg[0])) * Math.PI) / 180;
                arcPts.push([Math.sin(a) * rHalo, Math.cos(a) * rHalo, 0]);
            }
            const arcGeo = makeTaperedTube(arcPts, [0.007 * S, 0.013 * S, 0.013 * S, 0.006 * S], 14, 8, { profile: 'd_trim' });
            haloPivot.add(markNamedPart(makeMesh(`broken_halo_arc_${idx}`, arcGeo, matMetal)));
            arcGeo.dispose();
        }
        for (const [idx, angDeg] of [-78, 0, 84].entries()) {
            const a = (angDeg * Math.PI) / 180;
            const runeShard = makeMesh(`halo_rune_shard_${idx}`, new THREE.OctahedronGeometry(0.019 * S, 0), matCore, false);
            runeShard.position.set(Math.sin(a) * (rHalo + 0.012 * S), Math.cos(a) * (rHalo + 0.012 * S), 0);
            runeShard.userData.allowFloat = true;
            haloPivot.add(runeShard);
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matGown, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.054 * S, rJoint: 0.044 * S, rEnd: 0.038 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.032 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matShroud)));
        cuffGeo.dispose();

        const shackleGeo = new THREE.TorusGeometry(0.048 * S, 0.009 * S, 8, 16);
        const shackle = makeMesh(`wrist_shackle_${side}`, shackleGeo, matMetal);
        shackle.rotation.x = Math.PI * 0.5;
        shackle.position.set(0, -L.lowerArmLen * 0.84, 0);
        arm.lowerAttachFrame.add(shackle);
        shackleGeo.dispose();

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
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.115 * S * (0.88 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(
                pW, 0.135 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }
            ), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = makeDiamondBlade(0.11 * S, 0.024 * S, 0.032 * S, 0.012 * S, 0.3);
                const finMesh = makeMesh(`pauldron_fin_${side}`, finGeo, matMetal);
                finMesh.position.set(sgn * (pW * 0.58), 0.032 * S, -0.012 * S);
                finMesh.rotation.set(-0.24, 0, -sgn * 0.52);
                pPivot.add(finMesh);
                finGeo.dispose();

                const pendant = makeMesh(`pauldron_gem_${side}`, new THREE.OctahedronGeometry(0.016 * S, 0), matCore, false);
                pendant.position.set(sgn * (pW * 0.50), 0.024 * S, 0.026 * S);
                pPivot.add(pendant);
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTrim, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matTrim, sole: matHair, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    const skirtPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.048 * S, -(hipSlice.rz + 0.016 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 32], z: [-18, 18] }
    });
    const backSkirtGeo = makeSubdividedSheet(0.32 * S * buildWidth, 0.56 * S, 0.012 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.32,
        curveZ: -0.065 * S, wrapCurvX: 1.15, pleatAmp: 0.014 * S, pleatCount: 4, centered: false
    });
    const backSkirtRig = bindAutoSkinByAxis('robe_hem_back', backSkirtGeo, matGown, {
        boneCount: 3, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: skirtPivot, shadow: true
    });
    if (backSkirtRig.mesh) backSkirtRig.mesh.receiveShadow = false;
    backSkirtGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sideSkirtGeo = makeSubdividedSheet(0.14 * S, 0.48 * S, 0.010 * S, {
            segX: 4, segY: 6, topWidthRatio: 0.75, bottomWidthRatio: 1.15,
            curveZ: -0.04 * S, wrapCurvX: 0.65, pleatAmp: 0.008 * S, pleatCount: 2, centered: false
        });
        const sideSkirt = makeMesh(`robe_tatter_${side}`, sideSkirtGeo, matShroud);
        sideSkirt.position.set(sgn * (hipSlice.rx + 0.014 * S), 0.045 * S, -0.01 * S);
        sideSkirt.rotation.set(0, sgn * Math.PI * 0.46, sgn * 0.12);
        sideSkirt.receiveShadow = false;
        trunk.hipsPivot.add(sideSkirt);
        sideSkirtGeo.dispose();
    }

    const capeRes = buildHumanoidCape(torsoSpec, trunk, matShroud, {
        scale: S, style: 'full_cape', length: 0.72 * S, topWidth: 0.34 * S * buildWidth,
        bottomWidthRatio: 1.48, flareZ: -0.11 * S, pleatAmp: 0.016 * S, pleatCount: 5,
        claspMat: matMetal, shoulderStrap: true
    });
    if (capeRes && capeRes.mesh) capeRes.mesh.receiveShadow = false;

    const backBroochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, Math.PI, 0.010 * S);
    const backBroochGeo = makeDiamondBlade(0.088 * S, 0.026 * S, 0.036 * S, 0.014 * S, 0.5);
    const backBrooch = markNamedPart(makeMesh('back_spine_brooch', backBroochGeo, matMetal));
    backBrooch.position.set(backBroochPos[0], trunk.toUpperTorsoY(backBroochPos[1]) - 0.044 * S, backBroochPos[2] - 0.006 * S);
    trunk.upperTorsoHost.add(backBrooch);
    backBroochGeo.dispose();

    const backBroochGem = makeMesh('back_brooch_gem', new THREE.OctahedronGeometry(0.015 * S, 0), matCore, false);
    backBroochGem.position.set(backBroochPos[0], trunk.toUpperTorsoY(backBroochPos[1]), backBroochPos[2] - 0.016 * S);
    trunk.upperTorsoHost.add(backBroochGem);

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [hipSlice.rx + 0.028 * S, 0.03 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-(L.shoulderHalfW + 0.06 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.11 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_banshee_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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