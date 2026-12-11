// Asset: cave_miner | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Cave Miner with Hard Hat Headlamp, Overalls, Utility Belt & Ore Pack
export const meta = {
    id: 'cave_miner',
    name: 'Cave Miner',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'miner', 'cave', 'worker', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_gold', options: ['safety_gold', 'deep_cobalt', 'iron_foreman'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.10, min: 0.94, max: 1.24, step: 0.06 },
        headgearStyle: { type: 'select', group: 'structure', default: 'hard_hat_lamp', options: ['hard_hat_lamp', 'hard_hat_plain', 'goggles_only'] },
        hasBackPack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Safety Gold Miner', values: { colorway: 'safety_gold', accentColor: '', buildWidth: 1.10, headgearStyle: 'hard_hat_lamp', hasBackPack: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Spelunker', values: { colorway: 'deep_cobalt', accentColor: '', buildWidth: 0.94, headgearStyle: 'goggles_only', hasBackPack: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Foreman', values: { colorway: 'iron_foreman', accentColor: '', buildWidth: 1.24, headgearStyle: 'hard_hat_lamp', hasBackPack: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Deep Shaft Night', values: { colorway: 'deep_cobalt', accentColor: '#FF9E2C', buildWidth: 1.10, headgearStyle: 'hard_hat_lamp', hasBackPack: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Surface Inspector', values: { colorway: 'iron_foreman', accentColor: '#00E5FF', buildWidth: 1.00, headgearStyle: 'hard_hat_plain', hasBackPack: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mining_pickaxe', 'mine_cart_rails', 'cave_oil_lantern', 'mine_tunnel_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_gold', 'deep_cobalt', 'iron_foreman'], 'safety_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.24, 1.10);
    const headgearStyle = pick(options.headgearStyle, ['hard_hat_lamp', 'hard_hat_plain', 'goggles_only'], 'hard_hat_lamp');
    const hasBackPack = options.hasBackPack !== undefined ? Boolean(options.hasBackPack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, hasBackPack, nightMode, scale: S });

    const PALETTES = {
        safety_gold: { overalls: '#2F5D8A', shirt: '#B85D3B', helmet: '#E6B83A', leather: '#5A3A22', metal: '#D4A24C', steel: '#B8C4D0', skin: '#F4C6A8', hair: '#3B2820', lamp: '#FF9E2C', stripe: '#F4D03F', bandana: '#C93B4B' },
        deep_cobalt: { overalls: '#3A4659', shirt: '#2F6FD6', helmet: '#E06D2B', leather: '#4A3525', metal: '#C49A45', steel: '#B8C4D0', skin: '#F2C1A0', hair: '#262A34', lamp: '#00E5FF', stripe: '#E8F0F8', bandana: '#E6B83A' },
        iron_foreman: { overalls: '#424852', shirt: '#9C6B3F', helmet: '#C93B4B', leather: '#5A3A22', metal: '#D4A24C', steel: '#A8B4C0', skin: '#EBC0A2', hair: '#3B2820', lamp: '#FF9E2C', stripe: '#E6B83A', bandana: '#2F6FD6' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.safety_gold;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.455 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_miner_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_miner_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matHair = makeMat('mat_miner_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matShirt = makeMat('mat_miner_shirt', 'cloth_accent', { color: pal.shirt, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matOveralls = makeMat('mat_miner_overalls', 'primary_surface', { color: pal.overalls, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matStripe = makeMat('mat_miner_stripe', 'cloth_accent', { color: pal.stripe, roughness: 0.56, metalness: 0.06 });
    const matBandana = makeMat('mat_miner_bandana', 'cloth_accent', { color: pal.bandana, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_miner_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matSole = makeMat('mat_miner_sole', 'stone_mineral', { color: '#2E333B', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matHelmet = makeMat('mat_miner_helmet', 'secondary_trim', { color: pal.helmet, roughness: 0.34, metalness: 0.06, clearcoat: 0.25, clearcoatRoughness: 0.28 });
    const matMetal = makeMat('mat_miner_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matSteel = makeMat('mat_miner_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matGlass = makeMat('mat_miner_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.44, depthWrite: false });
    const matLamp = makeMat('mat_miner_lamp', 'emissive_core', {
        color: lampHex, roughness: 0.10, metalness: 0.12,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.30, nightEmissive: lampHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matRope = makeMat('mat_miner_rope', 'wood_natural', { color: '#C8A672', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });

    const matBadgeDecal = makeCanvasDecal('mat_miner_badge', (ctx, w, h) => {
        ctx.fillStyle = '#2E333B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B83A';
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.moveTo(w * 0.28, h * 0.68);
        ctx.lineTo(w * 0.72, h * 0.28);
        ctx.moveTo(w * 0.72, h * 0.68);
        ctx.lineTo(w * 0.28, h * 0.28);
        ctx.stroke();
        ctx.fillStyle = '#E6B83A';
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('M-07', w * 0.5, h * 0.76, w * 0.56);
    }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_gold;
        const g = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_miner_overalls) matByName.mat_miner_overalls.color.set(p.overalls);
        if (matByName.mat_miner_shirt) matByName.mat_miner_shirt.color.set(p.shirt);
        if (matByName.mat_miner_helmet) matByName.mat_miner_helmet.color.set(p.helmet);
        if (matByName.mat_miner_leather) matByName.mat_miner_leather.color.set(p.leather);
        if (matByName.mat_miner_metal) matByName.mat_miner_metal.color.set(p.metal);
        if (matByName.mat_miner_steel) matByName.mat_miner_steel.color.set(p.steel);
        if (matByName.mat_miner_stripe) matByName.mat_miner_stripe.color.set(p.stripe);
        if (matByName.mat_miner_bandana) matByName.mat_miner_bandana.color.set(p.bandana);
        if (matByName.mat_miner_lamp) {
            matByName.mat_miner_lamp.color.set(g);
            setDayEmissive(matByName.mat_miner_lamp, g, 0.30);
            setNightEmissive(matByName.mat_miner_lamp, g, 1.65);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matOveralls);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const overallsGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.78, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.018 * S
    });
    const overallsMesh = markNamedPart(makeMesh('miner_overalls', overallsGeo, matOveralls));
    trunk.torsoPivot.add(overallsMesh);
    overallsGeo.dispose();

    const safetyStripeGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.36, L.torsoH * 0.44, {
        isTrimBand: true, thickness: 0.010 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('safety_stripe_band', safetyStripeGeo, matStripe)));
    safetyStripeGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('miner_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const strapGeo = makeTorsoConformedStrap(
            torsoSpec,
            [sgn * 0.072 * S, L.torsoH * 0.72, L.torsoD * 0.50],
            [sgn * 0.058 * S, L.torsoH * 0.52, -L.torsoD * 0.50],
            { mode: 'over_shoulder', clearance: 0.022 * S, strapWidth: 0.032 * S, strapThick: 0.009 * S, inBackMountSpace: false }
        );
        trunk.torsoPivot.add(makeMesh(`overall_strap_${side}`, strapGeo, matOveralls));
        strapGeo.dispose();

        const btnPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, sgn * 0.36, 0.005 * S);
        const btnGeo = makeLatheProfile([[0, -0.005 * S], [0.015 * S, -0.005 * S], [0.015 * S, 0.004 * S], [0.011 * S, 0.008 * S], [0, 0.008 * S]], 12);
        const btnMesh = makeMesh(`bib_button_${side}`, btnGeo, matMetal, false);
        btnMesh.rotation.x = Math.PI * 0.5;
        btnMesh.position.set(btnPos[0], btnPos[1], btnPos[2]);
        trunk.torsoPivot.add(btnMesh);
        btnGeo.dispose();
    }

    const chestPocketPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.58, -0.22, 0.004 * S);
    const chestPocket = makeMesh('bib_chest_pocket', makeRoundedBox(0.088 * S, 0.078 * S, 0.024 * S, 0.008 * S, 2, 2.4), matOveralls);
    chestPocket.position.set(chestPocketPos[0], chestPocketPos[1], chestPocketPos[2]);
    chestPocket.rotation.y = -0.18;
    trunk.torsoPivot.add(chestPocket);

    mountSurfaceDecal('miner_badge_decal', overallsMesh, matBadgeDecal, [0.056 * S, 0.056 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005, offsetUV: [0.058 * S, 0.068 * S], conformToSurface: 'auto'
    });

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckle = makeMesh('belt_buckle', makeRoundedBox(0.062 * S, 0.054 * S, 0.024 * S, 0.009 * S, 2, 2.5), matMetal, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, Math.PI * 0.44, 0.014 * S);
    const pouchBody = markNamedPart(makeMesh('belt_pouch_l', makeRoundedBox(0.068 * S, 0.092 * S, 0.082 * S, 0.014 * S, 2, 2.3), matLeather));
    pouchBody.position.set(pouchPos[0] + 0.020 * S, pouchPos[1] - 0.010 * S, pouchPos[2]);
    pouchBody.rotation.z = -0.12;
    trunk.torsoPivot.add(pouchBody);

    const pouchFlap = makeMesh('belt_pouch_flap_l', makeRoundedBox(0.074 * S, 0.036 * S, 0.088 * S, 0.010 * S, 2, 2.3), matLeather);
    pouchFlap.position.set(pouchPos[0] + 0.024 * S, pouchPos[1] + 0.028 * S, pouchPos[2]);
    pouchFlap.rotation.z = -0.12;
    trunk.torsoPivot.add(pouchFlap);

    const pouchClasp = makeMesh('belt_pouch_clasp_l', makeRoundedBox(0.022 * S, 0.024 * S, 0.022 * S, 0.005 * S, 2, 2.4), matMetal, false);
    pouchClasp.position.set(pouchPos[0] + 0.056 * S, pouchPos[1] + 0.008 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);

    const flaskPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, -Math.PI * 0.44, 0.016 * S);
    const flaskGeo = makeLatheProfile([
        [0, -0.052 * S], [0.034 * S, -0.052 * S], [0.038 * S, -0.038 * S],
        [0.038 * S, 0.034 * S], [0.024 * S, 0.048 * S], [0.016 * S, 0.048 * S],
        [0.016 * S, 0.062 * S], [0, 0.062 * S]
    ], 14);
    const flaskMesh = markNamedPart(makeMesh('belt_canteen_r', flaskGeo, matSteel));
    flaskMesh.position.set(flaskPos[0] - 0.024 * S, flaskPos[1] - 0.012 * S, flaskPos[2]);
    flaskMesh.rotation.z = 0.16;
    trunk.torsoPivot.add(flaskMesh);
    flaskGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.058 * S, -0.020 * S], [0.086 * S, -0.018 * S], [0.092 * S, 0.006 * S],
        [0.082 * S, 0.024 * S], [0.060 * S, 0.020 * S], [0.058 * S, -0.020 * S]
    ], 16);
    const collarMesh = makeMesh('shirt_collar', collarGeo, matBandana);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0.006 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const bandanaKnot = makeMesh('bandana_knot', makeRoundedBox(0.048 * S, 0.044 * S, 0.038 * S, 0.014 * S, 2, 2.4), matBandana);
    bandanaKnot.position.set(0.028 * S, trunk.toUpperTorsoY(L.torsoH - 0.024 * S), 0.082 * S);
    bandanaKnot.rotation.set(0.18, 0.35, -0.25);
    trunk.upperTorsoHost.add(bandanaKnot);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: '#4A3525', pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.016 * S, 0.008 * S, 2, 2.5);
        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.005 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: 'sculpted_cavity'
    });

    const isHardHat = headgearStyle !== 'goggles_only';
    const hair = buildStylizedHairstyle(L.headH, isHardHat ? 'short_crop' : 'spiky_hero', matHair, {
        underHelmet: isHardHat, hasAhoge: !isHardHat
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (isHardHat) {
        const helmCfg = {
            style: 'hard_hat',
            crownExpand: 1.16,
            sideExpand: 1.12,
            backExpand: 1.14,
            brimWidth: 0.048 * S,
            crownRidge: 0.022 * S,
            wallThick: 0.016 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('miner_hard_hat', helmGeo, matHelmet));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        for (const sgn of [-1, 1]) {
            const clipPt = evalVinylHeadPoint(L.headH, sgn * 84, 14, 0.030 * S);
            const clipMesh = makeMesh(`hat_strap_clip_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.030 * S, 0.026 * S, 0.006 * S, 2, 2.4), matMetal, false);
            clipMesh.position.set(clipPt[0], L.headH * 0.46 + clipPt[1], clipPt[2]);
            trunk.headPivot.add(clipMesh);
        }

        if (headgearStyle === 'hard_hat_lamp') {
            const lampPt = evalVinylHeadPoint(L.headH, 0, 38, 0.048 * S);
            const lampMount = makeMesh('headlamp_bracket', makeRoundedBox(0.088 * S, 0.056 * S, 0.042 * S, 0.012 * S, 2, 2.4), matSteel);
            lampMount.position.set(lampPt[0], L.headH * 0.46 + lampPt[1], lampPt[2]);
            lampMount.rotation.x = -0.18;
            trunk.headPivot.add(lampMount);

            const bezelGeo = makeLatheProfile([
                [0, -0.022 * S], [0.036 * S, -0.022 * S], [0.042 * S, 0.012 * S],
                [0.038 * S, 0.024 * S], [0.030 * S, 0.024 * S], [0.028 * S, 0.014 * S], [0, 0.014 * S]
            ], 16);
            const lampBezel = markNamedPart(makeMesh('headlamp_bezel', bezelGeo, matMetal));
            lampBezel.rotation.x = Math.PI * 0.5 - 0.18;
            lampBezel.position.set(lampPt[0], L.headH * 0.46 + lampPt[1] - 0.002 * S, lampPt[2] + 0.024 * S);
            trunk.headPivot.add(lampBezel);
            bezelGeo.dispose();

            const lensGeo = makeLatheProfile([
                [0, -0.006 * S], [0.029 * S, -0.006 * S], [0.028 * S, 0.006 * S], [0.016 * S, 0.012 * S], [0, 0.014 * S]
            ], 14);
            const lampLens = markNamedPart(makeMesh('headlamp_lens', lensGeo, matLamp, false));
            lampLens.rotation.x = Math.PI * 0.5 - 0.18;
            lampLens.position.set(lampPt[0], L.headH * 0.46 + lampPt[1] - 0.004 * S, lampPt[2] + 0.034 * S);
            trunk.headPivot.add(lampLens);
            lensGeo.dispose();

            const wirePts = [
                [lampPt[0] - 0.038 * S, L.headH * 0.46 + lampPt[1], lampPt[2] - 0.008 * S],
                [evalVinylHeadPoint(L.headH, -48, 30, 0.040 * S)[0], L.headH * 0.46 + evalVinylHeadPoint(L.headH, -48, 30, 0.040 * S)[1], evalVinylHeadPoint(L.headH, -48, 30, 0.040 * S)[2]],
                [evalVinylHeadPoint(L.headH, -96, 18, 0.036 * S)[0], L.headH * 0.46 + evalVinylHeadPoint(L.headH, -96, 18, 0.036 * S)[1], evalVinylHeadPoint(L.headH, -96, 18, 0.036 * S)[2]],
                [evalVinylHeadPoint(L.headH, -155, 8, 0.036 * S)[0], L.headH * 0.46 + evalVinylHeadPoint(L.headH, -155, 8, 0.036 * S)[1], evalVinylHeadPoint(L.headH, -155, 8, 0.036 * S)[2]]
            ];
            const wireGeo = makeTaperedTube(wirePts, 0.007 * S, 14, 8);
            trunk.headPivot.add(makeMesh('headlamp_power_cable', wireGeo, matSole, false));
            wireGeo.dispose();
        }
    } else {
        const bandPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (360 * i) / 16;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.026 * S);
            bandPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const goggleStrapGeo = makeTaperedTube(bandPts, 0.015 * S, 24, 8, { closed: true, profile: 'strap', aspect: 0.45 });
        trunk.headPivot.add(markNamedPart(makeMesh('goggles_strap', goggleStrapGeo, matLeather)));
        goggleStrapGeo.dispose();

        for (const sgn of [-1, 1]) {
            const gPt = evalVinylHeadPoint(L.headH, sgn * 22, 26, 0.032 * S);
            const rimGeo = makeLatheProfile([
                [0, -0.016 * S], [0.036 * S, -0.016 * S], [0.040 * S, 0.012 * S],
                [0.034 * S, 0.018 * S], [0.028 * S, 0.014 * S], [0, 0.012 * S]
            ], 16);
            const rim = makeMesh(`goggle_rim_${sgn > 0 ? 'l' : 'r'}`, rimGeo, matMetal);
            rim.position.set(gPt[0], L.headH * 0.46 + gPt[1], gPt[2]);
            rim.rotation.set(Math.PI * 0.5 - 0.30, 0, -sgn * 0.24);
            trunk.headPivot.add(rim);
            rimGeo.dispose();

            const glsGeo = makeLatheProfile([[0, -0.004 * S], [0.029 * S, -0.004 * S], [0.026 * S, 0.006 * S], [0, 0.008 * S]], 14);
            const gls = makeMesh(`goggle_lens_${sgn > 0 ? 'l' : 'r'}`, glsGeo, matGlass, false);
            gls.position.set(gPt[0], L.headH * 0.46 + gPt[1], gPt[2] + 0.010 * S);
            gls.rotation.set(Math.PI * 0.5 - 0.30, 0, -sgn * 0.24);
            trunk.headPivot.add(gls);
            glsGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matShirt, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveRollGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.62, yEndFrac: 0.96, clearance: 0.014 * S, flareTop: 0.006 * S, flareBot: 0.010 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, sleeveRollGeo, matShirt));
        sleeveRollGeo.dispose();

        const gloveCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.42, yEndFrac: 0.98, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`work_glove_cuff_${side}`, gloveCuffGeo, matLeather)));
        gloveCuffGeo.dispose();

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
        const leg = makeSkinnedLimb(`leg_${side}`, matOveralls, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneePadGeo = makeCurvedPatch(0.088 * S, 0.078 * S, 0.016 * S, 4.5 / (0.088 * S), 1.8 / (0.078 * S), { oval: 0.78 });
        const kneePad = makeMesh(`knee_pad_${side}`, kneePadGeo, matLeather);
        kneePad.position.set(0, -L.upperLegLen * 0.92, 0.056 * S);
        leg.upperAttachFrame.add(kneePad);
        kneePadGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (hasBackPack) {
        const packZ = -(L.torsoD * 0.54 + 0.062 * S);
        const packY = trunk.toUpperTorsoY(L.torsoH * 0.56);

        const packBody = markNamedPart(makeMesh('ore_pack_body', makeRoundedBox(0.24 * S, 0.28 * S, 0.13 * S, 0.028 * S, 2, 2.3), matLeather));
        packBody.position.set(0, packY, packZ);
        trunk.upperTorsoHost.add(packBody);

        const packFlap = makeMesh('ore_pack_flap', makeRoundedBox(0.252 * S, 0.082 * S, 0.146 * S, 0.022 * S, 2, 2.3), matOveralls);
        packFlap.position.set(0, packY + 0.105 * S, packZ - 0.004 * S);
        trunk.upperTorsoHost.add(packFlap);

        for (const sgn of [-1, 1]) {
            const pBuckle = makeMesh(`pack_buckle_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, 0.036 * S, 0.016 * S, 0.005 * S, 2, 2.4), matMetal, false);
            pBuckle.position.set(sgn * 0.068 * S, packY + 0.052 * S, packZ - 0.070 * S);
            trunk.upperTorsoHost.add(pBuckle);
        }

        const batGeo = makeLatheProfile([
            [0, -0.072 * S], [0.038 * S, -0.072 * S], [0.042 * S, -0.058 * S],
            [0.042 * S, 0.058 * S], [0.036 * S, 0.072 * S], [0, 0.072 * S]
        ], 14);
        const batCanister = markNamedPart(makeMesh('pack_battery_canister', batGeo, matSteel));
        batCanister.position.set(-0.135 * S, packY - 0.02 * S, packZ + 0.005 * S);
        trunk.upperTorsoHost.add(batCanister);
        batGeo.dispose();

        const batLed = makeMesh('pack_battery_led', makeRoundedBox(0.018 * S, 0.034 * S, 0.014 * S, 0.004 * S, 2, 2.4), matLamp, false);
        batLed.position.set(-0.135 * S, packY + 0.015 * S, packZ - 0.038 * S);
        trunk.upperTorsoHost.add(batLed);

        const ropePts = [];
        for (let i = 0; i <= 14; i++) {
            const a = (Math.PI * 2 * i) / 14;
            ropePts.push([0.088 * S * Math.cos(a), packY + 0.168 * S + 0.018 * S * Math.sin(a * 2), packZ + 0.042 * S * Math.sin(a)]);
        }
        const ropeGeo = makeTaperedTube(ropePts, 0.018 * S, 22, 8, { closed: true });
        trunk.upperTorsoHost.add(markNamedPart(makeMesh('pack_rope_coil', ropeGeo, matRope)));
        ropeGeo.dispose();

        const oreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)), 0.16);
        const oreChunk = markNamedPart(makeMesh('pack_ore_crystal', oreGeo, matLamp, false));
        oreChunk.scale.set(0.85, 1.35, 0.85);
        oreChunk.position.set(0.118 * S, packY + 0.045 * S, packZ - 0.012 * S);
        oreChunk.rotation.set(0.28, 0.42, -0.35);
        trunk.upperTorsoHost.add(oreChunk);
        oreGeo.dispose();
    } else {
        const backPatchPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, Math.PI, 0.006 * S);
        const backPatch = makeMesh('overalls_back_patch', makeRoundedBox(0.13 * S, 0.11 * S, 0.022 * S, 0.008 * S, 2, 2.4), matLeather);
        backPatch.position.set(backPatchPos[0], backPatchPos[1], backPatchPos[2]);
        trunk.torsoPivot.add(backPatch);
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.58, 0.08 * S, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tool']
    });

    addAutoCollider(animGroup, { name: 'col_miner_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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