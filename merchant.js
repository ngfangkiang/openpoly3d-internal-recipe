// Asset: merchant | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl Chibi Traveling Merchant (4.2 head ratio, layered coat, asymmetric satchel/pouch/beret, back trade pack + brass lantern)
// Rig: biped_humanoid (lite_11 / standard_15 tiered trunk, skinned limbs & coattail, articulated pauldrons, 6-channel facial morphs)

export const meta = {
    id: 'merchant',
    name: 'Traveling Merchant',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'npc_vendor', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'merchant', 'villager', 'fantasy', 'trader', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silk_guild', options: ['silk_guild', 'emerald_caravan', 'royal_spice'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.94, max: 1.22, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'velvet_beret', options: ['velvet_beret', 'caravan_turban', 'bare_head'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Silk Guild Trader',
            values: { colorway: 'silk_guild', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'velvet_beret', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Peddler',
            values: { colorway: 'emerald_caravan', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'bare_head', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand Guild Master',
            values: { colorway: 'royal_spice', accentColor: '#FF9E2C', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'caravan_turban', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Bazaar Caravan',
            values: { colorway: 'silk_guild', accentColor: '#FF9E2C', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'caravan_turban', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Emerald Spice Broker',
            values: { colorway: 'emerald_caravan', accentColor: '#00E5FF', buildWidth: 1.01, pauldronsTier: 3, headgearStyle: 'velvet_beret', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['merchant_wooden_cart', 'brass_balance_scale', 'coin_treasure_pouch', 'market_awning_stall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSubdividedSheet,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal, makeBonePivot,
        makeCanvasDecal, mountSurfaceDecal, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silk_guild', 'emerald_caravan', 'royal_spice'], 'silk_guild');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.22, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['velvet_beret', 'caravan_turban', 'bare_head'], 'velvet_beret');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        silk_guild: {
            coat: '#A83244', shirt: '#F4E9D6', leather: '#5A3A22', wood: '#8B5A32',
            brass: '#D4A24C', skin: '#F4C6A8', hair: '#3B2820', sole: '#2D2624',
            rug: '#C97B36', feather: '#FFF5E1', glow: '#FF9E2C', iris: '#6A4E32'
        },
        emerald_caravan: {
            coat: '#2F7D63', shirt: '#F3EAD7', leather: '#664126', wood: '#7E5230',
            brass: '#E0B24C', skin: '#ECC0A2', hair: '#2C2624', sole: '#262A2E',
            rug: '#B84B4B', feather: '#FFE9B8', glow: '#00D8C6', iris: '#2E6F5E'
        },
        royal_spice: {
            coat: '#344F8C', shirt: '#F7EEDC', leather: '#4D311E', wood: '#85532E',
            brass: '#E5B64D', skin: '#F2C3A2', hair: '#4A3326', sole: '#2B2528',
            rug: '#C7444E', feather: '#FFF2CC', glow: '#FF8A2B', iris: '#3F5D99'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.silk_guild;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.315 * S,
        lowerLegLen: 0.315 * S,
        soleH: 0.044 * S,
        packW: 0.30 * S * (0.94 + pauldronsTier * 0.05),
        packH: 0.34 * S * (0.92 + pauldronsTier * 0.06),
        packD: 0.17 * S
    });

    const matSkin = makeMat('mat_merch_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_merch_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.01 });
    const matCoat = makeMat('mat_merch_coat', 'cloth_accent', { color: pal.coat, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matShirt = makeMat('mat_merch_shirt', 'primary_surface', { color: pal.shirt, roughness: 0.82, metalness: 0.02, microKind: 'cloth' });
    const matLeather = makeMat('mat_merch_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_merch_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matBrass = makeMat('mat_merch_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_merch_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_merch_sole', 'secondary_trim', { color: pal.sole, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matRug = makeMat('mat_merch_rug', 'cloth_accent', { color: pal.rug, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' });
    const matFeather = makeMat('mat_merch_feather', 'cloth_accent', { color: pal.feather, roughness: 0.72, metalness: 0.02 });
    const matGlass = makeMat('mat_merch_glass', 'glass_clear', { color: '#CFEFFF', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false });
    const matGlow = makeMat('mat_merch_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalGuildSeal = makeCanvasDecal('decal_guild_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#3B2416';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E5B64D';
        ctx.lineWidth = w * 0.07;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF2CC';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.46);
        ctx.lineTo(cx, cy + r * 0.46);
        ctx.moveTo(cx - r * 0.44, cy - r * 0.14);
        ctx.lineTo(cx + r * 0.44, cy - r * 0.14);
        ctx.stroke();
        ctx.fillStyle = '#E5B64D';
        ctx.beginPath();
        ctx.arc(cx - r * 0.40, cy + r * 0.12, r * 0.14, 0, Math.PI * 2);
        ctx.arc(cx + r * 0.40, cy + r * 0.12, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silk_guild;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_merch_coat) matByName.mat_merch_coat.color.set(p.coat);
        if (matByName.mat_merch_shirt) matByName.mat_merch_shirt.color.set(p.shirt);
        if (matByName.mat_merch_leather) matByName.mat_merch_leather.color.set(p.leather);
        if (matByName.mat_merch_wood) matByName.mat_merch_wood.color.set(p.wood);
        if (matByName.mat_merch_brass) matByName.mat_merch_brass.color.set(p.brass);
        if (matByName.mat_merch_rug) matByName.mat_merch_rug.color.set(p.rug);
        if (matByName.mat_merch_feather) matByName.mat_merch_feather.color.set(p.feather);
        if (matByName.mat_merch_glow) {
            matByName.mat_merch_glow.color.set(g);
            setDayEmissive(matByName.mat_merch_glow, g, 0.30);
            setNightEmissive(matByName.mat_merch_glow, g, 1.55);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5,
        waistTuck: 0.90,
        hipFlare: 1.06
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('merchant_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S,
        thickness: 0.018 * S,
        openFrontDeg: 26,
        lapelFlare: 0.014 * S,
        hemFlare: 0.024 * S
    });
    const coatMesh = markNamedPart(makeMesh('merchant_coat', coatGeo, matCoat));
    trunk.torsoPivot.add(coatMesh);
    coatGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, {
        overOuterGarment: true,
        thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('merchant_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.068 * S, 0.058 * S, 0.024 * S, 0.010 * S, 2, 2.5);
    const buckleMesh = makeMesh('merchant_belt_buckle', buckleGeo, matBrass, false);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const sealCapGeo = new THREE.CylinderGeometry(0.024 * S, 0.026 * S, 0.012 * S, 16);
    const sealCap = makeMesh('guild_seal_medallion', sealCapGeo, matBrass, false);
    sealCap.rotation.x = Math.PI * 0.5;
    sealCap.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(sealCap);
    sealCapGeo.dispose();
    mountSurfaceDecal('decal_belt_seal', sealCap, decalGuildSeal, [0.042 * S, 0.042 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    for (const rowY of [0.22 * S, 0.32 * S]) {
        for (const sgn of [-1, 1]) {
            const btnPos = torsoSpec.evalOuterSurfaceAt(rowY, sgn * 0.32, 0.003 * S);
            const btn = makeMesh(`coat_button_${rowY > 0.25 * S ? 'top' : 'mid'}_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.011 * S, 10, 8), matBrass, false);
            btn.position.set(btnPos[0], btnPos[1], btnPos[2]);
            trunk.torsoPivot.add(btn);
        }
    }

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.04 * S],
        [-L.torsoW * 0.44, 0.11 * S, 0.04 * S],
        { mode: 'cross_chest', clearance: 0.020 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('merchant_satchel_strap', strapGeo, matLeather)));
    strapGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(0.29 * S, 0.16, 0.016 * S);
    const strapClasp = makeMesh('strap_brass_clasp', makeRoundedBox(0.032 * S, 0.028 * S, 0.016 * S, 0.006 * S, 2, 2.4), matBrass, false);
    strapClasp.position.set(claspPos[0], claspPos[1], claspPos[2]);
    strapClasp.rotation.z = -0.58;
    trunk.torsoPivot.add(strapClasp);

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.07 * S, 1.38, 0.014 * S);
    const pouchGeo = makeLatheProfile([
        [0, -0.055 * S], [0.046 * S, -0.048 * S], [0.056 * S, -0.015 * S],
        [0.044 * S, 0.025 * S], [0.022 * S, 0.042 * S], [0.032 * S, 0.058 * S], [0, 0.060 * S]
    ], 14);
    const coinPouch = markNamedPart(makeMesh('hip_coin_pouch_l', pouchGeo, matLeather));
    coinPouch.position.set(pouchPos[0] + 0.012 * S, pouchPos[1] - 0.018 * S, pouchPos[2]);
    coinPouch.rotation.z = 0.16;
    trunk.torsoPivot.add(coinPouch);
    pouchGeo.dispose();

    const pouchCord = makeMesh('coin_pouch_cord', new THREE.TorusGeometry(0.025 * S, 0.006 * S, 8, 14), matBrass, false);
    pouchCord.rotation.x = Math.PI * 0.5;
    pouchCord.position.set(0, 0.040 * S, 0);
    coinPouch.add(pouchCord);

    const scrollPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.36, 0.010 * S);
    const scrollGeo = makeLatheProfile([
        [0, -0.075 * S], [0.022 * S, -0.075 * S], [0.024 * S, 0], [0.022 * S, 0.075 * S], [0, 0.075 * S]
    ], 12);
    const ledgerScroll = markNamedPart(makeMesh('hip_ledger_scroll_r', scrollGeo, matShirt));
    ledgerScroll.position.set(scrollPos[0] - 0.010 * S, scrollPos[1] - 0.010 * S, scrollPos[2]);
    ledgerScroll.rotation.set(0.32, 0.18, -0.25);
    trunk.torsoPivot.add(ledgerScroll);
    scrollGeo.dispose();

    const scrollBand = makeMesh('ledger_scroll_band', new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.018 * S, 12), matCoat, false);
    ledgerScroll.add(scrollBand);

    const coatHemPivot = makeBonePivot('coat_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.016 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 35], y: [-18, 18], z: [-15, 15] }
    });
    const coatTailGeo = makeSubdividedSheet(pelvisW * 0.96, 0.25 * S, 0.014 * S, {
        segX: 8, segY: 6, topWidthRatio: 0.92, bottomWidthRatio: 1.18,
        curveZ: -0.035 * S, wrapCurvX: 1.15, pleatAmp: 0.010 * S, pleatCount: 3, centered: false
    });
    const coatTailRig = bindAutoSkinByAxis('merchant_coattail', coatTailGeo, matCoat, {
        boneCount: 2, bonePrefix: 'coat_hem', axis: 'y', invert: true, pinRoot: true, parent: coatHemPivot
    });
    coatTailGeo.dispose();
    if (coatTailRig && coatTailRig.bones) {
        coatTailRig.bones.forEach((b) => registerJoint(b, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-12, 32], z: [-12, 12] }
        }));
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.066 * S, 0], [0.098 * S, 0.014 * S], [0.106 * S, 0.032 * S],
        [0.082 * S, 0.044 * S], [0.064 * S, 0.038 * S], [0, 0.038 * S]
    ], 18);
    const neckCollar = markNamedPart(makeMesh('merchant_neck_collar', collarGeo, matShirt));
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    collarGeo.dispose();

    const cravatGeo = makeRoundedBox(0.054 * S, 0.078 * S, 0.026 * S, 0.010 * S, 2, 2.4, 0.82);
    const cravatMesh = makeMesh('merchant_cravat', cravatGeo, matCoat, false);
    cravatMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.048 * S), L.torsoD * 0.44);
    trunk.upperTorsoHost.add(cravatMesh);
    cravatGeo.dispose();

    const cravatPin = makeMesh('cravat_gem_pin', new THREE.OctahedronGeometry(0.014 * S, 1), matGlow, false);
    cravatPin.position.set(0, 0.012 * S, 0.014 * S);
    cravatMesh.add(cravatPin);

    const headMesh = markNamedPart(makeMesh('merchant_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye,
            irisColor: pal.iris,
            highlightStyle: 'anime_dual',
            showLash: true,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.024 * S, 10, 8), matBlush, false);
        blushMesh.scale.set(1.35, 0.72, 0.35);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S });
    }

    const extraFacialMeshes = [];
    for (const sgn of [-1, 1]) {
        const mStart = evalVinylHeadPoint(L.headH, sgn * 4, -15, 0.006 * S);
        const mMid = evalVinylHeadPoint(L.headH, sgn * 16, -18, 0.012 * S);
        const mTip = evalVinylHeadPoint(L.headH, sgn * 26, -13, 0.014 * S);
        const stacheGeo = makeTaperedTube([
            [mStart[0], mStart[1] + L.headH * 0.46, mStart[2]],
            [mMid[0], mMid[1] + L.headH * 0.46, mMid[2]],
            [mTip[0], mTip[1] + L.headH * 0.46, mTip[2]]
        ], [0.013 * S, 0.015 * S, 0.006 * S], 10, 8);
        const stacheMesh = makeMesh(`merchant_mustache_${sgn > 0 ? 'l' : 'r'}`, stacheGeo, matHair, false);
        trunk.headPivot.add(stacheMesh);
        stacheGeo.dispose();
        extraFacialMeshes.push({ mesh: stacheMesh, partRole: 'beard' });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle,
        mouthStyle: roleProfile.mouthStyle,
        extraFeatureMeshes: extraFacialMeshes
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        underHelmet: headgearStyle !== 'bare_head',
        hasAhoge: headgearStyle === 'bare_head'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'velvet_beret' || headgearStyle === 'bare_head') {
        const monoPos = evalVinylHeadPoint(L.headH, -22, -4, 0.016 * S);
        const rMonocle = rEye * 1.48;
        const monoRim = makeMesh('brass_monocle_rim', new THREE.TorusGeometry(rMonocle, 0.0045 * S, 8, 20), matBrass, false);
        monoRim.position.set(monoPos[0], monoPos[1] + L.headH * 0.46, monoPos[2]);
        monoRim.rotation.y = -0.34;
        trunk.headPivot.add(monoRim);
        const monoLens = makeMesh('brass_monocle_lens', new THREE.CylinderGeometry(rMonocle * 0.94, rMonocle * 0.94, 0.004 * S, 18), matGlass, false);
        monoLens.rotation.x = Math.PI * 0.5;
        monoRim.add(monoLens);
    }

    if (headgearStyle === 'velvet_beret') {
        const hatGroup = new THREE.Group();
        hatGroup.name = 'merchant_velvet_beret_group';
        hatGroup.position.set(0.022 * S, L.headH * 0.84, -0.012 * S);
        hatGroup.rotation.set(-0.14, 0.08, -0.22);
        trunk.headPivot.add(hatGroup);

        const brimGeo = makeLatheProfile([
            [0, -0.026 * S], [0.175 * S, -0.026 * S], [0.205 * S, -0.008 * S],
            [0.202 * S, 0.018 * S], [0.178 * S, 0.026 * S], [0, 0.026 * S]
        ], 22);
        hatGroup.add(makeMesh('beret_headband', brimGeo, matLeather));
        brimGeo.dispose();

        const crownGeo = makeLatheProfile([
            [0, 0.012 * S], [0.195 * S, 0.016 * S], [0.268 * S, 0.056 * S],
            [0.252 * S, 0.118 * S], [0.165 * S, 0.156 * S], [0.048 * S, 0.164 * S], [0, 0.160 * S]
        ], 24);
        hatGroup.add(markNamedPart(makeMesh('beret_velvet_crown', crownGeo, matCoat)));
        crownGeo.dispose();

        const stemMesh = makeMesh('beret_top_pip', new THREE.CylinderGeometry(0.008 * S, 0.012 * S, 0.032 * S, 8), matBrass, false);
        stemMesh.position.set(0, 0.170 * S, 0);
        hatGroup.add(stemMesh);

        const claspMesh = makeMesh('beret_feather_clasp', makeRoundedBox(0.042 * S, 0.036 * S, 0.018 * S, 0.007 * S, 2, 2.4), matBrass, false);
        claspMesh.position.set(0.198 * S, 0.018 * S, 0.058 * S);
        claspMesh.rotation.y = 1.25;
        hatGroup.add(claspMesh);

        const plumeGeo = makeTaperedTube([
            [0.196 * S, 0.024 * S, 0.052 * S],
            [0.258 * S, 0.122 * S, 0.012 * S],
            [0.292 * S, 0.215 * S, -0.068 * S],
            [0.270 * S, 0.256 * S, -0.145 * S]
        ], [0.009 * S, 0.026 * S, 0.022 * S, 0.005 * S], 12, 8, { profile: 'ribbon', aspect: 0.36, normalHint: [1, 0, 0] });
        hatGroup.add(markNamedPart(makeMesh('beret_plume_feather', plumeGeo, matFeather)));
        plumeGeo.dispose();
    } else if (headgearStyle === 'caravan_turban') {
        const turbGroup = new THREE.Group();
        turbGroup.name = 'merchant_caravan_turban_group';
        turbGroup.position.set(0, L.headH * 0.80, -0.008 * S);
        turbGroup.rotation.set(-0.08, 0, 0.04);
        trunk.headPivot.add(turbGroup);

        const baseWrapGeo = makeLatheProfile([
            [0, -0.030 * S], [0.185 * S, -0.028 * S], [0.238 * S, 0.025 * S],
            [0.246 * S, 0.088 * S], [0.210 * S, 0.155 * S], [0.135 * S, 0.192 * S], [0, 0.198 * S]
        ], 24);
        turbGroup.add(markNamedPart(makeMesh('turban_silk_body', baseWrapGeo, matShirt)));
        baseWrapGeo.dispose();

        for (const [idx, tiltZ] of [-0.26, 0.26].entries()) {
            const band = makeMesh(`turban_wrap_band_${idx}`, new THREE.TorusGeometry(0.215 * S, 0.034 * S, 10, 22), matCoat);
            band.rotation.set(Math.PI * 0.5, 0, tiltZ);
            band.position.set(0, 0.052 * S + idx * 0.018 * S, 0);
            turbGroup.add(band);
        }

        const broochBase = makeMesh('turban_brooch_frame', makeRoundedBox(0.056 * S, 0.072 * S, 0.024 * S, 0.012 * S, 2, 2.5), matBrass, false);
        broochBase.position.set(0, 0.068 * S, 0.232 * S);
        turbGroup.add(broochBase);

        const broochGem = makeMesh('turban_brooch_gem', new THREE.OctahedronGeometry(0.022 * S, 1), matGlow, false);
        broochGem.scale.set(0.85, 1.25, 0.55);
        broochGem.position.set(0, 0, 0.012 * S);
        broochBase.add(broochGem);

        const turbPlumeGeo = makeTaperedTube([
            [0, 0.095 * S, 0.228 * S],
            [0.012 * S, 0.205 * S, 0.220 * S],
            [0.024 * S, 0.285 * S, 0.165 * S]
        ], [0.008 * S, 0.024 * S, 0.006 * S], 10, 8, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1] });
        turbGroup.add(markNamedPart(makeMesh('turban_plume', turbPlumeGeo, matFeather)));
        turbPlumeGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCoat, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.060 * S,
            rJoint: 0.050 * S,
            rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20,
            lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            clearance: 0.014 * S,
            yStartFrac: 0.52,
            yEndFrac: 0.96,
            flareTop: 0.008 * S,
            flareBot: 0.016 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matShirt));
        cuffGeo.dispose();

        const cuffRing = makeMesh(`cuff_brass_trim_${side}`, new THREE.TorusGeometry(0.058 * S, 0.007 * S, 8, 16), matBrass, false);
        cuffRing.rotation.x = Math.PI * 0.5;
        cuffRing.position.set(0, -L.lowerArmLen * 0.54, 0);
        arm.lowerAttachFrame.add(cuffRing);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge',
                    order: 'XYZ',
                    axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pH = 0.135 * S;
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, pH, 0.020 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.76 }),
                0.10
            );
            const pMesh = makeMesh(`shoulder_mantle_${side}`, pGeo, matLeather);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRim = makeMesh(`shoulder_stud_${side}`, new THREE.SphereGeometry(0.015 * S, 10, 8), matBrass, false);
            pRim.position.set(sgn * (pW * 0.42), 0.032 * S, 0.012 * S);
            pPivot.add(pRim);

            if (pauldronsTier === 3) {
                const subGeo = bakeConvexEdgeHighlight(
                    makeCurvedPatch(pW * 0.78, pH * 0.78, 0.016 * S, 2.8 / Math.max(0.05, pW * 0.78), 1.5 / Math.max(0.05, pH * 0.78), { oval: 0.72 }),
                    0.12
                );
                const subPlate = makeMesh(`guild_crest_pauldron_${side}`, subGeo, matBrass);
                subPlate.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.38);
                subPlate.position.set(sgn * (pW * 0.28), 0.036 * S, 0);
                pPivot.add(subPlate);
                subGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.070 * S,
            rJoint: 0.058 * S,
            rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather,
            sole: matSole,
            hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    const packGroup = new THREE.Group();
    packGroup.name = 'merchant_trade_pack';
    packGroup.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.54), -(L.torsoD * 0.5 + 0.022 * S));
    trunk.upperTorsoHost.add(packGroup);

    const frameRailGeo = makeRoundedBox(0.028 * S, L.packH * 1.12, 0.028 * S, 0.008 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`pack_frame_rail_${sgn > 0 ? 'l' : 'r'}`, frameRailGeo, matWood);
        rail.position.set(sgn * (L.packW * 0.44), 0.015 * S, -0.016 * S);
        packGroup.add(rail);
    }
    frameRailGeo.dispose();

    const packBodyGeo = makeRoundedBox(L.packW, L.packH, L.packD, 0.036 * S, 2, 2.45, 0.94);
    const packBody = markNamedPart(makeMesh('trade_pack_body', packBodyGeo, matLeather));
    packBody.position.set(0, 0, -(L.packD * 0.5 + 0.010 * S));
    packGroup.add(packBody);
    packBodyGeo.dispose();

    const packFlapGeo = makeRoundedBox(L.packW * 1.04, L.packH * 0.34, L.packD * 1.06, 0.028 * S, 2, 2.4);
    const packFlap = makeMesh('trade_pack_flap', packFlapGeo, matCoat);
    packFlap.position.set(0, L.packH * 0.36, -(L.packD * 0.5 + 0.012 * S));
    packGroup.add(packFlap);
    packFlapGeo.dispose();

    for (const sgn of [-1, 1]) {
        const pStrap = makeMesh(`pack_buckle_strap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028 * S, 0.105 * S, 0.016 * S, 0.005 * S, 2, 2.3), matLeather, false);
        pStrap.position.set(sgn * (L.packW * 0.28), L.packH * 0.16, -(L.packD + 0.014 * S));
        packGroup.add(pStrap);
        const pBuckle = makeMesh(`pack_buckle_brass_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.034 * S, 0.026 * S, 0.018 * S, 0.006 * S, 2, 2.4), matBrass, false);
        pBuckle.position.set(sgn * (L.packW * 0.28), L.packH * 0.12, -(L.packD + 0.018 * S));
        packGroup.add(pBuckle);
    }

    const rRug = 0.056 * S;
    const rugGeo = makeLatheProfile([
        [0, -L.packW * 0.62], [rRug, -L.packW * 0.62], [rRug * 1.04, 0], [rRug, L.packW * 0.62], [0, L.packW * 0.62]
    ], 16);
    const rolledRug = markNamedPart(makeMesh('pack_rolled_carpet', rugGeo, matRug));
    rolledRug.rotation.z = Math.PI * 0.5;
    rolledRug.position.set(0, L.packH * 0.58, -(L.packD * 0.52 + 0.010 * S));
    packGroup.add(rolledRug);
    rugGeo.dispose();

    for (const sgn of [-1, 1]) {
        const rugStrap = makeMesh(`carpet_tie_strap_${sgn > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(rRug + 0.006 * S, 0.008 * S, 8, 16), matLeather, false);
        rugStrap.rotation.y = Math.PI * 0.5;
        rugStrap.position.set(sgn * (L.packW * 0.34), L.packH * 0.58, -(L.packD * 0.52 + 0.010 * S));
        packGroup.add(rugStrap);
    }

    if (pauldronsTier >= 2) {
        const hookGeo = makeTaperedTube([
            [L.packW * 0.44, L.packH * 0.44, -0.020 * S],
            [L.packW * 0.58, L.packH * 0.54, -0.095 * S],
            [L.packW * 0.62, L.packH * 0.46, -0.155 * S]
        ], 0.010 * S, 10, 8);
        packGroup.add(makeMesh('lantern_hanger_arm', hookGeo, matBrass));
        hookGeo.dispose();

        const lanternGroup = new THREE.Group();
        lanternGroup.name = 'merchant_brass_lantern';
        lanternGroup.position.set(L.packW * 0.62, L.packH * 0.46, -0.155 * S);
        packGroup.add(lanternGroup);

        const capGeo = makeLatheProfile([
            [0, -0.018 * S], [0.044 * S, -0.018 * S], [0.036 * S, 0.006 * S], [0.016 * S, 0.022 * S], [0, 0.024 * S]
        ], 12);
        const lanternCap = markNamedPart(makeMesh('lantern_brass_cap', capGeo, matBrass));
        lanternCap.position.set(0, -0.020 * S, 0);
        lanternGroup.add(lanternCap);
        capGeo.dispose();

        const rLantern = 0.034 * S;
        const lanternGlass = makeMesh('lantern_glass_globe', new THREE.CylinderGeometry(rLantern, rLantern * 0.90, 0.072 * S, 12), matGlass, false);
        lanternGlass.position.set(0, -0.070 * S, 0);
        lanternGroup.add(lanternGlass);

        const lanternCore = makeMesh('lantern_flame_core', new THREE.OctahedronGeometry(0.018 * S, 1), matGlow, false);
        lanternCore.scale.set(0.85, 1.35, 0.85);
        lanternCore.position.set(0, -0.072 * S, 0);
        lanternGroup.add(lanternCore);

        const lanternBase = makeMesh('lantern_brass_base', new THREE.CylinderGeometry(0.038 * S, 0.032 * S, 0.018 * S, 12), matBrass, false);
        lanternBase.position.set(0, -0.112 * S, 0);
        lanternGroup.add(lanternBase);
    }

    if (pauldronsTier === 3) {
        const pocketGeo = makeRoundedBox(0.074 * S, 0.115 * S, 0.088 * S, 0.018 * S, 2, 2.3);
        const sidePocket = makeMesh('pack_side_pocket_r', pocketGeo, matLeather);
        sidePocket.position.set(-(L.packW * 0.50 + 0.024 * S), -0.025 * S, -(L.packD * 0.52 + 0.010 * S));
        packGroup.add(sidePocket);
        pocketGeo.dispose();

        const bottleGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0.004 * S], [0.026 * S, 0.042 * S],
            [0.012 * S, 0.068 * S], [0.014 * S, 0.084 * S], [0, 0.086 * S]
        ], 12);
        const spiceBottle = markNamedPart(makeMesh('pack_spice_flask', bottleGeo, matGlow));
        spiceBottle.position.set(-(L.packW * 0.50 + 0.024 * S), 0.020 * S, -(L.packD * 0.52 + 0.010 * S));
        spiceBottle.rotation.z = 0.14;
        packGroup.add(spiceBottle);
        bottleGeo.dispose();

        const corkStopper = makeMesh('spice_flask_cork', new THREE.CylinderGeometry(0.011 * S, 0.009 * S, 0.018 * S, 10), matWood, false);
        corkStopper.position.set(0, 0.090 * S, 0);
        spiceBottle.add(corkStopper);
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.54, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome', 'prop_small']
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