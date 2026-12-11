// Asset: esports_gamer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl chibi esports gamer with zip hoodie, crossbody strap, sneakers & modular RGB headgear.
// Rig: biped_humanoid (lite_11 / standard_15), facial morphs, optional tier-3 tech pauldrons.

export const meta = {
    id: 'esports_gamer',
    name: 'Esports Vinyl Gamer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'gamer', 'esports', 'modern', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_cyber', options: ['neon_cyber', 'crimson_pro', 'pastel_streamer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        headgearStyle: { type: 'select', group: 'structure', default: 'rgb_headset', options: ['rgb_headset', 'cat_ear_headset', 'streamer_cap'] },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Neon Cyber Pro', values: { colorway: 'neon_cyber', accentColor: '', buildWidth: 1.0, headgearStyle: 'rgb_headset', pauldronsTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Casual Streamer', values: { colorway: 'pastel_streamer', accentColor: '', buildWidth: 0.88, headgearStyle: 'streamer_cap', pauldronsTier: 1, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson Captain', values: { colorway: 'crimson_pro', accentColor: '', buildWidth: 1.18, headgearStyle: 'rgb_headset', pauldronsTier: 3, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Late Night Raid', values: { colorway: 'neon_cyber', accentColor: '#00E5FF', buildWidth: 1.0, headgearStyle: 'cat_ear_headset', pauldronsTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cyber Neko Pro', values: { colorway: 'crimson_pro', accentColor: '#FF3B6B', buildWidth: 0.94, headgearStyle: 'cat_ear_headset', pauldronsTier: 3, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ergonomic_gaming_chair', 'rgb_mechanical_keyboard', 'pro_wireless_gamepad', 'streamer_desk_setup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neon_cyber', 'crimson_pro', 'pastel_streamer'], 'neon_cyber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const headgearStyle = pick(options.headgearStyle, ['rgb_headset', 'cat_ear_headset', 'streamer_cap'], 'rgb_headset');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, pauldronsTier, nightMode, scale: S });

    const PALETTES = {
        neon_cyber: { hoodie: '#2B3548', tee: '#1D222D', pants: '#343B46', trim: '#1F242E', metal: '#B8C4D0', skin: '#F4C6A8', hair: '#262A34', sole: '#EEF5FB', rgb: '#00E5FF' },
        crimson_pro: { hoodie: '#C93B4B', tee: '#232732', pants: '#2E333B', trim: '#1B1F27', metal: '#D4A24C', skin: '#F2C1A0', hair: '#2B2320', sole: '#FFF6E5', rgb: '#FF9E2C' },
        pastel_streamer: { hoodie: '#4A6FA5', tee: '#FFF6E5', pants: '#3D4556', trim: '#5A3A22', metal: '#B8C4D0', skin: '#F7CEB4', hair: '#3B2820', sole: '#EEF5FB', rgb: '#FF3B6B' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.neon_cyber;
    const rgbHex = resolveHex(accentColor, pal.rgb);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.048 * S,
        packW: 0.23 * S * buildWidth, packH: 0.27 * S, packD: 0.105 * S
    });

    const matSkin = makeMat('mat_gamer_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_gamer_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matHoodie = makeMat('mat_gamer_hoodie', 'cloth_accent', { color: pal.hoodie, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTee = makeMat('mat_gamer_tee', 'primary_surface', { color: pal.tee, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matPants = makeMat('mat_gamer_pants', 'primary_surface', { color: pal.pants, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_gamer_trim', 'secondary_trim', { color: pal.trim, roughness: 0.68, metalness: 0.05, microKind: 'leather' });
    const matSole = makeMat('mat_gamer_sole', 'secondary_trim', { color: pal.sole, roughness: 0.72, metalness: 0.02, microKind: 'rubber' });
    const matMetal = makeMat('mat_gamer_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_gamer_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matRgb = makeMat('mat_gamer_rgb', 'emissive_core', {
        color: rgbHex, roughness: 0.14, metalness: 0.12,
        emissive: rgbHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: rgbHex, dayEmissiveIntensity: 0.32, nightEmissive: rgbHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const chestBadgeDecal = makeCanvasDecal('decal_gamer_chest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = rgbHex;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.roundRect(w * 0.14, h * 0.18, w * 0.72, h * 0.64, w * 0.14);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GG', w * 0.5, h * 0.52, w * 0.62);
    }, { width: 256, height: 256, roughness: 0.45, metalness: 0.05, nightEmissive: rgbHex, nightEmissiveIntensity: 0.65, nightUseAccent: true });

    const backCrestDecal = makeCanvasDecal('decal_gamer_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = rgbHex;
        ctx.fillRect(w * 0.16, h * 0.16, w * 0.68, h * 0.08);
        ctx.fillRect(w * 0.24, h * 0.78, w * 0.52, h * 0.06);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(h * 0.42)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('01', w * 0.5, h * 0.50, w * 0.70);
    }, { width: 256, height: 256, roughness: 0.48, metalness: 0.04, nightEmissive: rgbHex, nightEmissiveIntensity: 0.55, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_cyber;
        const g = rHex(applied.accentColor, p.rgb);
        if (matByName.mat_gamer_hoodie) matByName.mat_gamer_hoodie.color.set(p.hoodie);
        if (matByName.mat_gamer_tee) matByName.mat_gamer_tee.color.set(p.tee);
        if (matByName.mat_gamer_pants) matByName.mat_gamer_pants.color.set(p.pants);
        if (matByName.mat_gamer_trim) matByName.mat_gamer_trim.color.set(p.trim);
        if (matByName.mat_gamer_metal) matByName.mat_gamer_metal.color.set(p.metal);
        if (matByName.mat_gamer_hair) matByName.mat_gamer_hair.color.set(p.hair);
        if (matByName.mat_gamer_sole) matByName.mat_gamer_sole.color.set(p.sole);
        if (matByName.mat_gamer_rgb) {
            matByName.mat_gamer_rgb.color.set(g);
            setDayEmissive(matByName.mat_gamer_rgb, g, 0.32);
            setNightEmissive(matByName.mat_gamer_rgb, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.32);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matPants);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const hipPouch = markNamedPart(makeMesh('hip_gadget_pouch', makeRoundedBox(0.056 * S, 0.088 * S, 0.072 * S, 0.014 * S, 2, 2.4), matTrim));
    hipPouch.position.set(pelvisW * 0.5 + 0.016 * S, 0.035 * S, 0.02 * S);
    trunk.hipsPivot.add(hipPouch);
    const pouchLed = makeMesh('hip_pouch_led', makeRoundedBox(0.012 * S, 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.2), matRgb, false);
    pouchLed.position.set(pelvisW * 0.5 + 0.042 * S, 0.052 * S, 0.032 * S);
    trunk.hipsPivot.add(pouchLed);

    const torsoMesh = markNamedPart(makeMesh('gamer_inner_tee', torsoSpec.makeTorsoGeo(), matTee));
    trunk.torsoPivot.add(torsoMesh);

    const hoodieGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.94, {
        clearance: 0.015 * S, thickness: 0.016 * S, openFrontDeg: 32, lapelFlare: 0.012 * S, hemFlare: 0.018 * S
    });
    const hoodieMesh = markNamedPart(makeMesh('gamer_zip_hoodie', hoodieGeo, matHoodie));
    trunk.torsoPivot.add(hoodieMesh);
    hoodieGeo.dispose();

    const hemRibGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, 0.08 * S, { overOuterGarment: true, thickness: 0.012 * S });
    trunk.torsoPivot.add(makeMesh('hoodie_hem_rib', hemRibGeo, matTrim));
    hemRibGeo.dispose();

    mountSurfaceDecal('decal_tee_crest', torsoMesh, chestBadgeDecal, [0.072 * S, 0.072 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.04 * S], conformToSurface: 'auto', parent: trunk.torsoPivot
    });

    for (const sgn of [-1, 1]) {
        const drawPts = [
            torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.86, sgn * 0.28, 0.004 * S),
            torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, sgn * 0.25, 0.009 * S),
            torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, sgn * 0.22, 0.008 * S)
        ];
        const stringMesh = makeMesh(`hoodie_drawstring_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(drawPts, [0.006 * S, 0.005 * S, 0.007 * S], 8, 6), matSole, false);
        trunk.torsoPivot.add(stringMesh);
    }

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [0.105 * S * buildWidth, L.torsoH * 0.93, 0.01 * S],
        [-L.torsoW * 0.48, 0.11 * S, 0.01 * S],
        { mode: 'cross_chest', clearance: 0.036 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('crossbody_tech_strap', strapGeo, matTrim)));
    strapGeo.dispose();

    const pinPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.76, -0.48, 0.005 * S);
    const chestPin = makeMesh('esports_chest_pin', makeRoundedBox(0.036 * S, 0.026 * S, 0.012 * S, 0.005 * S, 2, 2.4), matRgb, false);
    chestPin.position.set(pinPos[0], pinPos[1], pinPos[2]);
    chestPin.rotation.y = -0.45;
    trunk.torsoPivot.add(chestPin);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.102 * S, 0.024 * S], [0.092 * S, 0.052 * S], [0.068 * S, 0.056 * S], [0, 0.056 * S]
    ], 16);
    const collarMesh = makeMesh('hoodie_collar_rim', collarGeo, matHoodie);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.038 * S), -0.006 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const foldedHoodGeo = makeRoundedBox(0.22 * S * buildWidth, 0.085 * S, 0.115 * S, 0.034 * S, 2, 2.4, 0.92);
    const foldedHood = markNamedPart(makeMesh('hoodie_folded_hood', foldedHoodGeo, matHoodie));
    foldedHood.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.035 * S), -(L.torsoD * 0.5 + 0.045 * S));
    foldedHood.rotation.x = 0.28;
    trunk.upperTorsoHost.add(foldedHood);
    foldedHoodGeo.dispose();

    if (pauldronsTier === 1) {
        mountSurfaceDecal('decal_hoodie_back', hoodieMesh, backCrestDecal, [0.14 * S, 0.14 * S], {
            face: '-z', surfaceOffset: 0.0045, offsetUV: [0, -0.02 * S], conformToSurface: 'auto', parent: trunk.torsoPivot
        });
    } else {
        const packZ = -(L.torsoD * 0.5 + L.packD * 0.5 + 0.024 * S);
        const packY = trunk.toUpperTorsoY(L.torsoH * 0.52);
        const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.028 * S, 2, 2.4, 0.94), 0.10);
        const packMesh = markNamedPart(makeMesh('tech_gaming_pack', packGeo, matTrim));
        packMesh.position.set(0, packY, packZ);
        trunk.upperTorsoHost.add(packMesh);
        packGeo.dispose();

        const packFlap = makeMesh('tech_pack_flap', makeRoundedBox(L.packW * 0.86, 0.068 * S, L.packD * 0.72, 0.018 * S, 2, 2.3), matHoodie);
        packFlap.position.set(0, packY + L.packH * 0.34, packZ - L.packD * 0.22);
        trunk.upperTorsoHost.add(packFlap);

        const packRgb = makeMesh('tech_pack_rgb_bar', makeRoundedBox(L.packW * 0.68, 0.020 * S, 0.018 * S, 0.006 * S, 2, 2.4), matRgb, false);
        packRgb.position.set(0, packY + L.packH * 0.15, packZ - L.packD * 0.5 - 0.004 * S);
        trunk.upperTorsoHost.add(packRgb);

        mountSurfaceDecal('decal_pack_back', packMesh, backCrestDecal, [L.packW * 0.58, L.packW * 0.58], {
            face: '-z', surfaceOffset: 0.0045, offsetUV: [0, -0.032 * S], parent: trunk.upperTorsoHost
        });

        if (pauldronsTier >= 3) {
            const antPts = [
                [L.packW * 0.34, packY + L.packH * 0.38, packZ],
                [L.packW * 0.42, packY + L.packH * 0.74, packZ - 0.02 * S]
            ];
            trunk.upperTorsoHost.add(makeMesh('tech_pack_antenna', makeTaperedTube(antPts, [0.009 * S, 0.005 * S], 8, 8), matMetal));
            const antTip = makeMesh('tech_pack_antenna_tip', new THREE.SphereGeometry(0.011 * S, 8, 8), matRgb, false);
            antTip.position.set(antPts[1][0], antPts[1][1], antPts[1][2]);
            trunk.upperTorsoHost.add(antTip);
        }
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('gamer_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: rgbHex, highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        blushGeo.scale(1.4, 0.75, 0.35);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.001 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, {
        hasAhoge: headgearStyle !== 'streamer_cap',
        underHelmet: headgearStyle === 'streamer_cap'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'streamer_cap') {
        const capCfg = { style: 'dome_helm', crownExpand: 1.09, sideExpand: 1.07, backExpand: 1.09, bottomCutRatio: 0.14, wallThick: 0.012 * S };
        const capCrown = markNamedPart(makeMesh('streamer_cap_crown', makeHelmetShell(L.headH, capCfg), matHoodie));
        capCrown.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(capCrown);

        const brimAnchor = evalVinylHeadPoint(L.headH, 0, 18, 0.014 * S);
        const capBrim = makeMesh('streamer_cap_brim', makeRoundedBox(0.22 * S, 0.016 * S, 0.135 * S, 0.007 * S, 2, 2.3), matTrim);
        capBrim.position.set(0, L.headH * 0.46 + brimAnchor[1] + 0.004 * S, brimAnchor[2] + 0.056 * S);
        capBrim.rotation.x = -0.10;
        trunk.headPivot.add(capBrim);

        const capBtn = makeMesh('streamer_cap_button', new THREE.SphereGeometry(0.014 * S, 10, 8), matRgb, false);
        const crownTop = evalVinylHeadPoint(L.headH, 0, 90, 0.032 * S);
        capBtn.position.set(0, L.headH * 0.46 + crownTop[1], 0);
        trunk.headPivot.add(capBtn);

        for (const sgn of [-1, 1]) {
            const earPos = evalVinylHeadPoint(L.headH, sgn * 92, -6, 0.008 * S);
            const bud = makeMesh(`gaming_earbud_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.020 * S, 0.034 * S, 0.026 * S, 0.008 * S, 2, 2.3), matTrim);
            bud.position.set(earPos[0], L.headH * 0.46 + earPos[1], earPos[2]);
            trunk.headPivot.add(bud);
            const budLed = makeMesh(`earbud_led_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.007 * S, 8, 8), matRgb, false);
            budLed.position.set(earPos[0] + sgn * 0.010 * S, L.headH * 0.46 + earPos[1], earPos[2]);
            trunk.headPivot.add(budLed);
        }
    } else {
        const bandPts = [];
        for (let i = 0; i <= 10; i++) {
            const u = i / 10;
            const ang = (u - 0.5) * Math.PI;
            const az = ang >= 0 ? 90 : -90;
            const el = 90 - Math.abs(ang) * (180 / Math.PI);
            const pt = evalVinylHeadPoint(L.headH, az, Math.max(-4, el), 0.034 * S);
            bandPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.019 * S, 20, 10, { profile: 'strap', aspect: 0.45, widthHint: [0, 0, 1] });
        trunk.headPivot.add(markNamedPart(makeMesh('gaming_headset_band', bandGeo, matTrim)));
        bandGeo.dispose();

        const rCup = 0.072 * S;
        const cupGeo = makeLatheProfile([
            [0, 0], [rCup * 0.96, 0], [rCup, 0.018 * S], [rCup * 0.92, 0.044 * S], [rCup * 0.68, 0.056 * S], [0, 0.056 * S]
        ], 18);
        const rgbRingGeo = makeLatheProfile([
            [rCup * 0.62, 0.042 * S], [rCup * 0.84, 0.042 * S], [rCup * 0.82, 0.052 * S], [rCup * 0.62, 0.052 * S]
        ], 18);

        for (const sgn of [-1, 1]) {
            const earPos = evalVinylHeadPoint(L.headH, sgn * 92, -4, 0.008 * S);
            const cup = markNamedPart(makeMesh(`headset_earcup_${sgn > 0 ? 'l' : 'r'}`, cupGeo, matTrim));
            cup.position.set(earPos[0], L.headH * 0.46 + earPos[1], earPos[2]);
            cup.rotation.z = -sgn * Math.PI * 0.5;
            trunk.headPivot.add(cup);

            const ring = makeMesh(`headset_rgb_ring_${sgn > 0 ? 'l' : 'r'}`, rgbRingGeo, matRgb, false);
            ring.position.set(earPos[0], L.headH * 0.46 + earPos[1], earPos[2]);
            ring.rotation.z = -sgn * Math.PI * 0.5;
            trunk.headPivot.add(ring);
        }
        cupGeo.dispose();
        rgbRingGeo.dispose();

        const leftEar = evalVinylHeadPoint(L.headH, 92, -10, 0.044 * S);
        const micStart = [leftEar[0], L.headH * 0.46 + leftEar[1], leftEar[2] + 0.018 * S];
        const micMid = [leftEar[0] * 0.72, L.headH * 0.46 + leftEar[1] - 0.032 * S, L.headRz + 0.045 * S];
        const micEnd = [0.056 * S, L.headH * 0.46 - 0.056 * S, L.headRz + 0.058 * S];
        trunk.headPivot.add(makeMesh('headset_mic_boom', makeTaperedTube([micStart, micMid, micEnd], [0.008 * S, 0.006 * S, 0.006 * S], 12, 8), matMetal));
        const micTip = makeMesh('headset_mic_tip', makeRoundedBox(0.020 * S, 0.018 * S, 0.028 * S, 0.007 * S, 2, 2.3), matTrim, false);
        micTip.position.set(micEnd[0], micEnd[1], micEnd[2]);
        trunk.headPivot.add(micTip);

        if (headgearStyle === 'cat_ear_headset') {
            const catEarGeo = makeLatheProfile([
                [0, 0], [0.042 * S, 0], [0.036 * S, 0.036 * S], [0.018 * S, 0.072 * S], [0, 0.086 * S]
            ], 8, [1.0, 1.0, 0.55]);
            const catGlowGeo = makeLatheProfile([
                [0, 0.012 * S], [0.024 * S, 0.012 * S], [0.012 * S, 0.056 * S], [0, 0.064 * S]
            ], 8, [1.0, 1.0, 0.45]);
            for (const sgn of [-1, 1]) {
                const earMount = evalVinylHeadPoint(L.headH, sgn * 90, 56, 0.036 * S);
                const catEar = markNamedPart(makeMesh(`cat_ear_${sgn > 0 ? 'l' : 'r'}`, catEarGeo, matTrim));
                catEar.position.set(earMount[0], L.headH * 0.46 + earMount[1], earMount[2]);
                catEar.rotation.z = -sgn * 0.46;
                trunk.headPivot.add(catEar);

                const catGlow = makeMesh(`cat_ear_glow_${sgn > 0 ? 'l' : 'r'}`, catGlowGeo, matRgb, false);
                catGlow.position.set(earMount[0], L.headH * 0.46 + earMount[1], earMount[2] + 0.010 * S);
                catGlow.rotation.z = -sgn * 0.46;
                trunk.headPivot.add(catGlow);
            }
            catEarGeo.dispose();
            catGlowGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matHoodie, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, makeConformedLimbCuff(arm, {
            clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.005 * S
        }), matTrim));

        if (side === 'l') {
            const watch = makeMesh('gamer_smartwatch_l', makeRoundedBox(0.022 * S, 0.036 * S, 0.032 * S, 0.006 * S, 2, 2.3), matRgb, false);
            watch.position.set(0.048 * S, -L.lowerArmLen * 0.72, 0.008 * S);
            arm.lowerAttachFrame.add(watch);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 3) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.035 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.135 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.13 * S, 0.022 * S, 2.6 / Math.max(0.05, pW), 1.3 / Math.max(0.05, 0.13 * S), { oval: 0.74 }), 0.12);
            const pMesh = makeMesh(`tech_pauldron_${side}`, pGeo, matMetal);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrim = makeMesh(`tech_pauldron_rgb_${side}`, makeRoundedBox(0.044 * S, 0.012 * S, 0.068 * S, 0.004 * S, 2, 2.2), matRgb, false);
            pTrim.position.set(sgn * (pW * 0.42), 0.036 * S, 0);
            pTrim.rotation.z = -sgn * 0.38;
            pPivot.add(pTrim);
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matPants, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        leg.lowerAttachFrame.add(makeMesh(`jogger_cuff_${side}`, makeConformedLimbCuff(leg, {
            yStartFrac: 0.48, yEndFrac: 0.72, clearance: 0.013 * S, flareTop: 0.006 * S, flareBot: 0.004 * S
        }), matTrim));

        const kneePatch = makeMesh(`knee_patch_${side}`, makeRoundedBox(0.062 * S, 0.058 * S, 0.024 * S, 0.010 * S, 2, 2.4), matTrim);
        kneePatch.position.set(0, -0.025 * S, 0.054 * S);
        leg.lowerAttachFrame.add(kneePatch);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matHoodie, sole: matSole, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.58), -(L.torsoD * 0.52 + (pauldronsTier >= 2 ? L.packD + 0.024 * S : 0))], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.04 * S, 0.035 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_gamer_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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