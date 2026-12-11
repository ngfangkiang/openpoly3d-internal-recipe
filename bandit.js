// Asset: bandit | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl Chibi Highway Bandit (11/15-joint hybrid skinned biped, face bandana, asymmetric bandolier, tiered pauldrons, 3 headgear variants)

export const meta = {
    id: 'bandit',
    name: 'Highway Bandit',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'bandit', 'rogue', 'ranger', 'outlaw', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_raider', options: ['crimson_raider', 'desert_brigand', 'shadow_cutthroat'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.18, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'bandana_hood', options: ['bandana_hood', 'bandana_only', 'outlaw_hat'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Raider', values: { colorway: 'crimson_raider', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'bandana_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Cutpurse', values: { colorway: 'crimson_raider', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'bandana_only', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Brigand Captain', values: { colorway: 'desert_brigand', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'outlaw_hat', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Shadow Cutthroat', values: { colorway: 'shadow_cutthroat', accentColor: '#FF3B6B', buildWidth: 1.00, pauldronsTier: 2, headgearStyle: 'bandana_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Highwayman', values: { colorway: 'desert_brigand', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'outlaw_hat', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['bandit_curved_dagger', 'outlaw_loot_sack', 'highway_camp_tent', 'wanted_bounty_board'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeFeatherGeo,
        bakeConvexEdgeHighlight, makeVinylHead, makeHoodShell, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle, evalVinylHeadPoint,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidScarf,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_raider', 'desert_brigand', 'shadow_cutthroat'], 'crimson_raider');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['bandana_hood', 'bandana_only', 'outlaw_hat'], 'bandana_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_raider: {
            tunic: '#6B645C', vest: '#5A3A22', bandana: '#C93B4B', darkLeather: '#382518',
            iron: '#4A525E', brass: '#D4A24C', skin: '#F2C1A0', hair: '#2E2420', wood: '#7D512D', gem: '#FF9E2C'
        },
        desert_brigand: {
            tunic: '#C9B390', vest: '#7C4D2B', bandana: '#C46828', darkLeather: '#4A2F1B',
            iron: '#5A554E', brass: '#E2B24E', skin: '#E6AE88', hair: '#3B2820', wood: '#8A5A32', gem: '#FF9E2C'
        },
        shadow_cutthroat: {
            tunic: '#393E4A', vest: '#2A2D36', bandana: '#4A386B', darkLeather: '#20222A',
            iron: '#626C7A', brass: '#B89B5E', skin: '#E8BCA0', hair: '#232732', wood: '#573B28', gem: '#FF3B6B'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_raider;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.345 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_bandit_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matTunic = makeMat('mat_bandit_tunic', 'primary_surface', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matVest = makeMat('mat_bandit_vest', 'secondary_trim', { color: pal.vest, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBandana = makeMat('mat_bandit_bandana', 'cloth_accent', { color: pal.bandana, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matDarkLeather = makeMat('mat_bandit_dark_leather', 'secondary_trim', { color: pal.darkLeather, roughness: 0.68, metalness: 0.05, microKind: 'leather' });
    const matIron = makeMat('mat_bandit_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_bandit_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_bandit_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matWood = makeMat('mat_bandit_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matGem = makeMat('mat_bandit_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matEmblemDecal = makeCanvasDecal('mat_bandit_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B1D14';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#E6EEF5';
        ctx.lineWidth = w * 0.055;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.28);
        ctx.lineTo(w * 0.74, h * 0.72);
        ctx.moveTo(w * 0.74, h * 0.28);
        ctx.lineTo(w * 0.26, h * 0.72);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.13, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_raider;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_bandit_tunic) matByName.mat_bandit_tunic.color.set(p.tunic);
        if (matByName.mat_bandit_vest) matByName.mat_bandit_vest.color.set(p.vest);
        if (matByName.mat_bandit_bandana) matByName.mat_bandit_bandana.color.set(p.bandana);
        if (matByName.mat_bandit_dark_leather) matByName.mat_bandit_dark_leather.color.set(p.darkLeather);
        if (matByName.mat_bandit_iron) matByName.mat_bandit_iron.color.set(p.iron);
        if (matByName.mat_bandit_brass) matByName.mat_bandit_brass.color.set(p.brass);
        if (matByName.mat_bandit_hair) matByName.mat_bandit_hair.color.set(p.hair);
        if (matByName.mat_bandit_gem) {
            matByName.mat_bandit_gem.color.set(g);
            setDayEmissive(matByName.mat_bandit_gem, g, 0.22);
            setNightEmissive(matByName.mat_bandit_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matDarkLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('bandit_torso', torsoSpec.makeTorsoGeo(), matTunic));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('bandit_vest', vestGeo, matVest)));
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('bandit_belt', beltGeo, matDarkLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.022 * S, 0.009 * S, 2, 2.5);
    const buckleFrame = makeMesh('bandit_belt_buckle', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.030 * S, 0.028 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    const buckleGem = makeMesh('bandit_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    for (const [idx, angDeg] of [-52, -24, 24, 52].entries()) {
        const sp = torsoSpec.evalOuterSurfaceAt(0.095 * S, (angDeg * Math.PI) / 180, 0.002 * S);
        const stud = makeMesh(`belt_stud_${idx}`, new THREE.SphereGeometry(0.010 * S, 8, 6), matBrass, false);
        stud.position.set(sp[0], sp[1], sp[2]);
        trunk.torsoPivot.add(stud);
    }

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.48, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.095 * S, -1.15, 0.010 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.024 * S, strapWidth: 0.044 * S, strapThick: 0.014 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('bandit_bandolier', bandolierGeo, matDarkLeather)));
    bandolierGeo.dispose();

    for (const [idx, frac] of [0.28, 0.50, 0.72].entries()) {
        const yP = L.torsoH * (0.26 + frac * 0.52);
        const angP = -0.62 + frac * 1.05;
        const pt = torsoSpec.evalOuterSurfaceAt(yP, angP, 0.020 * S);
        const hiltGeo = makeLatheProfile([
            [0, -0.026 * S], [0.011 * S, -0.022 * S], [0.014 * S, 0], [0.016 * S, 0.016 * S], [0.010 * S, 0.026 * S], [0, 0.028 * S]
        ], 10);
        const hilt = makeMesh(`bandolier_dart_${idx}`, hiltGeo, idx === 1 ? matGem : matWood);
        hilt.position.set(pt[0], pt[1], pt[2]);
        hilt.rotation.set(0.18, angP, 0.52);
        trunk.torsoPivot.add(hilt);
        hiltGeo.dispose();
    }

    const hipOuterL = torsoSpec.evalOuterSurfaceAt(0.06 * S, Math.PI * 0.52, 0.016 * S);
    const pouchGeo = makeLatheProfile([
        [0, -0.056 * S], [0.042 * S, -0.046 * S], [0.052 * S, -0.012 * S], [0.036 * S, 0.026 * S],
        [0.024 * S, 0.036 * S], [0.032 * S, 0.050 * S], [0, 0.052 * S]
    ], 14);
    const coinPouch = markNamedPart(makeMesh('bandit_coin_pouch_l', pouchGeo, matVest));
    coinPouch.position.set(hipOuterL[0] + 0.018 * S, 0.05 * S, hipOuterL[2] + 0.012 * S);
    coinPouch.rotation.set(0.08, 0, -0.18);
    trunk.hipsPivot.add(coinPouch);
    pouchGeo.dispose();

    const pouchCord = makeMesh('coin_pouch_cord', new THREE.TorusGeometry(0.026 * S, 0.005 * S, 6, 14), matBrass, false);
    pouchCord.rotation.x = Math.PI * 0.5;
    pouchCord.position.set(0, 0.036 * S, 0);
    coinPouch.add(pouchCord);

    const backRollY = 0.08 * S;
    const backRollZ = -(torsoSpec.evalOuterAtY(backRollY, 0.038 * S).rz);
    const rollGeo = makeLatheProfile([
        [0, -0.135 * S], [0.042 * S, -0.128 * S], [0.048 * S, -0.08 * S],
        [0.050 * S, 0], [0.048 * S, 0.08 * S], [0.042 * S, 0.128 * S], [0, 0.135 * S]
    ], 14);
    const lootRoll = markNamedPart(makeMesh('bandit_back_loot_roll', rollGeo, matBandana));
    lootRoll.rotation.z = Math.PI * 0.5;
    lootRoll.position.set(0, backRollY, backRollZ);
    trunk.torsoPivot.add(lootRoll);
    rollGeo.dispose();

    for (const [idx, sx] of [-0.072 * S, 0.072 * S].entries()) {
        const strap = makeMesh(`loot_roll_strap_${idx}`, new THREE.TorusGeometry(0.052 * S, 0.007 * S, 8, 16), matDarkLeather, false);
        strap.rotation.y = Math.PI * 0.5;
        strap.position.set(sx, backRollY, backRollZ);
        trunk.torsoPivot.add(strap);
    }

    const backPatchY = L.torsoH * 0.64;
    const backPatchZ = -(torsoSpec.evalOuterAtY(backPatchY, 0.006 * S).rz);
    const patchGeo = new THREE.CylinderGeometry(0.068 * S, 0.072 * S, 0.016 * S, 18);
    patchGeo.rotateX(Math.PI * 0.5);
    const backEmblemPatch = makeMesh('back_emblem_patch', patchGeo, matDarkLeather);
    backEmblemPatch.position.set(0, trunk.toUpperTorsoY(backPatchY), backPatchZ);
    trunk.upperTorsoHost.add(backEmblemPatch);
    patchGeo.dispose();
    mountSurfaceDecal('back_emblem_decal', backEmblemPatch, matEmblemDecal, [0.118 * S, 0.118 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('bandit_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, highlightStyle: 'single', showLash: false, showEyelid: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -2, normalOffset: -rEye * 0.22 });
        const browPt = evalVinylHeadPoint(L.headH, sgn * 22, 12, 0.009 * S);
        const browGeo = makeRoundedBox(0.052 * S, 0.013 * S, 0.012 * S, 0.004 * S, 2, 2.2);
        const brow = makeMesh(`brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matHair, false);
        brow.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        brow.rotation.set(0.06, sgn * 0.34, -sgn * 0.22);
        trunk.headPivot.add(brow);
        browGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'none'
    });

    const maskPts = [
        evalVinylHeadPoint(L.headH, -88, -24, 0.014 * S),
        evalVinylHeadPoint(L.headH, -48, -18, 0.018 * S),
        evalVinylHeadPoint(L.headH, 0, -14, 0.022 * S),
        evalVinylHeadPoint(L.headH, 48, -18, 0.018 * S),
        evalVinylHeadPoint(L.headH, 88, -24, 0.014 * S)
    ];
    const maskBandGeo = makeTaperedTube(maskPts, [0.026 * S, 0.044 * S, 0.056 * S, 0.044 * S, 0.026 * S], 18, 10, {
        profile: 'strap', aspect: 0.32, normalHint: [0, 0, 1]
    });
    const faceMask = markNamedPart(makeMesh('bandit_face_mask', maskBandGeo, matBandana));
    faceMask.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(faceMask);
    maskBandGeo.dispose();

    const maskVDropPt = evalVinylHeadPoint(L.headH, 0, -34, 0.020 * S);
    const maskBibGeo = makeCurvedPatch(0.16 * S, 0.115 * S, 0.016 * S, 3.6 / Math.max(0.05, 0.16 * S), 1.6 / Math.max(0.05, 0.115 * S), { oval: 0.78 });
    const maskBib = makeMesh('bandit_mask_bib', maskBibGeo, matBandana);
    maskBib.position.set(maskVDropPt[0], L.headH * 0.46 + maskVDropPt[1], maskVDropPt[2]);
    maskBib.rotation.set(0.28, 0, 0);
    trunk.headPivot.add(maskBib);
    maskBibGeo.dispose();

    const knotPt = evalVinylHeadPoint(L.headH, 180, -20, 0.012 * S);
    const knotMesh = makeMesh('bandana_back_knot', new THREE.SphereGeometry(0.022 * S, 10, 8), matBandana, false);
    knotMesh.position.set(knotPt[0], L.headH * 0.46 + knotPt[1], knotPt[2]);
    trunk.headPivot.add(knotMesh);
    for (const [idx, sx] of [-1, 1].entries()) {
        const tailPts = [
            [0, 0, 0],
            [sx * 0.024 * S, -0.036 * S, -0.026 * S],
            [sx * 0.042 * S, -0.088 * S, -0.034 * S]
        ];
        const tGeo = makeTaperedTube(tailPts, [0.014 * S, 0.018 * S, 0.008 * S], 10, 8, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, -1] });
        const tMesh = makeMesh(`bandana_knot_tail_${idx}`, tGeo, matBandana, false);
        knotMesh.add(tMesh);
        tGeo.dispose();
    }

    if (headgearStyle === 'bandana_hood') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl', faceOpenHalfWDeg: 56, browPeak: 0.028 * S, tailLength: 0.16 * S, neckDrapeDrop: 0.04 * S
        });
        const hoodMesh = markNamedPart(makeMesh('bandit_hood', hoodGeo, matBandana));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();
    } else if (headgearStyle === 'bandana_only') {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);
        const browPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (i / 16) * 360;
            browPts.push(evalVinylHeadPoint(L.headH, az, 26, 0.016 * S));
        }
        const hbGeo = makeTaperedTube(browPts, 0.022 * S, 24, 8, { closed: true, profile: 'strap', aspect: 0.40, normalHint: [0, 1, 0] });
        const hbMesh = markNamedPart(makeMesh('bandit_headband', hbGeo, matBandana));
        hbMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hbMesh);
        hbGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);
        const hatGroup = markNamedPart(K.makeGroup('bandit_outlaw_hat'));
        hatGroup.position.set(0, L.headH * 0.84, -0.01 * S);
        hatGroup.rotation.set(-0.08, 0, -0.09);
        trunk.headPivot.add(hatGroup);
        const brimGeo = makeLatheProfile([
            [0, -0.008 * S], [0.22 * S, -0.008 * S], [0.33 * S, 0.018 * S], [0.34 * S, 0.032 * S],
            [0.21 * S, 0.012 * S], [0, 0.012 * S]
        ], 24, [1.0, 1.0, 1.08]);
        hatGroup.add(makeMesh('outlaw_hat_brim', brimGeo, matDarkLeather));
        brimGeo.dispose();
        const crownGeo = makeLatheProfile([
            [0, 0.004 * S], [0.185 * S, 0.004 * S], [0.172 * S, 0.065 * S], [0.145 * S, 0.145 * S], [0.095 * S, 0.165 * S], [0, 0.158 * S]
        ], 20, [1.0, 1.0, 1.05]);
        hatGroup.add(makeMesh('outlaw_hat_crown', crownGeo, matDarkLeather));
        crownGeo.dispose();
        const bandGeo = makeLatheProfile([
            [0, 0.010 * S], [0.188 * S, 0.010 * S], [0.184 * S, 0.048 * S], [0, 0.048 * S]
        ], 20, [1.0, 1.0, 1.05]);
        hatGroup.add(makeMesh('outlaw_hat_band', bandGeo, matBandana));
        bandGeo.dispose();
        const hatBuckle = makeMesh('outlaw_hat_buckle', makeRoundedBox(0.042 * S, 0.038 * S, 0.016 * S, 0.006 * S, 2, 2.4), matBrass, false);
        hatBuckle.position.set(0, 0.030 * S, 0.194 * S);
        hatGroup.add(hatBuckle);
        const plumeGeo = makeFeatherGeo(0.22 * S, 0.065 * S, 0.010 * S, { droop: 0.03 * S, side: 'l', style: 'avian_organic' });
        const plume = makeMesh('outlaw_hat_plume', plumeGeo, matBandana);
        plume.position.set(0.165 * S, 0.045 * S, -0.02 * S);
        plume.rotation.set(-0.55, 0.42, -0.45);
        hatGroup.add(plume);
        plumeGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matDarkLeather));
        bracerGeo.dispose();

        const bracerRim = makeMesh(`bracer_rim_${side}`, new THREE.TorusGeometry(0.056 * S, 0.006 * S, 6, 14), matBrass, false);
        bracerRim.rotation.x = Math.PI * 0.5;
        bracerRim.position.set(0, -L.lowerArmLen * 0.28, 0);
        arm.lowerAttachFrame.add(bracerRim);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matDarkLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        const hasFullPauldron = pauldronsTier === 3 || (pauldronsTier === 2 && side === 'l');
        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = (hasFullPauldron ? 0.135 : 0.105) * S * (0.90 + pauldronsTier * 0.06);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, hasFullPauldron ? matIron : matVest);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (hasFullPauldron) {
                const spikeGeo = makeLatheProfile([
                    [0, -0.008 * S], [0.014 * S, -0.004 * S], [0.008 * S, 0.022 * S], [0, 0.044 * S]
                ], 8);
                for (const [sIdx, sz] of [-0.034 * S, 0, 0.034 * S].entries()) {
                    const spike = makeMesh(`pauldron_spike_${side}_${sIdx}`, spikeGeo, matBrass, false);
                    spike.position.set(sgn * (pW * 0.50), 0.042 * S, sz);
                    spike.rotation.set(sz * 3.5, 0, -sgn * 0.58);
                    pPivot.add(spike);
                }
                spikeGeo.dispose();
            }
        }
    }

    let legRRef = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matVest, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        if (side === 'r') legRRef = leg;
        const legLimScale = roleProfile.limitsScale || 1.2;
        const upperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-Math.round(40 * legLimScale), Math.round(35 * legLimScale)], y: [-20, 20], z: [-22, 22] }
        };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeCurvedPatch(0.088 * S, 0.082 * S, 0.018 * S, 10.0, 6.0, { oval: 0.78 });
        const kneePad = makeMesh(`knee_pad_${side}`, kneeGeo, matIron);
        kneePad.position.set(0, -L.upperLegLen + 0.012 * S, 0.058 * S);
        leg.upperAttachFrame.add(kneePad);
        kneeGeo.dispose();

        if (side === 'r') {
            const thighStrap = makeMesh('thigh_holster_strap_r', new THREE.TorusGeometry(0.068 * S, 0.009 * S, 8, 16), matDarkLeather, false);
            thighStrap.rotation.x = Math.PI * 0.5;
            thighStrap.position.set(0, -L.upperLegLen * 0.44, 0);
            leg.upperAttachFrame.add(thighStrap);
            const holsterPad = makeMesh('thigh_holster_pad_r', makeRoundedBox(0.022 * S, 0.11 * S, 0.064 * S, 0.007 * S, 2, 2.4), matDarkLeather);
            holsterPad.position.set(-0.070 * S, -L.upperLegLen * 0.46, 0.006 * S);
            leg.upperAttachFrame.add(holsterPad);
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matDarkLeather, sole: matIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    buildHumanoidScarf(torsoSpec, trunk, matBandana, { scale: S, side: 'r', tasselMat: matBrass });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    if (legRRef) {
        addSocket('thigh_holster_r', legRRef.upperAttachFrame, [-0.084 * S, -L.upperLegLen * 0.46, 0.006 * S], [0, 0, -0.15], {
            accepts: ['weapon_melee', 'weapon_ranged']
        });
    }
    addSocket('belt_pouch_l', trunk.hipsPivot, [hipOuterL[0] + 0.042 * S, 0.06 * S, hipOuterL[2] + 0.012 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_bandit_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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