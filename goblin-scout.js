// Asset: goblin_scout | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Pivot: bottom-center

export const meta = {
    id: 'goblin_scout',
    name: 'Goblin Scout',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'goblin', 'scout', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_raider', options: ['moss_raider', 'bog_stalker', 'ember_skirmisher'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.98, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'goggles_mohawk', options: ['goggles_mohawk', 'ranger_hood', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moss Raider', values: { colorway: 'moss_raider', accentColor: '', buildWidth: 0.98, pauldronsTier: 2, headgearStyle: 'goggles_mohawk', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Nimble Sneak', values: { colorway: 'moss_raider', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ironclad Bruiser', values: { colorway: 'ember_skirmisher', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'ranger_hood', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bog Nightstalker', values: { colorway: 'bog_stalker', accentColor: '#00E5FF', buildWidth: 0.94, pauldronsTier: 2, headgearStyle: 'ranger_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Canyon Tracker', values: { colorway: 'ember_skirmisher', accentColor: '#FF9E2C', buildWidth: 1.06, pauldronsTier: 1, headgearStyle: 'goggles_mohawk', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['goblin_jagged_dagger', 'goblin_wooden_buckler', 'goblin_camp_totem', 'goblin_watch_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, makeHoodShell, evalVinylHeadPoint, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_raider', 'bog_stalker', 'ember_skirmisher'], 'moss_raider');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 0.98);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['goggles_mohawk', 'ranger_hood', 'none'], 'goggles_mohawk');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        moss_raider: {
            skin: '#6F9E4C', earInner: '#567A3C', nose: '#5D8A3E', lip: '#496E32',
            tunic: '#4F5D3A', scarf: '#C93B4B', leather: '#5A3A22', leatherDark: '#3E2717',
            metal: '#7D8792', brass: '#D4A24C', hair: '#2A2622', bone: '#EAE0C8',
            lens: '#FF9E2C', gem: '#FF9E2C'
        },
        bog_stalker: {
            skin: '#558462', earInner: '#3E654B', nose: '#477253', lip: '#375841',
            tunic: '#2F3C48', scarf: '#3B8C5A', leather: '#3B312B', leatherDark: '#26201D',
            metal: '#6A7685', brass: '#BFA054', hair: '#232830', bone: '#E2DCC8',
            lens: '#00E5FF', gem: '#00E5FF'
        },
        ember_skirmisher: {
            skin: '#7C9345', earInner: '#637534', nose: '#6B803A', lip: '#52632C',
            tunic: '#8F3E32', scarf: '#D97C2B', leather: '#4D2F1E', leatherDark: '#331E13',
            metal: '#525964', brass: '#E2AC48', hair: '#3B251E', bone: '#EFE5CE',
            lens: '#FF3B6B', gem: '#FF9E2C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.moss_raider;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.43 * S,
        torsoW: 0.33 * S * buildWidth,
        torsoD: 0.235 * S,
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.44 * S,
        shoulderLocalY: 0.36 * S,
        shoulderHalfW: 0.192 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.094 * S * buildWidth,
        upperLegLen: 0.315 * S,
        lowerLegLen: 0.315 * S,
        soleH: 0.044 * S,
        earLen: 0.21 * S,
        rEarBase: 0.046 * S,
        rEye: 0.068 * 0.42 * S,
        rVial: 0.022 * S,
        rLens: 0.046 * S,
        rHoop: 0.024 * S
    });

    const matSkin = makeMat('mat_goblin_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02, aoMode: 'warm' });
    const matEarInner = makeMat('mat_goblin_ear_inner', 'organic_skin', { color: pal.earInner, roughness: 0.50, metalness: 0.02 });
    const matNose = makeMat('mat_goblin_nose', 'organic_skin', { color: pal.nose, roughness: 0.42, metalness: 0.02 });
    const matLip = makeMat('mat_goblin_lip', 'organic_skin', { color: pal.lip, roughness: 0.48, metalness: 0.02 });
    const matBlush = makeMat('mat_goblin_blush', 'organic_skin', { color: '#D97B59', roughness: 0.46, metalness: 0.02 });
    const matTunic = makeMat('mat_goblin_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarf = makeMat('mat_goblin_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_goblin_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matLeatherDark = makeMat('mat_goblin_leather_dark', 'secondary_trim', { color: pal.leatherDark, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_goblin_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matBrass = makeMat('mat_goblin_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_goblin_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matBone = makeMat('mat_goblin_bone', 'stone_mineral', { color: pal.bone, roughness: 0.52, metalness: 0.02, microKind: 'horn_bone' });
    const matLens = makeMat('mat_goblin_lens', 'glass_clear', { color: gemHex, roughness: 0.12, metalness: 0.22, transparent: true, opacity: 0.72, depthWrite: false });
    const matGem = makeMat('mat_goblin_gem', 'emissive_core', {
        color: gemHex, roughness: 0.14, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalBadgeMat = makeCanvasDecal('mat_goblin_badge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#3B281B';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#EAE0C8';
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.18, cy - h * 0.16);
        ctx.lineTo(cx - w * 0.04, cy + h * 0.22);
        ctx.lineTo(cx - w * 0.02, cy - h * 0.08);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx + w * 0.18, cy - h * 0.16);
        ctx.lineTo(cx + w * 0.04, cy + h * 0.22);
        ctx.lineTo(cx + w * 0.02, cy - h * 0.08);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.14, w * 0.07, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_raider;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_goblin_skin) matByName.mat_goblin_skin.color.set(p.skin);
        if (matByName.mat_goblin_ear_inner) matByName.mat_goblin_ear_inner.color.set(p.earInner);
        if (matByName.mat_goblin_nose) matByName.mat_goblin_nose.color.set(p.nose);
        if (matByName.mat_goblin_lip) matByName.mat_goblin_lip.color.set(p.lip);
        if (matByName.mat_goblin_tunic) matByName.mat_goblin_tunic.color.set(p.tunic);
        if (matByName.mat_goblin_scarf) matByName.mat_goblin_scarf.color.set(p.scarf);
        if (matByName.mat_goblin_leather) matByName.mat_goblin_leather.color.set(p.leather);
        if (matByName.mat_goblin_leather_dark) matByName.mat_goblin_leather_dark.color.set(p.leatherDark);
        if (matByName.mat_goblin_metal) matByName.mat_goblin_metal.color.set(p.metal);
        if (matByName.mat_goblin_brass) matByName.mat_goblin_brass.color.set(p.brass);
        if (matByName.mat_goblin_hair) matByName.mat_goblin_hair.color.set(p.hair);
        if (matByName.mat_goblin_lens) matByName.mat_goblin_lens.color.set(g);
        if (matByName.mat_goblin_gem) {
            matByName.mat_goblin_gem.color.set(g);
            setDayEmissive(matByName.mat_goblin_gem, g, 0.25);
            setNightEmissive(matByName.mat_goblin_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.066 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.195 * S), 0.040 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeatherDark);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('goblin_torso', torsoSpec.makeTorsoGeo(), matLeatherDark));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.018 * S, L.torsoH * 0.94, {
        clearance: 0.013 * S, thickness: 0.015 * S, openFrontDeg: 24, lapelFlare: 0.010 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('goblin_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const vestGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.91, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.017 * S
    });
    const vestMesh = markNamedPart(makeMesh('goblin_leather_vest', vestGeo, matLeather));
    vestMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(vestMesh);
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('goblin_utility_belt', beltGeo, matLeatherDark)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.002 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.052 * S, 0.024 * S, 0.009 * S, 2, 2.5), 0.10);
    const buckleMesh = makeMesh('goblin_belt_buckle', buckleGeo, matBrass, false);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleCoreGeo = makeRoundedBox(0.028 * S, 0.024 * S, 0.014 * S, 0.006 * S, 2, 2.4);
    const buckleCore = makeMesh('goblin_buckle_gem', buckleCoreGeo, matGem, false);
    buckleCore.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleCore);
    buckleCoreGeo.dispose();

    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, -0.34, 0.004 * S);
    const badgeGeo = new THREE.CylinderGeometry(0.036 * S, 0.038 * S, 0.012 * S, 16);
    badgeGeo.rotateX(Math.PI * 0.5);
    const badgeMesh = makeMesh('goblin_chest_medallion', badgeGeo, matBrass, false);
    badgeMesh.position.set(badgePos[0], trunk.toUpperTorsoY(badgePos[1]), badgePos[2]);
    badgeMesh.rotation.y = -0.34;
    trunk.upperTorsoHost.add(badgeMesh);
    mountSurfaceDecal('goblin_chest_badge_decal', badgeMesh, decalBadgeMat, [0.062 * S, 0.062 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.72, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.25, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.038 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('goblin_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (const [idx, vAng] of [0.32, -0.06].entries()) {
        const vY = L.torsoH * (0.68 - idx * 0.16);
        const vPos = torsoSpec.evalOuterSurfaceAt(vY, vAng, 0.022 * S);
        const vialGeo = makeLatheProfile([
            [0, -0.026 * S], [L.rVial * 0.85, -0.026 * S], [L.rVial, -0.012 * S],
            [L.rVial * 0.92, 0.012 * S], [L.rVial * 0.45, 0.024 * S], [0, 0.024 * S]
        ], 12);
        const vialMesh = makeMesh(`bandolier_vial_${idx + 1}`, vialGeo, matGem, false);
        vialMesh.position.set(vPos[0], vPos[1], vPos[2]);
        vialMesh.rotation.set(0.12, vAng, -0.42);
        trunk.torsoPivot.add(vialMesh);
        vialGeo.dispose();

        const corkGeo = new THREE.CylinderGeometry(L.rVial * 0.42, L.rVial * 0.36, 0.014 * S, 8);
        const corkMesh = makeMesh(`bandolier_cork_${idx + 1}`, corkGeo, matBone, false);
        corkMesh.position.set(0, 0.028 * S, 0);
        vialMesh.add(corkMesh);
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.38, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.088 * S, 0.084 * S, 0.018 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('goblin_hip_pouch_l', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1] - 0.015 * S, pouchPos[2]);
    pouchMesh.rotation.z = 0.12;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.072 * S, 0.036 * S, 0.088 * S, 0.012 * S, 2, 2.4);
    const pouchFlap = makeMesh('goblin_hip_pouch_flap', pouchFlapGeo, matLeatherDark, false);
    pouchFlap.position.set(0.004 * S, 0.028 * S, 0);
    pouchMesh.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchClasp = makeMesh('goblin_hip_pouch_clasp', new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.012 * S, 8), matBrass, false);
    pouchClasp.rotation.z = Math.PI * 0.5;
    pouchClasp.position.set(0.036 * S, 0.008 * S, 0);
    pouchMesh.add(pouchClasp);

    const rollBackPos = torsoSpec.evalOuterSurfaceAt(0.10 * S, Math.PI, 0.036 * S);
    const bedrollGeo = makeLatheProfile([
        [0, -0.115 * S], [0.038 * S, -0.115 * S], [0.044 * S, -0.08 * S],
        [0.042 * S, 0.08 * S], [0.038 * S, 0.115 * S], [0, 0.115 * S]
    ], 14);
    bedrollGeo.rotateZ(Math.PI * 0.5);
    const bedrollMesh = markNamedPart(makeMesh('goblin_waist_bedroll', bedrollGeo, matTunic));
    bedrollMesh.position.set(0, rollBackPos[1], rollBackPos[2]);
    trunk.torsoPivot.add(bedrollMesh);
    bedrollGeo.dispose();

    for (const [idx, rx] of [-0.068 * S, 0.068 * S].entries()) {
        const ringGeo = new THREE.CylinderGeometry(0.047 * S, 0.047 * S, 0.016 * S, 12);
        ringGeo.rotateZ(Math.PI * 0.5);
        const strapRing = makeMesh(`bedroll_strap_${idx + 1}`, ringGeo, matLeatherDark, false);
        strapRing.position.set(rx, 0, 0);
        bedrollMesh.add(strapRing);
    }

    const canteenPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, -2.15, 0.024 * S);
    const canteenGeo = makeRoundedBox(0.056 * S, 0.072 * S, 0.042 * S, 0.018 * S, 2, 2.3);
    const canteenMesh = makeMesh('goblin_canteen', canteenGeo, matMetal);
    canteenMesh.position.set(canteenPos[0], canteenPos[1], canteenPos[2]);
    canteenMesh.rotation.y = -0.65;
    trunk.torsoPivot.add(canteenMesh);
    canteenGeo.dispose();

    const canteenCap = makeMesh('goblin_canteen_cap', new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.018 * S, 8), matBrass, false);
    canteenCap.position.set(0, 0.042 * S, 0);
    canteenMesh.add(canteenCap);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.055 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('goblin_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeObj = buildStylizedEye(`eye_${side}`, {
            radius: L.rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });

        const blushGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.014 * S, 0.008 * S, 2, 2.2);
        const blushMesh = makeMesh(`blush_${side}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, nose: matNose, lip: matLip, teeth: matBone
    }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 88, 2, -0.014 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [
            earAnchor[0], L.headH * 0.46 + earAnchor[1], earAnchor[2]
        ], {
            role: 'ear_emote', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-18, 18], z: [-22, 22] }
        });

        const earPts = [
            [0, 0, 0],
            [sgn * L.earLen * 0.36, 0.018 * S, -0.024 * S],
            [sgn * L.earLen * 0.74, 0.044 * S, -0.056 * S],
            [sgn * L.earLen, 0.068 * S, -0.088 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [L.rEarBase, L.rEarBase * 0.74, L.rEarBase * 0.42, 0.009 * S], 12, 10, {
            profile: 'blade_lock', aspect: 0.65, widthHint: [0, 1, 0]
        });
        const earMesh = markNamedPart(makeMesh(`goblin_ear_${side}`, earGeo, matSkin));
        earPivot.add(earMesh);
        earGeo.dispose();

        const earInnerPts = [
            [sgn * 0.014 * S, 0.002 * S, 0.010 * S],
            [sgn * L.earLen * 0.40, 0.018 * S, -0.014 * S],
            [sgn * L.earLen * 0.72, 0.040 * S, -0.046 * S]
        ];
        const earInnerGeo = makeTaperedTube(earInnerPts, [L.rEarBase * 0.48, L.rEarBase * 0.36, 0.008 * S], 8, 8, {
            profile: 'ribbon', aspect: 0.45, widthHint: [0, 1, 0]
        });
        earPivot.add(makeMesh(`goblin_ear_inner_${side}`, earInnerGeo, matEarInner, false));
        earInnerGeo.dispose();

        if (side === 'l') {
            const hoopGeo = new THREE.TorusGeometry(L.rHoop, 0.0055 * S, 8, 16);
            const hoopMesh = makeMesh('goblin_ear_ring_l', hoopGeo, matBrass, false);
            hoopMesh.position.set(L.earLen * 0.56, 0.012 * S, -0.036 * S);
            hoopMesh.rotation.set(0.25, 0.45, 0.15);
            earPivot.add(hoopMesh);
        }
    }

    if (headgearStyle === 'ranger_hood') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'ranger_pointed', expand: 0.018 * S, wallThick: 0.016 * S,
            faceOpenHalfWDeg: 60, browPeak: 0.026 * S, tailLength: 0.24 * S, tailDroop: 0.10 * S
        });
        const hoodMesh = markNamedPart(makeMesh('goblin_ranger_hood', hoodGeo, matTunic));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const pinPos = evalVinylHeadPoint(L.headH, 42, 34, 0.028 * S);
        const pinMesh = makeMesh('hood_brass_pin', new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.010 * S, 10), matBrass, false);
        pinMesh.position.set(pinPos[0], L.headH * 0.46 + pinPos[1], pinPos[2]);
        pinMesh.rotation.set(Math.PI * 0.42, 0, -0.48);
        trunk.headPivot.add(pinMesh);
    } else if (headgearStyle === 'goggles_mohawk') {
        const mohawk = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        mohawk.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(mohawk.group);

        const goggleStrapPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (360 * i) / 16;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.008 * S);
            goggleStrapPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const goggleStrapGeo = makeTaperedTube(goggleStrapPts, 0.012 * S, 24, 8, {
            profile: 'strap', aspect: 0.42, closed: true, widthHint: [0, 1, 0]
        });
        trunk.headPivot.add(markNamedPart(makeMesh('scout_goggle_strap', goggleStrapGeo, matLeatherDark)));
        goggleStrapGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const gPos = evalVinylHeadPoint(L.headH, sgn * 22, 26, 0.014 * S);
            const bezelGeo = new THREE.CylinderGeometry(L.rLens, L.rLens * 1.06, 0.032 * S, 16);
            bezelGeo.rotateX(Math.PI * 0.5);
            const bezelMesh = markNamedPart(makeMesh(`scout_goggle_bezel_${side}`, bezelGeo, matBrass));
            bezelMesh.position.set(gPos[0], L.headH * 0.46 + gPos[1], gPos[2]);
            bezelMesh.rotation.set(-0.34, sgn * 0.36, 0);
            trunk.headPivot.add(bezelMesh);

            const lensGeo = new THREE.CylinderGeometry(L.rLens * 0.78, L.rLens * 0.78, 0.014 * S, 14);
            lensGeo.rotateX(Math.PI * 0.5);
            const lensMesh = makeMesh(`scout_goggle_lens_${side}`, lensGeo, matLens, false);
            lensMesh.position.set(0, 0, 0.014 * S);
            bezelMesh.add(lensMesh);
        }

        const bridgePos = evalVinylHeadPoint(L.headH, 0, 26, 0.016 * S);
        const bridgeGeo = makeRoundedBox(0.048 * S, 0.018 * S, 0.018 * S, 0.005 * S, 2, 2.2);
        const bridgeMesh = makeMesh('scout_goggle_bridge', bridgeGeo, matLeather, false);
        bridgeMesh.position.set(bridgePos[0], L.headH * 0.46 + bridgePos[1], bridgePos[2]);
        bridgeMesh.rotation.x = -0.34;
        trunk.headPivot.add(bridgeMesh);
        bridgeGeo.dispose();
    } else {
        const spiky = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true });
        spiky.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(spiky.group);

        const bandPts = [];
        for (let i = 0; i <= 14; i++) {
            const az = -180 + (360 * i) / 14;
            const pt = evalVinylHeadPoint(L.headH, az, 22, 0.009 * S);
            bandPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.014 * S, 20, 8, {
            profile: 'strap', aspect: 0.45, closed: true, widthHint: [0, 1, 0]
        });
        trunk.headPivot.add(makeMesh('scout_headband', bandGeo, matScarf));
        bandGeo.dispose();
    }

    let legRRef = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.04, yEndFrac: 0.68, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.010 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_${side}`, sleeveGeo, matTunic));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        const bracerMesh = markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather));
        arm.lowerAttachFrame.add(bracerMesh);
        bracerGeo.dispose();

        for (const [rIdx, ry] of [-0.075 * S, -0.135 * S].entries()) {
            const rivet = makeMesh(`bracer_rivet_${side}_${rIdx + 1}`, new THREE.SphereGeometry(0.009 * S, 8, 6), matBrass, false);
            rivet.position.set(sgn * 0.048 * S, ry, 0.016 * S);
            arm.lowerAttachFrame.add(rivet);
        }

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
            const pW = 0.118 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.128 * S, 0.020 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.128 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, pauldronsTier === 3 ? matMetal : matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const studMesh = makeMesh(`pauldron_stud_${side}`, new THREE.CylinderGeometry(0.013 * S, 0.015 * S, 0.012 * S, 8), matBrass, false);
            studMesh.position.set(sgn * (pW * 0.42), 0.040 * S, 0);
            studMesh.rotation.z = -sgn * 0.42;
            pPivot.add(studMesh);

            if (pauldronsTier === 3) {
                const spikeGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.010 * S, 0.024 * S], [0, 0.054 * S]], 8);
                const spikeMesh = makeMesh(`pauldron_spike_${side}`, spikeGeo, matBone);
                spikeMesh.position.set(sgn * (pW * 0.56), 0.036 * S, 0);
                spikeMesh.rotation.z = -sgn * 0.62;
                pPivot.add(spikeMesh);
                spikeGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTunic, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const legLimits = pauldronsTier === 3 ? [-28, 28] : [-44, 44];
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: legLimits, y: [-24, 24], z: [-28, 28] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneePadGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.02, yEndFrac: 0.28, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.004 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`kneepad_${side}`, kneePadGeo, matLeatherDark));
        kneePadGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matLeatherDark, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S });

        if (side === 'r') {
            legRRef = leg;
            const sheathGeo = makeRoundedBox(0.034 * S, 0.145 * S, 0.048 * S, 0.010 * S, 2, 2.3, 0.72);
            const sheathMesh = markNamedPart(makeMesh('goblin_thigh_sheath_r', sheathGeo, matLeatherDark));
            sheathMesh.position.set(-0.072 * S, -0.14 * S, 0.010 * S);
            sheathMesh.rotation.z = 0.08;
            leg.upperAttachFrame.add(sheathMesh);
            sheathGeo.dispose();

            const sheathBand = makeMesh('goblin_thigh_strap_r', makeConformedLimbCuff(leg, {
                segment: 'upper', yStartFrac: 0.34, yEndFrac: 0.48, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
            }), matLeather);
            leg.upperAttachFrame.add(sheathBand);
        }
    }

    buildHumanoidScarf(torsoSpec, trunk, matScarf, { scale: S, side: 'l', tasselMat: matBrass });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.68), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [0.06 * S, trunk.toUpperTorsoY(L.torsoH * 0.72), -L.torsoD * 0.54], [0, Math.PI, 0.28], {
        accepts: ['ammo_quiver']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.07 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    if (legRRef) {
        addSocket('thigh_holster_r', legRRef.upperAttachFrame, [-0.078 * S, -0.12 * S, 0.012 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee']
        });
    }

    addAutoCollider(animGroup, { name: 'col_goblin_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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