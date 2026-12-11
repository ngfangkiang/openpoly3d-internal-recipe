// Asset: villager | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi medieval/cozy village townsfolk with interchangeable headgear (straw hat/hood/none),
// woven harvest backpack or herb satchel, soft-skinned waist apron & neckerchief, and hip firefly lantern.

export const meta = {
    id: 'villager',
    name: 'Village Townsfolk',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'npc_questgiver', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'villager', 'townsfolk', 'medieval', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_linen', options: ['meadow_linen', 'harvest_ochre', 'hearth_berry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        headgearStyle: { type: 'select', group: 'structure', default: 'straw_hat', options: ['straw_hat', 'cloth_hood', 'none'] },
        backGear: { type: 'select', group: 'structure', default: 'woven_basket', options: ['woven_basket', 'herb_satchel', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Meadow Villager', values: { colorway: 'meadow_linen', accentColor: '', buildWidth: 1.0, headgearStyle: 'straw_hat', backGear: 'woven_basket', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Town Youth', values: { colorway: 'meadow_linen', accentColor: '', buildWidth: 0.88, headgearStyle: 'none', backGear: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Harvest Elder', values: { colorway: 'harvest_ochre', accentColor: '', buildWidth: 1.18, headgearStyle: 'straw_hat', backGear: 'woven_basket', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Lantern Keeper', values: { colorway: 'hearth_berry', accentColor: '#FF9E2C', buildWidth: 1.0, headgearStyle: 'cloth_hood', backGear: 'herb_satchel', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Market Forager', values: { colorway: 'harvest_ochre', accentColor: '#3FB950', buildWidth: 0.94, headgearStyle: 'cloth_hood', backGear: 'woven_basket', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_market_stall', 'wooden_harvest_cart', 'village_well_fountain', 'cozy_cottage_house'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeSubdividedSheet, makeTaperedTube, makeVinylHead, makeHoodShell,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, bindAutoSkinByAxis, snapToSurface,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_linen', 'harvest_ochre', 'hearth_berry'], 'meadow_linen');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const headgearStyle = pick(options.headgearStyle, ['straw_hat', 'cloth_hood', 'none'], 'straw_hat');
    const backGear = pick(options.backGear, ['woven_basket', 'herb_satchel', 'none'], 'woven_basket');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, backGear, nightMode, scale: S });

    const PALETTES = {
        meadow_linen: {
            vest: '#4B8B5B', shirt: '#FFF6E5', apron: '#EDE0C8', leather: '#5A3A22',
            straw: '#E2C285', wood: '#9C6B3F', metal: '#D4A24C', skin: '#F4C6A8',
            hair: '#3B2820', scarf: '#C94B4B', glow: '#FF9E2C', eye: '#3B7A57'
        },
        harvest_ochre: {
            vest: '#C47D3B', shirt: '#FAF1DF', apron: '#E6D4B8', leather: '#4D301C',
            straw: '#E6C98A', wood: '#8A5B32', metal: '#E0AE4E', skin: '#F2C1A0',
            hair: '#4A3123', scarf: '#3B6E8C', glow: '#FFB74D', eye: '#7A5430'
        },
        hearth_berry: {
            vest: '#9E4456', shirt: '#F7EFE4', apron: '#DFD2C0', leather: '#462D22',
            straw: '#D9B97E', wood: '#7D512E', metal: '#D4A24C', skin: '#ECC0A4',
            hair: '#2B2F3A', scarf: '#D99B38', glow: '#FF9E2C', eye: '#4F5D8C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.meadow_linen;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.192 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_char_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.01 });
    const matShirt = makeMat('mat_char_shirt', 'primary_surface', { color: pal.shirt, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matVest = makeMat('mat_char_vest', 'cloth_accent', { color: pal.vest, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matApron = makeMat('mat_char_apron', 'cloth_accent', { color: pal.apron, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarf = makeMat('mat_char_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matStraw = makeMat('mat_char_straw', 'wood_natural', { color: pal.straw, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' });
    const matWood = makeMat('mat_char_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matMetal = makeMat('mat_char_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.32 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matFoliage = makeMat('mat_herb_leaf', 'cloth_accent', { color: '#56A846', roughness: 0.78, metalness: 0.02 });
    const matBread = makeMat('mat_harvest_bread', 'wood_natural', { color: '#D4944A', roughness: 0.76, metalness: 0.02 });
    const matLanternGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matGuildBadge = makeCanvasDecal('mat_villager_badge', (ctx, w, h) => {
        ctx.fillStyle = '#4A301C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.07;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E6C98A';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.46, w * 0.11, h * 0.22, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#56A846';
        ctx.beginPath();
        ctx.ellipse(w * 0.36, h * 0.58, w * 0.10, h * 0.05, -0.5, 0, Math.PI * 2);
        ctx.ellipse(w * 0.64, h * 0.58, w * 0.10, h * 0.05, 0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('GUILD', w * 0.5, h * 0.80, w * 0.68);
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_linen;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_char_vest) matByName.mat_char_vest.color.set(p.vest);
        if (matByName.mat_char_shirt) matByName.mat_char_shirt.color.set(p.shirt);
        if (matByName.mat_char_apron) matByName.mat_char_apron.color.set(p.apron);
        if (matByName.mat_char_scarf) matByName.mat_char_scarf.color.set(p.scarf);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_straw) matByName.mat_char_straw.color.set(p.straw);
        if (matByName.mat_char_wood) matByName.mat_char_wood.color.set(p.wood);
        if (matByName.mat_char_metal) matByName.mat_char_metal.color.set(p.metal);
        if (matByName.mat_char_hair) matByName.mat_char_hair.color.set(p.hair);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_lantern_core, g, 0.22);
            setNightEmissive(matByName.mat_lantern_core, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 26, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_vest', vestGeo, matVest)));
    vestGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const bY = (0.18 + i * 0.075) * S;
        const bPos = torsoSpec.evalOuterSurfaceAt(bY, 0.26, 0.004 * S);
        const btn = makeMesh(`vest_button_${i + 1}`, new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.008 * S, 8), matWood, false);
        btn.rotation.x = Math.PI * 0.5;
        btn.position.set(bPos[0], bPos[1], bPos[2]);
        trunk.torsoPivot.add(btn);
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.003 * S);
    const buckle = makeMesh('char_belt_buckle', makeRoundedBox(0.056 * S, 0.048 * S, 0.022 * S, 0.008 * S, 2, 2.5), matMetal, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);

    for (const sgn of [-1, 1]) {
        const kPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, sgn * 0.52, 0.002 * S);
        const keeper = makeMesh(`belt_keeper_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.054 * S, 0.020 * S, 0.005 * S, 2, 2.3), matMetal, false);
        keeper.position.set(kPos[0], kPos[1], kPos[2]);
        keeper.rotation.y = sgn * 0.52;
        trunk.torsoPivot.add(keeper);
    }

    const apronW = 0.18 * S * buildWidth;
    const apronH = 0.28 * S;
    const apronGeo = makeSubdividedSheet(apronW, apronH, 0.012 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.86, bottomWidthRatio: 1.16,
        curveZ: 0.026 * S, wrapCurvX: 1.15, pleatAmp: 0.005 * S, pleatCount: 3, centered: false
    });
    const apronRig = bindAutoSkinByAxis('villager_apron', apronGeo, matApron, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: trunk.hipsPivot
    });
    apronRig.group.position.set(0, 0.055 * S, pelvisD * 0.5 + 0.024 * S);
    apronGeo.dispose();
    if (apronRig.bones[0]) {
        registerJoint(apronRig.bones[0], { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 18], z: [-15, 15] } });
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.066 * S, 0], [0.088 * S, 0.012 * S], [0.078 * S, 0.036 * S], [0.060 * S, 0.038 * S], [0, 0.038 * S]
    ], 16, [1.06, 1.0, 1.0]);
    const collarMesh = makeMesh('shirt_collar', collarGeo, matShirt);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.025 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${side}`, {
            radius: rEye, irisColor: pal.eye, highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.45, scaleY: 0.72, scaleZ: 0.35, seed: sgn > 0 ? 11 : 17 });
        const blushMesh = makeMesh(`cheek_blush_${side}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'ahoge_classic', matHair, {
        hasAhoge: headgearStyle === 'none', underHelmet: headgearStyle !== 'none'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'straw_hat') {
        const hatGroup = markNamedPart(makeGroup('villager_straw_hat'));
        hatGroup.position.set(0, L.headH * 0.78, -0.012 * S);
        hatGroup.rotation.set(-0.08, 0.05, 0.085);
        trunk.headPivot.add(hatGroup);

        const hatGeo = makeLatheProfile([
            [0, -0.018 * S], [0.185 * S, -0.018 * S], [0.355 * S, -0.044 * S],
            [0.365 * S, -0.024 * S], [0.210 * S, 0.016 * S], [0.186 * S, 0.032 * S],
            [0.168 * S, 0.118 * S], [0.112 * S, 0.164 * S], [0, 0.174 * S]
        ], 24);
        hatGroup.add(makeMesh('straw_hat_body', hatGeo, matStraw));
        hatGeo.dispose();

        const ribbonGeo = makeLatheProfile([
            [0, 0.024 * S], [0.198 * S, 0.024 * S], [0.194 * S, 0.058 * S], [0, 0.058 * S]
        ], 24);
        hatGroup.add(makeMesh('straw_hat_ribbon', ribbonGeo, matScarf));
        ribbonGeo.dispose();

        for (let i = 0; i < 2; i++) {
            const sprigGeo = makeTaperedTube([
                [0.188 * S, 0.042 * S, 0.02 * S],
                [0.235 * S, 0.082 * S, (0.04 + i * 0.025) * S],
                [0.275 * S, 0.128 * S, (0.05 + i * 0.045) * S]
            ], [0.008 * S, 0.012 * S, 0.005 * S], 10, 6);
            hatGroup.add(makeMesh(`hat_wheat_sprig_${i + 1}`, sprigGeo, i === 0 ? matStraw : matFoliage, false));
            sprigGeo.dispose();
        }
    } else if (headgearStyle === 'cloth_hood') {
        const hoodGeo = makeHoodShell(L.headH, { style: 'nomad_drape', faceOpenHalfWDeg: 56 });
        const hoodMesh = markNamedPart(makeMesh('villager_cloth_hood', hoodGeo, matVest));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();
    } else {
        const clipGeo = makeRoundedBox(0.048 * S, 0.022 * S, 0.018 * S, 0.006 * S, 2, 2.4);
        const clipMesh = makeMesh('hair_wood_clip', clipGeo, matWood, false);
        clipMesh.position.set(0.145 * S, L.headH * 0.72, 0.135 * S);
        clipMesh.rotation.set(0.18, 0.62, -0.25);
        trunk.headPivot.add(clipMesh);
        clipGeo.dispose();
    }

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, -Math.PI * 0.44, 0.010 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.075 * S, Math.PI * 0.46, 0.014 * S);
    const crossStrapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.024 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('satchel_cross_strap', crossStrapGeo, matLeather)));
    crossStrapGeo.dispose();

    const pouchGroup = markNamedPart(makeGroup('hip_satchel_l'));
    pouchGroup.position.set(pelvisW * 0.5 + 0.036 * S, 0.015 * S, 0.018 * S);
    pouchGroup.rotation.z = -0.10;
    trunk.hipsPivot.add(pouchGroup);

    const pouchBodyGeo = makeRoundedBox(0.088 * S, 0.135 * S, 0.125 * S, 0.022 * S, 2, 2.4);
    const pouchBody = makeMesh('hip_pouch_body', pouchBodyGeo, matLeather);
    pouchGroup.add(pouchBody);
    pouchBodyGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.098 * S, 0.072 * S, 0.132 * S, 0.018 * S, 2, 2.4);
    const pouchFlap = makeMesh('hip_pouch_flap', pouchFlapGeo, matWood);
    pouchFlap.position.set(0.008 * S, 0.034 * S, 0);
    pouchGroup.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchClasp = makeMesh('hip_pouch_clasp', makeRoundedBox(0.018 * S, 0.028 * S, 0.024 * S, 0.005 * S, 2, 2.4), matMetal, false);
    pouchClasp.position.set(0.056 * S, -0.004 * S, 0);
    pouchGroup.add(pouchClasp);

    mountSurfaceDecal('guild_patch_decal', pouchFlap, matGuildBadge, [0.052 * S, 0.052 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: pouchGroup
    });

    const rLantern = 0.030 * S;
    const lanternGroup = markNamedPart(makeGroup('hip_firefly_lantern'));
    lanternGroup.position.set(-(pelvisW * 0.5 + 0.038 * S), 0.022 * S, 0.026 * S);
    lanternGroup.rotation.z = 0.14;
    trunk.hipsPivot.add(lanternGroup);

    const lanternRing = makeMesh('lantern_hook_ring', new THREE.TorusGeometry(0.015 * S, 0.004 * S, 6, 12), matMetal, false);
    lanternRing.position.set(0, 0.058 * S, 0);
    lanternGroup.add(lanternRing);

    const lanternCapGeo = makeLatheProfile([
        [0, 0], [rLantern * 1.18, 0], [rLantern * 0.92, 0.022 * S], [0, 0.030 * S]
    ], 12);
    const lanternCap = makeMesh('lantern_top_cap', lanternCapGeo, matMetal);
    lanternCap.position.set(0, 0.028 * S, 0);
    lanternGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([
        [0, -0.020 * S], [rLantern * 1.02, -0.020 * S], [rLantern * 1.12, 0], [0, 0]
    ], 12);
    const lanternBase = makeMesh('lantern_base_cap', lanternBaseGeo, matMetal);
    lanternBase.position.set(0, -0.032 * S, 0);
    lanternGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternGlassGeo = makeLatheProfile([
        [0, -0.030 * S], [rLantern * 0.92, -0.030 * S], [rLantern, 0], [rLantern * 0.92, 0.030 * S], [0, 0.030 * S]
    ], 14);
    lanternGroup.add(makeMesh('lantern_glass_globe', lanternGlassGeo, matLanternGlass, false));
    lanternGlassGeo.dispose();

    const lanternCore = makeMesh('lantern_firefly_core', makeSmoothBlob(rLantern * 0.48, { wSeg: 10, hSeg: 8, amp: 0.08, seed: 41 }), matLanternCore, false);
    lanternGroup.add(lanternCore);

    if (backGear === 'woven_basket') {
        const basketGroup = markNamedPart(makeGroup('harvest_woven_basket'));
        basketGroup.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.44), -(L.torsoD * 0.5 + 0.118 * S));
        basketGroup.rotation.x = 0.08;
        trunk.upperTorsoHost.add(basketGroup);

        const basketGeo = makeLatheProfile([
            [0, -0.14 * S], [0.092 * S, -0.14 * S], [0.108 * S, -0.11 * S],
            [0.132 * S, 0.04 * S], [0.146 * S, 0.14 * S], [0.128 * S, 0.14 * S],
            [0.115 * S, 0.08 * S], [0, 0.08 * S]
        ], 20, [1.16, 1.0, 0.84]);
        basketGroup.add(makeMesh('basket_body', basketGeo, matStraw));
        basketGeo.dispose();

        const rimGeo = makeLatheProfile([
            [0, 0.124 * S], [0.156 * S, 0.124 * S], [0.160 * S, 0.156 * S], [0.124 * S, 0.156 * S], [0, 0.156 * S]
        ], 20, [1.16, 1.0, 0.84]);
        basketGroup.add(makeMesh('basket_top_rim', rimGeo, matWood));
        rimGeo.dispose();

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const slat = makeMesh(`basket_frame_slat_${side}`, makeRoundedBox(0.024 * S, 0.25 * S, 0.018 * S, 0.005 * S, 2, 2.3), matWood);
            slat.position.set(sgn * 0.072 * S, 0, -0.108 * S);
            slat.rotation.z = sgn * 0.06;
            basketGroup.add(slat);

            const bStrap = makeMesh(`basket_shoulder_strap_${side}`, makeRoundedBox(0.028 * S, 0.042 * S, 0.095 * S, 0.008 * S, 2, 2.4), matLeather);
            bStrap.position.set(sgn * 0.085 * S, 0.095 * S, 0.085 * S);
            basketGroup.add(bStrap);
        }

        const rollMesh = makeMesh('basket_cloth_roll', makeRoundedBox(0.18 * S, 0.072 * S, 0.072 * S, 0.032 * S, 2, 2.5), matScarf);
        rollMesh.position.set(-0.02 * S, 0.162 * S, -0.025 * S);
        rollMesh.rotation.set(0.08, 0.16, -0.14);
        basketGroup.add(rollMesh);

        const loafMesh = makeMesh('basket_bread_loaf', makeRoundedBox(0.082 * S, 0.155 * S, 0.072 * S, 0.034 * S, 2, 2.6), matBread);
        loafMesh.position.set(0.065 * S, 0.158 * S, 0.015 * S);
        loafMesh.rotation.set(-0.18, 0.12, -0.24);
        basketGroup.add(loafMesh);

        for (let i = 0; i < 3; i++) {
            const leafGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.2, scaleY: 0.85, scaleZ: 0.9, seed: 60 + i * 7 });
            const leaf = makeMesh(`basket_herb_tuft_${i + 1}`, leafGeo, matFoliage);
            leaf.position.set((-0.055 + i * 0.032) * S, (0.165 + (i % 2) * 0.018) * S, (0.038 - i * 0.018) * S);
            leaf.rotation.set((rand() - 0.5) * 0.12, i * 0.8, (rand() - 0.5) * 0.12);
            basketGroup.add(leaf);
            leafGeo.dispose();
        }
    } else if (backGear === 'herb_satchel') {
        const packGroup = markNamedPart(makeGroup('villager_herb_pack'));
        packGroup.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.46), -(L.torsoD * 0.5 + 0.078 * S));
        trunk.upperTorsoHost.add(packGroup);

        const packBody = makeMesh('herb_pack_body', makeRoundedBox(0.22 * S, 0.24 * S, 0.115 * S, 0.032 * S, 2, 2.4), matLeather);
        packGroup.add(packBody);

        const packFlap = makeMesh('herb_pack_flap', makeRoundedBox(0.232 * S, 0.11 * S, 0.124 * S, 0.024 * S, 2, 2.4), matVest);
        packFlap.position.set(0, 0.068 * S, -0.008 * S);
        packGroup.add(packFlap);

        for (const sgn of [-1, 1]) {
            const buckleP = makeMesh(`pack_buckle_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.4), matMetal, false);
            buckleP.position.set(sgn * 0.062 * S, 0.012 * S, -0.068 * S);
            packGroup.add(buckleP);
        }

        const scrollRoll = makeMesh('pack_bedroll', makeRoundedBox(0.24 * S, 0.068 * S, 0.068 * S, 0.030 * S, 2, 2.5), matApron);
        scrollRoll.position.set(0, 0.145 * S, -0.008 * S);
        packGroup.add(scrollRoll);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matShirt, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleevePuffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.08, yEndFrac: 0.72, clearance: 0.015 * S, flareTop: 0.010 * S, flareBot: 0.014 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_puff_${side}`, sleevePuffGeo, matShirt));
        sleevePuffGeo.dispose();

        const cuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.56, yEndFrac: 0.90, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_cuff_${side}`, cuffGeo, matLeather));
        cuffGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const sockCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.44, clearance: 0.013 * S, flareTop: 0.009 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`boot_sock_${side}`, sockCuffGeo, matApron));
        sockCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matWood, sole: matHair, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S });
    }

    buildHumanoidScarf(torsoSpec, trunk, matScarf, {
        scale: S, side: 'l', hasFrontDrape: true, hasTail: backGear === 'none', tasselMat: matMetal
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.04 * S, 0.02 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_villager_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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