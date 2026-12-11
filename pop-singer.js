// Asset: pop_singer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Pop Singer Idol with cropped stage jacket, pleated idol skirt,
// star-highlight eyes, asymmetric strap/headgear, and IEM back-pack focal detail.

export const meta = {
    id: 'pop_singer',
    name: 'Pop Singer Idol',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'pop_singer', 'idol', 'music', 'stage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_magenta', options: ['neon_magenta', 'cyber_cyan', 'golden_encore'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.98, min: 0.88, max: 1.14, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'headset_mic', options: ['headset_mic', 'star_tiara', 'cat_headphones'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Neon Stage Idol', values: { colorway: 'neon_magenta', accentColor: '', buildWidth: 0.98, pauldronsTier: 2, headgearStyle: 'headset_mic', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Acoustic Rehearsal', values: { colorway: 'neon_magenta', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'headset_mic', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Encore Diva', values: { colorway: 'golden_encore', accentColor: '', buildWidth: 1.12, pauldronsTier: 3, headgearStyle: 'star_tiara', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Cyber Night Live', values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', buildWidth: 0.98, pauldronsTier: 3, headgearStyle: 'cat_headphones', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Studio DJ Pop', values: { colorway: 'golden_encore', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'cat_headphones', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stage_wireless_microphone', 'concert_light_truss', 'keytar_synth_guitar', 'backstage_vanity_mirror'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight, makeVinylHead,
        mountPivotAtLocal, evalVinylHeadPoint, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neon_magenta', 'cyber_cyan', 'golden_encore'], 'neon_magenta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.14, 0.98);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['headset_mic', 'star_tiara', 'cat_headphones'], 'headset_mic');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        neon_magenta: {
            jacket: '#D93878', trim: '#282C3A', cream: '#F7F2FA', metal: '#E6B84C',
            skin: '#F6CCB2', hair: '#3A294F', glow: '#FF3B9A', blush: '#FF8A80'
        },
        cyber_cyan: {
            jacket: '#2456A8', trim: '#1E2433', cream: '#EEF6FF', metal: '#C4D2E0',
            skin: '#F4C8AE', hair: '#24344D', glow: '#00E5FF', blush: '#FF8A80'
        },
        golden_encore: {
            jacket: '#C93B4B', trim: '#32242B', cream: '#FFF6E5', metal: '#E8BD54',
            skin: '#F5C7AA', hair: '#4A2B24', glow: '#FF9E2C', blush: '#FF8A80'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.neon_magenta;
    const glowHex = resolveHex(accentColor, pal.glow);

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
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.19 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.048 * S,
        skirtTopR: 0.155 * S * buildWidth,
        skirtBotR: 0.235 * S * buildWidth,
        skirtH: 0.19 * S
    });

    const matSkin = makeMat('mat_singer_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_singer_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.0 });
    const matJacket = makeMat('mat_singer_jacket', 'cloth_accent', { color: pal.jacket, roughness: 0.74, metalness: 0.04, microKind: 'cloth_fold' });
    const matCream = makeMat('mat_singer_cream', 'primary_surface', { color: pal.cream, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_singer_leather', 'secondary_trim', { color: pal.trim, roughness: 0.68, metalness: 0.05, microKind: 'leather' });
    const matMetal = makeMat('mat_singer_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_singer_hair', 'primary_surface', { color: pal.hair, roughness: 0.45, metalness: 0.04, aoBottom: 0.72 });
    const matGlow = makeMat('mat_singer_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matChestBadge = makeCanvasDecal('mat_singer_badge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#222634';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = (i * Math.PI) / 5 - Math.PI * 0.5;
            const rad = i % 2 === 0 ? w * 0.30 : w * 0.13;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_magenta;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_singer_jacket) matByName.mat_singer_jacket.color.set(p.jacket);
        if (matByName.mat_singer_cream) matByName.mat_singer_cream.color.set(p.cream);
        if (matByName.mat_singer_leather) matByName.mat_singer_leather.color.set(p.trim);
        if (matByName.mat_singer_metal) matByName.mat_singer_metal.color.set(p.metal);
        if (matByName.mat_singer_hair) matByName.mat_singer_hair.color.set(p.hair);
        if (matByName.mat_singer_glow) {
            matByName.mat_singer_glow.color.set(g);
            setDayEmissive(matByName.mat_singer_glow, g, 0.32);
            setNightEmissive(matByName.mat_singer_glow, g, 1.45);
        }
        if (matByName.mat_singer_badge) {
            setNightEmissive(matByName.mat_singer_badge, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // ---- Pelvis & Flared Pleated Idol Skirt ----
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.066 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.13 * S, Math.max(hipSlice.rz * 2, 0.195 * S), 0.04 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_shorts', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const skirtGeo = makeLatheProfile([
        [0, 0.095 * S],
        [L.skirtTopR * 0.96, 0.095 * S],
        [L.skirtTopR * 1.04, 0.055 * S],
        [L.skirtBotR * 0.88, -0.025 * S],
        [L.skirtBotR, -0.095 * S],
        [L.skirtBotR * 0.86, -0.095 * S],
        [0, -0.045 * S]
    ], 24, [1.0, 1.0, 0.88]);
    const skirtMesh = markNamedPart(makeMesh('stage_skirt_outer', skirtGeo, matJacket));
    skirtMesh.position.set(0, 0.015 * S, 0);
    trunk.hipsPivot.add(skirtMesh);
    skirtGeo.dispose();

    const underskirtGeo = makeLatheProfile([
        [0, 0.02 * S],
        [L.skirtBotR * 0.86, -0.08 * S],
        [L.skirtBotR * 0.94, -0.112 * S],
        [L.skirtBotR * 0.80, -0.112 * S],
        [0, -0.055 * S]
    ], 20, [1.0, 1.0, 0.88]);
    const underskirtMesh = makeMesh('stage_skirt_frill', underskirtGeo, matCream);
    underskirtMesh.position.set(0, 0.015 * S, 0);
    trunk.hipsPivot.add(underskirtMesh);
    underskirtGeo.dispose();

    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const pleatGeo = makeRoundedBox(0.024 * S, 0.16 * S, 0.022 * S, 0.006 * S, 2, 2.3, 0.72);
        const pleat = makeMesh(`skirt_pleat_${i + 1}`, pleatGeo, i % 2 === 0 ? matJacket : matLeather);
        const pr = (L.skirtTopR + L.skirtBotR) * 0.49;
        pleat.position.set(Math.sin(ang) * pr, -0.005 * S, Math.cos(ang) * pr * 0.88);
        pleat.rotation.set(-0.24 * Math.cos(ang), ang, 0.24 * Math.sin(ang));
        trunk.hipsPivot.add(pleat);
        pleatGeo.dispose();
    }

    // ---- Torso, Cropped Stage Jacket, Asymmetric Strap & Back IEM Pack ----
    const torsoMesh = markNamedPart(makeMesh('singer_torso_top', torsoSpec.makeTorsoGeo(), matCream));
    trunk.torsoPivot.add(torsoMesh);

    const jacketGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.24, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 52, lapelFlare: 0.018 * S, hemFlare: 0.012 * S
    });
    const jacketMesh = markNamedPart(makeMesh('stage_jacket', jacketGeo, matJacket));
    trunk.torsoPivot.add(jacketMesh);
    jacketGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('stage_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 0.14, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, 0.022 * S, 0.008 * S, 2, 2.5), 0.12);
    const buckle = makeMesh('stage_belt_buckle', buckleGeo, matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    buckle.rotation.y = 0.14;
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.026 * S, 0.024 * S, 0.012 * S, 0.005 * S, 2, 2.6);
    const buckleGem = makeMesh('stage_belt_gem', buckleGemGeo, matGlow, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.01 * S);
    buckleGem.rotation.y = 0.14;
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const hipChainPts = [
        torsoSpec.evalOuterSurfaceAt(0.075 * S, 0.55, 0.012 * S),
        torsoSpec.evalOuterSurfaceAt(0.015 * S, 1.05, 0.024 * S),
        torsoSpec.evalOuterSurfaceAt(0.075 * S, 1.55, 0.012 * S)
    ];
    const hipChainGeo = makeTaperedTube(hipChainPts, 0.009 * S, 12, 8);
    trunk.torsoPivot.add(makeMesh('hip_chain_l', hipChainGeo, matMetal));
    hipChainGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.62, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.78, 0.008 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.032 * S, strapThick: 0.01 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('stage_glitter_strap', strapGeo, matMetal)));
    strapGeo.dispose();

    mountSurfaceDecal('chest_star_badge', torsoMesh, matChestBadge, [0.068 * S, 0.068 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, offsetUV: [0, 0.065 * S], conformToSurface: 'auto', parent: trunk.torsoPivot
    });

    // Back-view focal anchors: Wireless IEM transceiver pack + satin stage bow
    const iemPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, Math.PI - 0.22, 0.018 * S);
    const iemPackGeo = makeRoundedBox(0.068 * S, 0.088 * S, 0.034 * S, 0.009 * S, 2, 2.4);
    const iemPack = markNamedPart(makeMesh('back_iem_pack', iemPackGeo, matLeather));
    iemPack.position.set(iemPos[0], iemPos[1], iemPos[2]);
    iemPack.rotation.y = -0.22;
    trunk.torsoPivot.add(iemPack);
    iemPackGeo.dispose();

    const iemLedGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.01 * S, 0.004 * S, 2, 2.6);
    const iemLed = makeMesh('back_iem_led', iemLedGeo, matGlow, false);
    iemLed.position.set(iemPos[0] - 0.012 * S, iemPos[1] + 0.022 * S, iemPos[2] - 0.016 * S);
    trunk.torsoPivot.add(iemLed);
    iemLedGeo.dispose();

    const iemAntGeo = new THREE.CylinderGeometry(0.004 * S, 0.005 * S, 0.075 * S, 6);
    const iemAnt = makeMesh('back_iem_antenna', iemAntGeo, matMetal);
    iemAnt.position.set(iemPos[0] + 0.018 * S, iemPos[1] + 0.072 * S, iemPos[2]);
    trunk.torsoPivot.add(iemAnt);
    iemAntGeo.dispose();

    const bowAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.42, Math.PI, 0.016 * S);
    const bowKnotGeo = makeRoundedBox(0.044 * S, 0.038 * S, 0.028 * S, 0.01 * S, 2, 2.5);
    const bowKnot = markNamedPart(makeMesh('back_bow_knot', bowKnotGeo, matJacket));
    bowKnot.position.set(bowAnchor[0], bowAnchor[1], bowAnchor[2]);
    trunk.torsoPivot.add(bowKnot);
    bowKnotGeo.dispose();

    for (const sgn of [-1, 1]) {
        const loopGeo = makeRoundedBox(0.095 * S, 0.068 * S, 0.024 * S, 0.014 * S, 2, 2.5, 0.82);
        const loop = makeMesh(`back_bow_loop_${sgn > 0 ? 'l' : 'r'}`, loopGeo, matJacket);
        loop.position.set(bowAnchor[0] + sgn * 0.062 * S, bowAnchor[1] + 0.006 * S, bowAnchor[2] - 0.012 * S);
        loop.rotation.set(0.14, sgn * 0.34, sgn * 0.16);
        trunk.torsoPivot.add(loop);
        loopGeo.dispose();
    }

    // ---- Neck, Choker, Head, Star Eyes, Morphs, Hair & Headgear ----
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.052 * S, 0.058 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const chokerGeo = makeLatheProfile([
        [0, -0.014 * S],
        [0.064 * S, -0.014 * S],
        [0.068 * S, 0],
        [0.064 * S, 0.014 * S],
        [0, 0.014 * S]
    ], 18);
    const chokerMesh = makeMesh('stage_choker', chokerGeo, matLeather);
    chokerMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.008 * S), 0);
    trunk.upperTorsoHost.add(chokerMesh);
    chokerGeo.dispose();

    const starPts = [];
    for (let i = 0; i < 10; i++) {
        const ang = (i * Math.PI) / 5 - Math.PI * 0.5;
        const rad = (i % 2 === 0 ? 0.024 : 0.011) * S;
        starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
    }
    const chokerStarGeo = makeBeveledExtrude(starPts, 0.012 * S, 0.002 * S, { bevelSegments: 2 });
    const chokerStar = makeMesh('choker_star_charm', chokerStarGeo, matGlow, false);
    chokerStar.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.004 * S), 0.066 * S);
    trunk.upperTorsoHost.add(chokerStar);
    chokerStarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('singer_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: glowHex, highlightStyle: 'star', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.01 * S, 0.006 * S, 2, 2.5);
        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'sculpted_cavity',
        roleHint: roleProfile.roleTrack
    });

    const hair = buildStylizedHairstyle(L.headH, 'twin_tails', matHair, { hasAhoge: true, claspMat: matMetal });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // ---- Headgear Variants (headset_mic | star_tiara | cat_headphones) ----
    const headCenterY = L.headH * 0.46;
    if (headgearStyle === 'headset_mic') {
        const earPt = evalVinylHeadPoint(L.headH, -88, -2, 0.014 * S);
        const cheekPt = evalVinylHeadPoint(L.headH, -52, -16, 0.022 * S);
        const micTip = evalVinylHeadPoint(L.headH, -16, -24, 0.024 * S);
        const boomGeo = makeTaperedTube([
            [earPt[0], earPt[1] + headCenterY, earPt[2]],
            [cheekPt[0], cheekPt[1] + headCenterY, cheekPt[2]],
            [micTip[0], micTip[1] + headCenterY, micTip[2]]
        ], [0.007 * S, 0.006 * S, 0.005 * S], 14, 8);
        trunk.headPivot.add(markNamedPart(makeMesh('headset_mic_boom', boomGeo, matMetal)));
        boomGeo.dispose();

        const earPodGeo = makeRoundedBox(0.024 * S, 0.044 * S, 0.036 * S, 0.008 * S, 2, 2.5);
        const earPod = makeMesh('headset_ear_pod', earPodGeo, matLeather);
        earPod.position.set(earPt[0], earPt[1] + headCenterY, earPt[2]);
        trunk.headPivot.add(earPod);
        earPodGeo.dispose();

        const micCapGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.022 * S, 0.007 * S, 2, 2.6);
        const micCap = makeMesh('headset_mic_capsule', micCapGeo, matGlow, false);
        micCap.position.set(micTip[0], micTip[1] + headCenterY, micTip[2]);
        trunk.headPivot.add(micCap);
        micCapGeo.dispose();
    } else if (headgearStyle === 'star_tiara') {
        const tiaraPts = [];
        for (const az of [-36, -18, 0, 18, 36]) {
            const p = evalVinylHeadPoint(L.headH, az + 10, 56, 0.02 * S);
            tiaraPts.push([p[0], p[1] + headCenterY, p[2]]);
        }
        const tiaraBandGeo = makeTaperedTube(tiaraPts, 0.011 * S, 16, 8);
        trunk.headPivot.add(markNamedPart(makeMesh('idol_star_tiara_band', tiaraBandGeo, matMetal)));
        tiaraBandGeo.dispose();

        for (const [idx, az] of [-16, 10, 34].entries()) {
            const p = evalVinylHeadPoint(L.headH, az, 60, 0.026 * S);
            const stScale = idx === 1 ? 1.35 : 0.9;
            const stGeo = makeBeveledExtrude(starPts.map(([x, y]) => [x * stScale, y * stScale]), 0.014 * S, 0.002 * S, { bevelSegments: 2 });
            const stMesh = makeMesh(`tiara_star_${idx + 1}`, stGeo, idx === 1 ? matGlow : matMetal, false);
            stMesh.position.set(p[0], p[1] + headCenterY + 0.014 * S, p[2]);
            stMesh.rotation.set(-0.26, (az * Math.PI) / 180, -0.12);
            trunk.headPivot.add(stMesh);
            stGeo.dispose();
        }
    } else {
        const arcPts = [];
        for (const [az, el] of [[-90, 2], [-90, 36], [-85, 68], [0, 88], [85, 68], [90, 36], [90, 2]]) {
            const p = evalVinylHeadPoint(L.headH, az, el, 0.036 * S);
            arcPts.push([p[0], p[1] + headCenterY, p[2]]);
        }
        const bandGeo = makeTaperedTube(arcPts, 0.018 * S, 20, 8, { profile: 'strap', aspect: 0.55 });
        trunk.headPivot.add(markNamedPart(makeMesh('cat_headphone_band', bandGeo, matLeather)));
        bandGeo.dispose();

        for (const sgn of [-1, 1]) {
            const cupPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.028 * S);
            const cupGeo = makeLatheProfile([
                [0, -0.024 * S],
                [0.058 * S, -0.024 * S],
                [0.066 * S, 0],
                [0.052 * S, 0.028 * S],
                [0, 0.028 * S]
            ], 18);
            const cup = makeMesh(`headphone_cup_${sgn > 0 ? 'l' : 'r'}`, cupGeo, matJacket);
            cup.position.set(cupPt[0], cupPt[1] + headCenterY, cupPt[2]);
            cup.rotation.z = -sgn * Math.PI * 0.5;
            trunk.headPivot.add(cup);
            cupGeo.dispose();

            const earPt = evalVinylHeadPoint(L.headH, sgn * 86, 62, 0.056 * S);
            const catEarGeo = makeBeveledExtrude([[0, 0.058 * S], [-0.036 * S, -0.024 * S], [0.036 * S, -0.024 * S]], 0.018 * S, 0.004 * S, { bevelSegments: 2 });
            const catEar = makeMesh(`headphone_cat_ear_${sgn > 0 ? 'l' : 'r'}`, catEarGeo, matGlow, false);
            catEar.position.set(earPt[0], earPt[1] + headCenterY, earPt[2]);
            catEar.rotation.z = -sgn * 0.34;
            trunk.headPivot.add(catEar);
            catEarGeo.dispose();
        }
    }

    // ---- Skinned Arms, Stage Cuffs, Epaulettes & Vinyl Mitten Hands ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matJacket, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.054 * S, rJoint: 0.044 * S, rEnd: 0.038 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S, yStartFrac: 0.44, yEndFrac: 0.88 });
        arm.lowerAttachFrame.add(makeMesh(`stage_cuff_${side}`, cuffGeo, matLeather));
        cuffGeo.dispose();

        if (side === 'l') {
            const bandGeo = makeConformedLimbCuff(arm, { clearance: 0.018 * S, flareTop: 0.004 * S, flareBot: 0.004 * S, yStartFrac: 0.72, yEndFrac: 0.86 });
            arm.lowerAttachFrame.add(makeMesh('glow_wristband_l', bandGeo, matGlow, false));
            bandGeo.dispose();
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
            const pW = 0.115 * S * (0.88 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.12 * S, 0.02 * S, 2.6 / Math.max(0.05, pW), 1.3 / Math.max(0.05, 0.12 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`stage_epaulette_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.36);
            pMesh.position.set(sgn * (pW * 0.34), 0.02 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = makeBeveledExtrude([[0, 0], [0.065 * S, 0.048 * S], [0.088 * S, 0.018 * S], [0.018 * S, -0.012 * S]], 0.012 * S, 0.002 * S, { bevelSegments: 2 });
                const fin = makeMesh(`epaulette_winglet_${side}`, finGeo, matGlow, false);
                fin.position.set(sgn * (pW * 0.52), 0.032 * S, -0.018 * S);
                fin.scale.x = sgn;
                pPivot.add(fin);
                finGeo.dispose();
            }
        }
    }

    // ---- Skinned Legs, Asymmetric Garter Strap, Stage Socks & Platform Boots ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        if (side === 'r') {
            const garterGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.50, yEndFrac: 0.64, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
            leg.upperAttachFrame.add(makeMesh('thigh_garter_r', garterGeo, matLeather));
            garterGeo.dispose();
        }

        const sockGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.06, yEndFrac: 0.42, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.004 * S });
        leg.lowerAttachFrame.add(makeMesh(`stage_sock_${side}`, sockGeo, matCream));
        sockGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matCream, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // ---- Flowing Skinned Stage Ribbon Scarf (Tier 2+) ----
    if (pauldronsTier >= 2) {
        buildHumanoidScarf(torsoSpec, trunk, matJacket, { scale: S, side: 'l', tasselMat: matMetal });
    }

    // ---- Standard Blind-Plug & Role Sockets + Capsule Collider ----
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.skirtTopR * 0.95, 0.06 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addAutoCollider(animGroup, { name: 'col_pop_singer_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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