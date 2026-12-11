// Asset: phantom_opera_maestro | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Opera Maestro with Asymmetric Porcelain Half-Mask, Velvet Tailcoat, & Baroque Epaulettes
export const meta = {
    id: 'phantom_opera_maestro',
    name: 'Phantom Opera Maestro with Asymmetric Half-Mask',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'phantom', 'opera', 'maestro', 'victorian', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_velvet', options: ['crimson_velvet', 'midnight_phantom', 'gilded_baroque'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'top_hat', options: ['top_hat', 'opera_crown', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Phantom Maestro', values: { colorway: 'crimson_velvet', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'top_hat', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Chamber Virtuoso', values: { colorway: 'crimson_velvet', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Impresario', values: { colorway: 'gilded_baroque', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'top_hat', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Midnight Aria', values: { colorway: 'midnight_phantom', accentColor: '#FF3B6B', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'opera_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unmasked Encore', values: { colorway: 'midnight_phantom', accentColor: '#00E5FF', buildWidth: 0.96, pauldronsTier: 3, headgearStyle: 'none', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['maestro_conductor_baton', 'phantom_opera_violin', 'baroque_stage_candelabra', 'grand_opera_organ'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeCurvedPatch, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_velvet', 'midnight_phantom', 'gilded_baroque'], 'crimson_velvet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['top_hat', 'opera_crown', 'none'], 'top_hat');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_velvet: { coat: '#262432', lining: '#B82538', shirt: '#F6F0E6', leather: '#28232B', gold: '#D9A84E', mask: '#FAF5EC', skin: '#F4CEB8', hair: '#262A34', gem: '#FF3B6B' },
        midnight_phantom: { coat: '#1E2538', lining: '#3558B5', shirt: '#EEF2F8', leather: '#20242E', gold: '#C4CFD9', mask: '#F4F7FC', skin: '#F0CAB4', hair: '#232732', gem: '#00E5FF' },
        gilded_baroque: { coat: '#3B1E2A', lining: '#C9483B', shirt: '#FFF6E8', leather: '#33221C', gold: '#E8BD5A', mask: '#FDF6E9', skin: '#F5CCA8', hair: '#3B2820', gem: '#FF9E2C' }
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
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_maestro_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matMask = makeMat('mat_maestro_mask', 'primary_surface', { color: pal.mask, roughness: 0.14, metalness: 0.06, clearcoat: 0.65, clearcoatRoughness: 0.12 });
    const matCoat = makeMat('mat_maestro_coat', 'cloth_accent', { color: pal.coat, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLining = makeMat('mat_maestro_lining', 'cloth_accent', { color: pal.lining, roughness: 0.56, metalness: 0.04, microKind: 'cloth_fold' });
    const matShirt = makeMat('mat_maestro_shirt', 'secondary_trim', { color: pal.shirt, roughness: 0.78, metalness: 0.02, microKind: 'cloth' });
    const matLeather = makeMat('mat_maestro_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matGold = makeMat('mat_maestro_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_maestro_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matBlush = makeMat('mat_maestro_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.52, metalness: 0.0 });
    const matGem = makeMat('mat_maestro_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_maestro_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#241B29';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.042;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.52, h * 0.22);
        ctx.bezierCurveTo(w * 0.68, h * 0.26, w * 0.64, h * 0.46, w * 0.46, h * 0.50);
        ctx.bezierCurveTo(w * 0.34, h * 0.54, w * 0.36, h * 0.72, w * 0.52, h * 0.72);
        ctx.bezierCurveTo(w * 0.64, h * 0.72, w * 0.64, h * 0.58, w * 0.52, h * 0.56);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.18);
        ctx.lineTo(w * 0.50, h * 0.80);
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(w * 0.46, h * 0.80, w * 0.045, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.28 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_velvet;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_maestro_coat) matByName.mat_maestro_coat.color.set(p.coat);
        if (matByName.mat_maestro_lining) matByName.mat_maestro_lining.color.set(p.lining);
        if (matByName.mat_maestro_shirt) matByName.mat_maestro_shirt.color.set(p.shirt);
        if (matByName.mat_maestro_leather) matByName.mat_maestro_leather.color.set(p.leather);
        if (matByName.mat_maestro_gold) matByName.mat_maestro_gold.color.set(p.gold);
        if (matByName.mat_maestro_mask) matByName.mat_maestro_mask.color.set(p.mask);
        if (matByName.mat_maestro_hair) matByName.mat_maestro_hair.color.set(p.hair);
        if (matByName.mat_maestro_gem) {
            matByName.mat_maestro_gem.color.set(g);
            setDayEmissive(matByName.mat_maestro_gem, g, 0.22);
            setNightEmissive(matByName.mat_maestro_gem, g, 1.40);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matCoat);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('maestro_waistcoat', torsoSpec.makeTorsoGeo(), matLining));
    trunk.torsoPivot.add(torsoMesh);

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 50, lapelFlare: 0.020 * S, hemFlare: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('maestro_tailcoat', coatGeo, matCoat)));
    coatGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.014 * S });
    trunk.torsoPivot.add(makeMesh('maestro_cummerbund', beltGeo, matLining));
    beltGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const bY = (0.18 + i * 0.072) * S;
        const bPos = torsoSpec.evalSurfaceAt(bY, 0, 0.008 * S);
        const btn = makeMesh(`waistcoat_button_${i}`, new THREE.SphereGeometry(0.012 * S, 8, 6), matGold, false);
        btn.position.set(bPos[0], bPos[1], bPos[2]);
        trunk.torsoPivot.add(btn);
    }

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 0, 0.002 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.046 * S, 0.020 * S, 0.008 * S, 2, 2.4), 0.12);
    const buckle = makeMesh('cummerbund_clasp', buckleGeo, matGold, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const backCinchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, Math.PI, 0.002 * S);
    const backMedallionGeo = makeLatheProfile([
        [0, -0.010 * S], [0.044 * S, -0.010 * S], [0.048 * S, 0], [0.042 * S, 0.010 * S], [0, 0.010 * S]
    ], 16);
    const backMedallion = makeMesh('back_opera_medallion', backMedallionGeo, matGold);
    backMedallion.rotation.x = -Math.PI * 0.5;
    backMedallion.position.set(backCinchPos[0], backCinchPos[1], backCinchPos[2] - 0.004 * S);
    trunk.torsoPivot.add(backMedallion);
    backMedallionGeo.dispose();
    mountSurfaceDecal('back_crest_decal', backMedallion, matCrestDecal, [0.076 * S, 0.076 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: backMedallion
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const flapGeo = makeCurvedPatch(0.115 * S, 0.30 * S, 0.014 * S, 1.4, -0.8, { oval: 0.25 });
        const flap = makeMesh(`coattail_${side}`, flapGeo, matCoat);
        flap.position.set(sgn * 0.068 * S, -0.095 * S, -(pelvisD * 0.5 + 0.018 * S));
        flap.rotation.set(0.16, sgn * 0.14, sgn * 0.06);
        trunk.hipsPivot.add(flap);
        flapGeo.dispose();
    }

    const sashGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.88, L.torsoD * 0.24],
        [-L.torsoW * 0.42, 0.10 * S, L.torsoD * 0.18],
        { inBackMountSpace: false, clearance: 0.022 * S, strapWidth: 0.038 * S, strapThick: 0.009 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('opera_silk_sash', sashGeo, matLining)));
    sashGeo.dispose();

    const rosePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.46, 0.005 * S);
    const roseBaseGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0.002 * S], [0.030 * S, 0.014 * S], [0.018 * S, 0.022 * S], [0, 0.016 * S]
    ], 12);
    const roseBrooch = markNamedPart(makeMesh('lapel_rose_brooch', roseBaseGeo, matGold));
    roseBrooch.position.set(rosePos[0], trunk.toUpperTorsoY(rosePos[1]), rosePos[2]);
    roseBrooch.rotation.set(Math.PI * 0.42, 0, -0.35);
    trunk.upperTorsoHost.add(roseBrooch);
    roseBaseGeo.dispose();

    const roseGem = makeMesh('lapel_rose_gem', new THREE.OctahedronGeometry(0.015 * S, 1), matGem, false);
    roseGem.position.set(0, 0.016 * S, 0);
    roseBrooch.add(roseGem);

    const fobStart = torsoSpec.evalOuterSurfaceAt(0.10 * S, -0.22, 0.006 * S);
    const fobMid = torsoSpec.evalOuterSurfaceAt(0.055 * S, -0.68, 0.014 * S);
    const fobEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -1.10, 0.006 * S);
    const watchChainGeo = makeTaperedTube([fobStart, fobMid, fobEnd], 0.0055 * S, 14, 6);
    trunk.torsoPivot.add(makeMesh('pocket_watch_chain', watchChainGeo, matGold, false));
    watchChainGeo.dispose();

    const fobGeo = makeLatheProfile([[0, -0.007 * S], [0.020 * S, -0.007 * S], [0.022 * S, 0], [0.020 * S, 0.007 * S], [0, 0.007 * S]], 12);
    const fobMesh = makeMesh('pocket_watch_fob', fobGeo, matGold, false);
    fobMesh.position.set(fobEnd[0], fobEnd[1] - 0.022 * S, fobEnd[2]);
    fobMesh.rotation.z = Math.PI * 0.5;
    trunk.torsoPivot.add(fobMesh);
    fobGeo.dispose();

    const rNeck = 0.058 * S;
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(rNeck * 0.95, rNeck * 1.06, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.088 * S, 0.024 * S], [0.098 * S, 0.068 * S],
        [0.086 * S, 0.072 * S], [0.070 * S, 0.032 * S], [0.062 * S, 0.004 * S], [0, 0.004 * S]
    ], 18);
    const collarMesh = markNamedPart(makeMesh('opera_high_collar', collarGeo, matCoat));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), -0.008 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const cravatGeo = makeRoundedBox(0.072 * S, 0.115 * S, 0.034 * S, 0.014 * S, 2, 2.2, 0.72);
    const cravatMesh = markNamedPart(makeMesh('silk_cravat', cravatGeo, matShirt));
    cravatMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.048 * S), L.torsoD * 0.44);
    trunk.upperTorsoHost.add(cravatMesh);
    cravatGeo.dispose();

    const cravatPin = makeMesh('cravat_gem_pin', new THREE.OctahedronGeometry(0.014 * S, 1), matGem, false);
    cravatPin.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.016 * S), L.torsoD * 0.51);
    trunk.upperTorsoHost.add(cravatPin);

    const headMesh = markNamedPart(makeMesh('maestro_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.022 * S, 8, 6), matBlush, false);
        blushMesh.scale.set(1.35, 0.72, 0.35);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -15, normalOffset: 0.001 * S });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    const maskGroup = new THREE.Group();
    maskGroup.name = 'phantom_half_mask_group';
    maskGroup.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(maskGroup);

    const browPts = [
        evalVinylHeadPoint(L.headH, 5, 14, 0.013 * S),
        evalVinylHeadPoint(L.headH, -8, 22, 0.015 * S),
        evalVinylHeadPoint(L.headH, -24, 24, 0.016 * S),
        evalVinylHeadPoint(L.headH, -42, 20, 0.015 * S),
        evalVinylHeadPoint(L.headH, -58, 12, 0.012 * S)
    ];
    const maskBrowGeo = makeTaperedTube(browPts, [0.022 * S, 0.036 * S, 0.044 * S, 0.036 * S, 0.020 * S], 18, 10, {
        profile: 'strap', aspect: 0.26, normalHint: [0, 1, 0]
    });
    maskGroup.add(markNamedPart(makeMesh('phantom_mask_brow', maskBrowGeo, matMask)));
    maskBrowGeo.dispose();

    const cheekPts = [
        evalVinylHeadPoint(L.headH, 4, -2, 0.013 * S),
        evalVinylHeadPoint(L.headH, -10, -14, 0.015 * S),
        evalVinylHeadPoint(L.headH, -26, -18, 0.016 * S),
        evalVinylHeadPoint(L.headH, -44, -12, 0.015 * S),
        evalVinylHeadPoint(L.headH, -58, 4, 0.012 * S)
    ];
    const maskCheekGeo = makeTaperedTube(cheekPts, [0.018 * S, 0.028 * S, 0.034 * S, 0.032 * S, 0.020 * S], 18, 10, {
        profile: 'strap', aspect: 0.26, normalHint: [0, 1, 0]
    });
    maskGroup.add(markNamedPart(makeMesh('phantom_mask_cheek', maskCheekGeo, matMask)));
    maskCheekGeo.dispose();

    const bridgePts = [
        evalVinylHeadPoint(L.headH, 3, -6, 0.014 * S),
        evalVinylHeadPoint(L.headH, 3, 6, 0.015 * S),
        evalVinylHeadPoint(L.headH, 2, 20, 0.014 * S)
    ];
    const maskBridgeGeo = makeTaperedTube(bridgePts, [0.016 * S, 0.020 * S, 0.018 * S], 10, 8, {
        profile: 'd_trim', aspect: 0.45, normalHint: [1, 0, 0]
    });
    maskGroup.add(makeMesh('phantom_mask_bridge', maskBridgeGeo, matMask));
    maskBridgeGeo.dispose();

    const templePts = [
        evalVinylHeadPoint(L.headH, -52, -14, 0.014 * S),
        evalVinylHeadPoint(L.headH, -55, 2, 0.015 * S),
        evalVinylHeadPoint(L.headH, -54, 18, 0.014 * S)
    ];
    const maskTempleGeo = makeTaperedTube(templePts, [0.020 * S, 0.024 * S, 0.020 * S], 10, 8, {
        profile: 'd_trim', aspect: 0.45, normalHint: [0, 0, 1]
    });
    maskGroup.add(makeMesh('phantom_mask_temple', maskTempleGeo, matMask));
    maskTempleGeo.dispose();

    const filigreePts = [
        evalVinylHeadPoint(L.headH, 6, 22, 0.018 * S),
        evalVinylHeadPoint(L.headH, -12, 30, 0.020 * S),
        evalVinylHeadPoint(L.headH, -32, 28, 0.020 * S),
        evalVinylHeadPoint(L.headH, -52, 20, 0.019 * S)
    ];
    const filigreeGeo = makeTaperedTube(filigreePts, [0.005 * S, 0.007 * S, 0.007 * S, 0.005 * S], 14, 6);
    maskGroup.add(makeMesh('phantom_mask_filigree', filigreeGeo, matGold, false));
    filigreeGeo.dispose();

    const templeGemPos = evalVinylHeadPoint(L.headH, -54, 14, 0.020 * S);
    const templeGem = makeMesh('phantom_mask_gem', new THREE.OctahedronGeometry(0.013 * S, 1), matGem, false);
    templeGem.position.set(templeGemPos[0], templeGemPos[1], templeGemPos[2]);
    maskGroup.add(templeGem);

    const strapPts = [
        evalVinylHeadPoint(L.headH, -58, 10, 0.010 * S),
        evalVinylHeadPoint(L.headH, -96, 8, 0.012 * S),
        evalVinylHeadPoint(L.headH, -142, 4, 0.014 * S),
        evalVinylHeadPoint(L.headH, 180, 2, 0.014 * S),
        evalVinylHeadPoint(L.headH, 134, 4, 0.014 * S),
        evalVinylHeadPoint(L.headH, 92, 8, 0.012 * S)
    ];
    const maskStrapGeo = makeTaperedTube(strapPts, 0.0065 * S, 20, 6, { profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0] });
    maskGroup.add(makeMesh('phantom_mask_strap', maskStrapGeo, matLining, false));
    maskStrapGeo.dispose();

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        underHelmet: headgearStyle !== 'none', partXRatio: 0.28
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'top_hat') {
        const hatGroup = new THREE.Group();
        hatGroup.name = 'opera_top_hat_group';
        hatGroup.position.set(0.014 * S, L.headH * 0.85, -0.006 * S);
        hatGroup.rotation.set(-0.06, 0.08, -0.12);
        trunk.headPivot.add(hatGroup);

        const hatGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0.010 * S], [0.285 * S, 0.022 * S], [0.280 * S, 0.036 * S],
            [0.195 * S, 0.026 * S], [0.184 * S, 0.040 * S], [0.172 * S, 0.135 * S],
            [0.196 * S, 0.255 * S], [0.188 * S, 0.268 * S], [0, 0.272 * S]
        ], 24);
        hatGroup.add(markNamedPart(makeMesh('opera_top_hat', hatGeo, matCoat)));
        hatGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0, 0.036 * S], [0.194 * S, 0.036 * S], [0.192 * S, 0.082 * S], [0, 0.082 * S]
        ], 22);
        hatGroup.add(makeMesh('top_hat_ribbon', bandGeo, matLining));
        bandGeo.dispose();

        const hatBuckleGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.016 * S, 0.005 * S, 2, 2.2);
        const hatBuckle = makeMesh('top_hat_buckle', hatBuckleGeo, matGold, false);
        hatBuckle.position.set(0.140 * S, 0.058 * S, 0.132 * S);
        hatBuckle.rotation.y = Math.PI * 0.25;
        hatGroup.add(hatBuckle);
        hatBuckleGeo.dispose();
    } else if (headgearStyle === 'opera_crown') {
        const crownGroup = new THREE.Group();
        crownGroup.name = 'opera_crown_group';
        crownGroup.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(crownGroup);

        const archPts = [
            evalVinylHeadPoint(L.headH, -76, 36, 0.018 * S),
            evalVinylHeadPoint(L.headH, -40, 48, 0.022 * S),
            evalVinylHeadPoint(L.headH, 0, 56, 0.026 * S),
            evalVinylHeadPoint(L.headH, 40, 48, 0.022 * S),
            evalVinylHeadPoint(L.headH, 76, 36, 0.018 * S)
        ];
        const crownArchGeo = makeTaperedTube(archPts, [0.009 * S, 0.014 * S, 0.022 * S, 0.014 * S, 0.009 * S], 18, 8, {
            profile: 'd_trim', aspect: 0.55, normalHint: [0, 1, 0]
        });
        crownGroup.add(markNamedPart(makeMesh('opera_diadem_band', crownArchGeo, matGold)));
        crownArchGeo.dispose();

        const crownCenter = evalVinylHeadPoint(L.headH, 0, 58, 0.030 * S);
        const crownGem = makeMesh('opera_diadem_gem', new THREE.OctahedronGeometry(0.022 * S, 1), matGem, false);
        crownGem.position.set(crownCenter[0], crownCenter[1] + 0.018 * S, crownCenter[2]);
        crownGroup.add(crownGem);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCoat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.42, yEndFrac: 0.84, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.012 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matLining));
        cuffGeo.dispose();

        const ruffleGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.78, yEndFrac: 0.96, clearance: 0.010 * S, flareTop: 0.004 * S, flareBot: 0.016 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_ruffle_${side}`, ruffleGeo, matShirt));
        ruffleGeo.dispose();

        const cufflink = makeMesh(`cufflink_${side}`, new THREE.SphereGeometry(0.010 * S, 8, 6), matGold, false);
        cufflink.position.set(sgn * 0.054 * S, -L.lowerArmLen * 0.74, 0.012 * S);
        arm.lowerAttachFrame.add(cufflink);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matShirt, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.118 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.125 * S, 0.020 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.125 * S), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`epaulette_${side}`, pGeo, matGold));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.38);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            for (let t = -1; t <= 1; t++) {
                const tasselGeo = new THREE.CylinderGeometry(0.006 * S, 0.009 * S, 0.048 * S, 6);
                const tassel = makeMesh(`epaulette_tassel_${side}_${t + 1}`, tasselGeo, matGold, false);
                tassel.position.set(sgn * (pW * 0.78), -0.026 * S, t * 0.026 * S);
                pPivot.add(tassel);
                tasselGeo.dispose();
            }

            if (pauldronsTier >= 3) {
                const tier2Geo = makeCurvedPatch(pW * 1.18, 0.14 * S, 0.016 * S, 2.2 / Math.max(0.05, pW), 1.2 / Math.max(0.05, 0.14 * S), { oval: 0.65 });
                const tier2 = makeMesh(`epaulette_mantle_${side}`, tier2Geo, matLining);
                tier2.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
                tier2.position.set(sgn * (pW * 0.40), 0.004 * S, 0);
                pPivot.add(tier2);
                tier2Geo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matCoat, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matGold
        }, { leg, soleH: L.soleH, scale: S, hasBuckle: true, hasToeCap: true });
    }

    if (pauldronsTier >= 2) {
        buildHumanoidCape(torsoSpec, trunk, matCoat, {
            scale: S, style: 'full_cape', length: 0.72 * S, flareZ: -0.11 * S, claspMat: matGold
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
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.06 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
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